import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { contactCopy } from "@/content/contact";
import { links } from "@/content/site";
import { externalAnchorProps, isJoinConfigured } from "@/lib/links";

export function JoinPanel() {
  const configured = isJoinConfigured();
  const href = configured ? links.joinUrl : links.mulearn;

  return (
    <section id="join" aria-labelledby="join-title" className="journal-section scroll-mt-24">
      <Container className="pb-16 sm:pb-24">
        <div className="grid border border-ink/20 bg-paper-warm md:grid-cols-[1fr_1.5fr]">
          <div className="border-b border-ink/20 p-6 sm:p-8 md:border-b-0 md:border-r lg:p-10">
            <p className="journal-kicker text-brand-700">02 / Join the community</p>
            <p className="mt-6 text-xl font-semibold tracking-tight">Bring your curiosity.</p>
            <dl className="mt-8 divide-y divide-ink/20 border-y border-ink/20">
              {contactCopy.joinNotes.map((note) => (
                <div key={note.label} className="py-4">
                  <dt className="journal-kicker text-brand-700">{note.label}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-ink-soft">{note.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="p-6 sm:p-8 lg:p-10">
            <h2 id="join-title" className="journal-title max-w-xl font-display text-3xl font-semibold leading-[1.1] tracking-[-0.04em] sm:text-4xl">{contactCopy.joinTitle}</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">{contactCopy.joinDescription}</p>
            <div className="mt-8 border-t border-ink/20 pt-5">
              <p className="journal-kicker text-brand-700">{configured ? "Chapter invite / Available" : "Chapter invite / Not published"}</p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">{configured ? contactCopy.joinAvailable : contactCopy.inviteUnavailable}</p>
              <Button href={href} {...externalAnchorProps(href)} className="mt-5 h-auto min-h-11 max-w-full justify-between px-5 py-3">
                <span>{configured ? contactCopy.joinLabel : contactCopy.platformLabel}</span>
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                {externalAnchorProps(href).target && <span className="sr-only">(opens in a new tab)</span>}
              </Button>
            </div>
            <Link href="/about#method" className="journal-link mt-5 inline-flex min-h-11 items-center gap-3 text-sm font-medium text-brand-700 underline decoration-brand-700/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700">
              Get to know peer learning<ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
