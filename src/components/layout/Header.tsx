"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "./MobileMenu";
import { navItems } from "@/content/site";

export function Header() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 bg-paper">
      <Container className="flex min-h-[72px] items-center justify-between gap-3 sm:min-h-[88px]">
        <Logo />
        <nav aria-label="Primary" className="hidden lg:flex gap-7 xl:gap-10">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="nav-link"
              aria-current={
                path === href || path.startsWith(href + "/")
                  ? "page"
                  : undefined
              }
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex gap-2 items-center">
          <Link
            href="/contact"
            aria-current={path === "/contact" ? "page" : undefined}
            className="action min-h-11 px-4 text-sm aria-[current=page]:bg-brand-700 sm:px-6"
          >
            Join us <ArrowUpRight aria-hidden />
          </Link>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
