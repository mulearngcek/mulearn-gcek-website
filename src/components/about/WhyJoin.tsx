import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { aboutCopy, whyJoin } from "@/content/about";
import { getJoinHref, externalAnchorProps, isJoinConfigured } from "@/lib/links";

export function WhyJoin() {
  const href = getJoinHref();

  return (
    <section id="next-step" aria-labelledby="why-title" className="journal-section scroll-mt-28">
      <Container className="pb-16 sm:pb-24">
        <div className="border-t border-ink/25 pt-6 sm:pt-8">
          <p className="journal-kicker text-brand-700">{aboutCopy.whyKicker}</p>
          <div className="mt-5 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
            <h2 id="why-title" className="journal-title max-w-3xl font-display text-[clamp(2.25rem,4.5vw,4.25rem)] font-semibold leading-[1.05] tracking-[-0.05em]">{aboutCopy.whyTitle}</h2>
            <p className="max-w-md leading-relaxed text-ink-soft">{aboutCopy.whyDescription}</p>
          </div>
          <ul className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {whyJoin.map((item, index) => (
              <li key={item.title} className="border-t border-ink/25 py-6">
                <span aria-hidden="true" className="font-mono text-xs text-brand-700">{String(index + 1).padStart(2, "0")} /</span>
                <h3 className="mt-4 max-w-xs text-lg font-semibold leading-snug tracking-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-[1.8] text-ink-soft">{item.description}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-5 border-y border-ink/25 bg-paper-warm px-5 py-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-8">
            <Button href={href} {...externalAnchorProps(href)} className="h-auto min-h-12 shrink py-3 text-center">
              {isJoinConfigured() ? aboutCopy.joinLabel : aboutCopy.contactLabel}
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Button>
            <Link href="/team" className="journal-link inline-flex min-h-11 items-center gap-3 text-sm underline">
              {aboutCopy.teamLabel}
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
