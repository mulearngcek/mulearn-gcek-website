"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Logo } from "../brand/Logo";
import { Modal } from "../ui/Modal";
import { navItems, siteConfig } from "@/content/site";

export function MobileMenu() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <button
        className="grid size-11 place-items-center lg:hidden"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <Menu />
      </button>
      {open && (
        <Modal
          id="mobile-menu"
          label="Site navigation"
          onClose={close}
          mobileOnly
          className="bg-paper"
        >
          <div className="flex min-h-full flex-col px-6 pb-8">
            <div className="flex min-h-[72px] items-center justify-between">
              <Logo onClick={close} />
              <button
                onClick={close}
                aria-label="Close menu"
                className="grid size-11 place-items-center"
              >
                <X />
              </button>
            </div>
            <nav aria-label="Mobile" className="my-auto py-7">
              {[...navItems, { label: "Join us", href: "/contact" }].map(
                ({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={close}
                    aria-current={
                      path === href || path.startsWith(href + "/")
                        ? "page"
                        : undefined
                    }
                    className="flex min-h-14 items-center justify-between font-display text-3xl font-semibold tracking-tight aria-[current=page]:text-brand-700 hover:text-brand-700"
                  >
                    {label}
                    <ArrowUpRight aria-hidden className="size-5" />
                  </Link>
                ),
              )}
            </nav>
            <p className="text-sm">{siteConfig.name}</p>
          </div>
        </Modal>
      )}
    </>
  );
}
