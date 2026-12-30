import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { chapterLinks, links, navItems, siteConfig } from "@/content/site";
export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <Container className="pt-12 pb-5">
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-7">
          <div>
            <Logo inverted />
            <p className="mt-3 max-w-80 text-sm text-paper/80">
              {siteConfig.college}
              <br />
              Kerala, India
            </p>
          </div>
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 text-sm sm:gap-x-16"
          >
            {navItems.map((item) => (
              <Link
                className="flex min-h-11 items-center hover:underline"
                key={item.href}
                href={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col items-start text-sm">
            <Link className="text-link text-yellow" href="/contact">
              Join us <ArrowUpRight aria-hidden />
            </Link>
            {[
              ...chapterLinks,
              { label: "μLearn.org", href: links.mulearn },
            ].map((item) => (
              <a
                key={item.label}
                className="inline-flex min-h-11 break-all items-center gap-2 hover:underline"
                href={item.href}
              >
                {item.label}
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-9 flex flex-wrap items-center justify-between gap-2 border-t border-white/20 pt-4 text-xs">
          <p>© {siteConfig.name}</p>
          <a href="#main-content" className="flex items-center gap-2 min-h-11">
            Back to top <ArrowUp className="size-4" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
