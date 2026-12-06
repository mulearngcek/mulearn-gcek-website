"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { navItems, siteConfig } from "@/content/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    dialog.showModal();
    dialog.querySelector<HTMLElement>("a[href], button:not(:disabled)")?.focus();
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => { if (event.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
      if (!desktop.matches) trigger?.focus();
    };
  }, [open]);
  return (
    <>
      <button ref={triggerRef} type="button" onClick={() => setOpen(true)} onKeyDown={event => { if (event.key === "Enter") { event.preventDefault(); setOpen(true); } }} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="inline-flex size-11 items-center justify-center border border-ink/25 text-ink lg:hidden"><Menu className="size-5" aria-hidden="true" /></button>
      <dialog ref={dialogRef} id="mobile-menu" aria-label="Site navigation" onCancel={event => { event.preventDefault(); setOpen(false); }} onClose={() => setOpen(false)} onKeyDown={event => { if (event.key !== "Tab") return; const dialog = dialogRef.current; if (!dialog) return; const focusable = dialog.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])'); const first = focusable[0]; const last = focusable[focusable.length - 1]; if (!first || !last) return; if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) { event.preventDefault(); last.focus(); } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) { event.preventDefault(); first.focus(); } }} className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none border-0 bg-paper p-0 text-ink">
        <div className="flex h-full flex-col">
          <div className="flex min-h-20 shrink-0 items-center justify-between border-b border-ink/25 px-5"><Logo onClick={() => setOpen(false)} /><button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="inline-flex size-11 items-center justify-center border border-ink/25"><X className="size-5" aria-hidden="true" /></button></div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6"><p className="journal-kicker mb-4 text-brand-700">Explore the chapter</p><ul>{navItems.map((item, i) => <li key={item.href}><Link href={item.href} onClick={() => setOpen(false)} aria-current={pathname === item.href ? "page" : undefined} className={`flex min-h-16 items-center gap-5 border-b border-ink/25 py-3 text-2xl font-medium ${pathname === item.href ? "text-brand-700 underline underline-offset-8" : "text-ink"}`}><span className="font-mono text-xs text-ink-soft">0{i + 1}</span>{item.label}</Link></li>)}</ul></nav>
          <div className="shrink-0 border-t border-ink/25 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]"><Link href="/contact" onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-between bg-ink px-5 text-sm text-paper">Get involved <ArrowUpRight className="size-4" aria-hidden="true" /></Link><p className="journal-kicker mt-4 text-ink-soft">{siteConfig.college}</p></div>
        </div>
      </dialog>
    </>
  );
}
