#!/usr/bin/env python3
"""Bounded, real-browser design audit. Requires Chrome and websocket-client."""

import argparse
import base64
import json
import os
from pathlib import Path
import shutil
import socket
import subprocess
import tempfile
import time
import urllib.request

try:
    import websocket
except ImportError as error:
    raise SystemExit("Install the audit dependency: python3 -m pip install websocket-client") from error

PROJECT = Path(__file__).resolve().parents[1]
ROUTES = ("/", "/about", "/initiatives", "/events", "/gallery", "/team", "/contact")
WIDTHS = (320, 375, 390, 430, 768, 1024, 1440, 1920)


def free_port():
    with socket.socket() as listener:
        listener.bind(("127.0.0.1", 0))
        return listener.getsockname()[1]


def stop(process):
    if process is not None and process.poll() is None:
        process.terminate()
        try:
            process.wait(timeout=10)
        except subprocess.TimeoutExpired:
            process.kill()
            process.wait(timeout=5)


class Browser:
    def __init__(self, url):
        self.ws = websocket.create_connection(url, timeout=25, http_no_proxy=["127.0.0.1", "localhost"])
        self.sequence = 0
        self.errors = []
        for domain in ("Page", "Runtime", "Log"):
            self.call(f"{domain}.enable")

    def call(self, method, params=None):
        self.sequence += 1
        self.ws.send(json.dumps({"id": self.sequence, "method": method, "params": params or {}}))
        while True:
            reply = json.loads(self.ws.recv())
            if reply.get("method") == "Runtime.exceptionThrown":
                self.errors.append(reply["params"])
            if reply.get("method") == "Log.entryAdded" and reply["params"]["entry"]["level"] == "error":
                self.errors.append(reply["params"]["entry"])
            if reply.get("method") == "Runtime.consoleAPICalled" and reply["params"]["type"] == "error":
                self.errors.append(reply["params"])
            if reply.get("id") == self.sequence:
                if "error" in reply:
                    raise RuntimeError(reply["error"])
                return reply.get("result", {})

    def js(self, expression):
        result = self.call("Runtime.evaluate", {"expression": expression, "returnByValue": True, "awaitPromise": True, "timeout": 20000})
        if "exceptionDetails" in result:
            raise RuntimeError(result["exceptionDetails"])
        return result.get("result", {}).get("value")

    def wait(self, expression, timeout=20):
        deadline = time.monotonic() + timeout
        while time.monotonic() < deadline:
            if self.js(expression):
                return
            time.sleep(0.1)
        raise RuntimeError(f"Browser condition timed out: {expression}")

    def navigate(self, base, route, width):
        # Reset the document even when navigating to the same URL at another size.
        self.call("Page.navigate", {"url": "about:blank"})
        self.wait("location.href === 'about:blank'")
        self.call("Emulation.setDeviceMetricsOverride", {"width": width, "height": 900, "deviceScaleFactor": 1, "mobile": False})
        result = self.call("Page.navigate", {"url": base + route})
        if result.get("errorText"):
            raise RuntimeError(f"Navigation failed for {route}: {result['errorText']}")
        self.wait(f"location.pathname === {json.dumps(route)} && document.readyState === 'complete'")
        self.js("document.fonts.ready.then(() => true)")
        # Scroll each pending image into view and wait there for decoding. A fast
        # sweep can return to the top before Chrome schedules lazy requests.
        self.js("""(async () => {
            for (const image of document.images) {
                if (!image.complete) image.scrollIntoView({block:"center", behavior:"instant"});
                try { await image.decode(); }
                catch { throw new Error("Unable to decode " + image.src); }
            }
            window.scrollTo({top:0,behavior:"instant"});
        })()""")
        self.wait("Array.from(document.images).every(i => i.complete && i.naturalWidth)")
        # Let React attach native-dialog handlers before keyboard interaction checks.
        time.sleep(0.4)

    def key(self, key, shift=False):
        codes = {"Enter": 13, "Escape": 27, "Tab": 9, "ArrowRight": 39, "ArrowLeft": 37}
        for event in (("rawKeyDown", "char", "keyUp") if key == "Enter" else ("keyDown", "keyUp")):
            self.call("Input.dispatchKeyEvent", {"type": event, "text": "\r" if event == "char" else "", "key": key, "code": key, "windowsVirtualKeyCode": codes[key], "modifiers": 8 if shift else 0})
        time.sleep(0.1)

    def screenshot(self, output, route, width):
        size = self.call("Page.getLayoutMetrics")["cssContentSize"]
        image = self.call("Page.captureScreenshot", {"format": "png", "captureBeyondViewport": True, "clip": {"x": 0, "y": 0, "width": width, "height": size["height"], "scale": 1}})
        (output / f"{route.strip('/').replace('/', '-') or 'home'}-{width}.png").write_bytes(base64.b64decode(image["data"]))


def audit(browser, base, output):
    checks, pages = [], {}
    routes = list(ROUTES)
    for route in routes:
        for width in WIDTHS:
            browser.navigate(base, route, width)
            page = browser.js("""({
                scroll: document.documentElement.scrollWidth,
                height: document.documentElement.scrollHeight,
                people: [...document.querySelectorAll('article h3')].map(el=>el.textContent),
                current: document.querySelector('nav[aria-label="Execom years"] [aria-current]')?.getAttribute("href"),
                headings: document.querySelectorAll('h1').length,
                broken: [...document.images].filter(i => !i.naturalWidth).map(i => i.src),
                ids: [...document.querySelectorAll('[id]')].map(e => e.id),
                links: [...document.querySelectorAll('a[href]')].map(e => e.getAttribute('href'))
            })""")
            assert page["scroll"] <= width, (route, width, "horizontal overflow", page["scroll"])
            assert page["headings"] == 1, (route, width, "expected one h1")
            assert not page["broken"], (route, width, "broken images", page["broken"])
            assert len(page["ids"]) == len(set(page["ids"])), (route, "duplicate IDs")
            pages[route] = page
            checks.append({"route": route, "width": width, "height": page["height"], "overflow": False, "images": "loaded"})
            if width in (375, 390, 768, 1440, 1920):
                browser.screenshot(output, route, width)
        for href in page["links"]:
            if href.startswith(("/team/", "/gallery/")) and href not in routes:
                routes.append(href)
        print(f"PASS {route}: {len(WIDTHS)} viewport widths", flush=True)

    active = pages["/team"]["current"]
    assert active and pages[active]["people"] == pages["/team"]["people"], "current team mismatch"
    assert len(pages["/team/2026"]["people"]) == 17, "2026 directory incomplete"
    for path in ("/team/0000", "/gallery/missing-album"):
        try:
            urllib.request.build_opener(urllib.request.ProxyHandler({})).open(base + path, timeout=5)
        except urllib.error.HTTPError as error:
            assert error.code == 404, (path, error)
        else:
            raise AssertionError("Expected 404 for " + path)
    print("PASS active Execom, permanent 2026 archive and unknown archives", flush=True)
    for origin, page in pages.items():
        for href in page["links"]:
            if not href.startswith(("/", "#")) or href.startswith("//"):
                continue
            route, _, fragment = href.partition("#")
            route = route or origin
            assert route in pages, ("unknown internal route", origin, href)
            if fragment:
                assert fragment in pages[route]["ids"], ("missing anchor", origin, href)
    print("PASS all internal routes and section anchors", flush=True)

    browser.navigate(base, "/", 390)
    browser.js('document.querySelector("button[aria-label=\\"Open menu\\"]").focus()')
    browser.key("Enter")
    browser.wait('document.querySelector("#mobile-menu")?.open')
    for shift in (False, True):
        for _ in range(12):
            browser.key("Tab", shift)
            assert browser.js('document.querySelector("#mobile-menu").contains(document.activeElement)'), "menu focus escaped"
    browser.key("Escape")
    assert browser.js('!document.querySelector("#mobile-menu")?.open && document.activeElement.getAttribute("aria-label") === "Open menu"')
    assert browser.js('document.body.style.overflow !== "hidden"')
    browser.key("Enter")
    browser.wait('document.querySelector("#mobile-menu")?.open')
    browser.call("Emulation.setDeviceMetricsOverride", {"width": 1440, "height": 900, "deviceScaleFactor": 1, "mobile": False})
    browser.wait('!document.querySelector("#mobile-menu")?.open')
    assert browser.js('document.body.style.overflow !== "hidden"')
    print("PASS mobile menu: keyboard, focus trap, Escape, resize, scroll restoration", flush=True)

    album = next(path for path in routes if path.startswith("/gallery/"))
    browser.call("Emulation.setTouchEmulationEnabled", {"enabled": True})
    browser.navigate(base, album, 390)
    trigger = 'document.querySelector("button[aria-label^=\\"View image:\\"]")'
    assert browser.js(f"Boolean({trigger})"), "album has no preview"
    browser.js(f"window.auditTrigger = {trigger}; auditTrigger.focus()")
    browser.key("Enter")
    browser.wait('document.querySelector("dialog[aria-label=\\"Gallery image viewer\\"]").open')
    before = browser.js('document.querySelector("#lightbox-caption").innerText')
    multiple = browser.js('!document.querySelector("button[aria-label=\\"Next image\\"]").disabled')
    browser.key("ArrowRight")
    if multiple:
        assert before != browser.js('document.querySelector("#lightbox-caption").innerText'), "gallery did not advance"
        for event, x in [("touchStart", 75), ("touchMove", 180), ("touchEnd", None)]:
            points = [{"x":x,"y":400}] if x else []
            browser.call("Input.dispatchTouchEvent", {"type":event, "touchPoints":points})
        browser.wait('document.querySelector("#lightbox-caption").innerText === ' + json.dumps(before))
        print("PASS touch swipe", flush=True)
    for _ in range(8):
        browser.key("Tab")
        assert browser.js('document.querySelector("dialog[aria-label=\\"Gallery image viewer\\"]").contains(document.activeElement)')
    browser.key("Escape")
    assert browser.js("document.activeElement === window.auditTrigger")
    assert browser.js('document.body.style.overflow !== "hidden"')
    print("PASS gallery: keyboard open, browse, focus trap, Escape, restoration", flush=True)
    browser.call("Emulation.setTouchEmulationEnabled", {"enabled": False})
    browser.navigate(base, "/gallery", 390)
    filters = browser.js('document.querySelectorAll("button[aria-pressed]").length')
    if filters > 1:
        browser.js('document.querySelectorAll("button[aria-pressed]")[1].click()')
        assert browser.js('document.querySelectorAll("button[aria-pressed]")[1].getAttribute("aria-pressed") === "true"')
        print("PASS gallery year filter", flush=True)
    browser.navigate(base, "/about", 768)
    browser.js('document.querySelector("summary").focus()')
    browser.key("Enter")
    assert browser.js('document.querySelector("details").open')
    print("PASS field-guide keyboard disclosure", flush=True)
    browser.call("Emulation.setEmulatedMedia", {"features": [{"name": "prefers-reduced-motion", "value": "reduce"}]})
    assert browser.js("getComputedStyle(document.documentElement).scrollBehavior === 'auto'")
    assert not browser.errors, browser.errors
    # A deliberate 404 logs a browser network error. Capture separately.
    for width in (375, 390, 768, 1440, 1920):
        browser.navigate(base, "/missing-page", width)
        assert browser.js("document.querySelectorAll('h1').length===1 && document.documentElement.scrollWidth<=innerWidth")
        browser.screenshot(output, "/404", width)
    browser.errors = [e for e in browser.errors if not (e.get("url","").endswith("/missing-page") and "404" in e.get("text",""))]
    assert not browser.errors, browser.errors
    return {"status": "passed", "checks": checks, "keyboard": "passed", "reducedMotion": "passed", "internalLinks": "passed", "consoleErrors": browser.errors}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--chrome", default=os.environ.get("CHROME_BIN") or shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chromium-browser"))
    parser.add_argument("--url", help="Audit an existing local preview instead of starting a production server")
    parser.add_argument("--output", type=Path, default=PROJECT / ".redesign-tools" / "audit")
    args = parser.parse_args()
    if not args.chrome:
        parser.error("Chrome/Chromium not found; use --chrome /path/to/browser")
    if args.url and not args.url.startswith(("http://127.0.0.1:", "http://localhost:")):
        parser.error("--url must be a local HTTP preview with an explicit port")
    if not args.url and not (PROJECT / ".next" / "BUILD_ID").exists():
        parser.error("Build the website first: npm run build")
    output = args.output.resolve()
    output.mkdir(parents=True, exist_ok=True)
    # Remove only the previous result so a failed run cannot appear successful.
    (output / "results.json").unlink(missing_ok=True)
    (output / "failure.json").unlink(missing_ok=True)
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    server = chrome = browser = None
    with tempfile.TemporaryDirectory(prefix="mulearn-audit-") as profile, (output / "server.log").open("w") as log:
        try:
            base = args.url.rstrip("/") if args.url else f"http://127.0.0.1:{free_port()}"
            if not args.url:
                server = subprocess.Popen(["node", "node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", base.rsplit(":", 1)[1]], cwd=PROJECT, stdout=log, stderr=log)
            port = free_port()
            chrome = subprocess.Popen([args.chrome, "--headless", "--no-sandbox", "--disable-gpu", "--no-proxy-server", "--no-first-run", "--no-default-browser-check", f"--remote-debugging-port={port}", "--remote-allow-origins=*", f"--user-data-dir={profile}", "about:blank"], stdout=log, stderr=log)
            targets = None
            for _ in range(150):
                if chrome.poll() is not None or (server and server.poll() is not None):
                    raise RuntimeError(f"Preview or browser exited; inspect {output / 'server.log'}")
                try:
                    opener.open(base, timeout=1).close()
                    with opener.open(f"http://127.0.0.1:{port}/json/list", timeout=1) as response:
                        targets = json.load(response)
                    if any(target.get("type") == "page" for target in targets):
                        break
                except (OSError, ValueError):
                    pass
                time.sleep(0.2)
            else:
                raise RuntimeError(f"Preview/browser startup timed out; inspect {output / 'server.log'}")
            target = next(target for target in targets if target.get("type") == "page")
            browser = Browser(target["webSocketDebuggerUrl"])
            results = audit(browser, base, output)
            (output / "results.json").write_text(json.dumps(results, indent=2) + "\n")
            print(f"PASS reduced motion and no browser errors. Report: {output / 'results.json'}", flush=True)
        except Exception as error:
            (output / "failure.json").write_text(json.dumps({"status": "failed", "error": str(error), "consoleErrors": browser.errors if browser else []}, indent=2) + "\n")
            raise
        finally:
            if browser:
                browser.ws.close()
            stop(chrome)
            stop(server)


if __name__ == "__main__":
    main()
