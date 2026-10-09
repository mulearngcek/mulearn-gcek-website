import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { links, navItems, siteConfig } from "@/content/site";

const connectLinks = [
  links.email ? { label: "Email", href: `mailto:${links.email}` } : null,
  links.instagram ? { label: "Instagram", href: links.instagram } : null,
  links.linkedin ? { label: "LinkedIn", href: links.linkedin } : null,
  links.community || links.joinUrl ? { label: "Community", href: links.community || links.joinUrl } : null,
  { label: "μLearn.org", href: links.mulearn },
].filter((item): item is { label: string; href: string } => item !== null);

export function Footer() {
  return (
    <footer className="border-t border-ink/25 bg-paper-warm">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/20 py-5">
          <p className="journal-kicker text-brand-700">μLearn GCEK / Learn. Build. Share.</p>
          <a href="#main-content" className="journal-link inline-flex min-h-11 items-center gap-2 text-sm">Back to the page <ArrowUpRight className="size-4 -rotate-45" aria-hidden="true" /></a>
        </div>
        <div className="grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr] md:gap-16 sm:py-16">
          <div><Logo /><p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-soft">A campus chapter. A shared workbench.<br />A community learning by doing.</p><p className="journal-kicker mt-6 max-w-xs text-ink-soft">{siteConfig.college}<br />Kerala, India</p></div>
          <nav aria-label="Footer"><h2 className="journal-kicker text-brand-700">Explore the chapter</h2><ul className="mt-4 grid grid-cols-2 gap-x-4 md:grid-cols-1">{navItems.map(item => <li key={item.href}><Link href={item.href} className="journal-link inline-flex min-h-11 items-center text-sm">{item.label}</Link></li>)}</ul></nav>
          <div><h2 className="journal-kicker text-brand-700">Beyond campus</h2><ul className="mt-4">{connectLinks.map(item => <li key={item.label}><a href={item.href} {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="journal-link inline-flex min-h-11 items-center gap-3 text-sm">{item.label}<ArrowUpRight className="size-4" aria-hidden="true" /></a></li>)}</ul><p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-soft">Part of the wider μLearn peer-learning ecosystem.</p></div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-ink/25 py-6"><p className="journal-kicker text-ink-soft">© {new Date().getFullYear()} {siteConfig.name}</p><p className="journal-kicker text-ink-soft">Always learning. Always in good company.</p></div>
      </Container>
    </footer>
  );
}
