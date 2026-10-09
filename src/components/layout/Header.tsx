"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { navItems } from "@/content/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-ink/25 bg-paper">
      <Container>
        <div className="flex min-h-20 items-center justify-between gap-4">
          <Logo />
          <nav aria-label="Primary" className="hidden self-stretch lg:block">
            <ul className="flex h-full items-stretch gap-1">
              {navItems.map(item => {
                const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return <li key={item.href} className="flex"><Link href={item.href} aria-current={active ? "page" : undefined} className={cn("relative flex items-center px-3 text-sm transition-colors hover:text-brand-700", active ? "text-brand-700" : "text-ink-soft")}>{item.label}{active && <span aria-hidden="true" className="absolute inset-x-3 bottom-5 h-px bg-brand-700" />}</Link></li>;
              })}
            </ul>
          </nav>
          <div className="flex items-center gap-3"><Link href="/contact" className="hidden min-h-11 items-center gap-3 border border-ink bg-ink px-4 text-xs font-medium text-paper transition-colors hover:border-brand-700 hover:bg-brand-700 sm:inline-flex">Get involved <ArrowUpRight className="size-4" aria-hidden="true" /></Link><MobileMenu /></div>
        </div>
      </Container>
    </header>
  );
}
