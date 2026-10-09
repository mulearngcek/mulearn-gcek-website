import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ReachLedger } from "@/components/contact/ReachLedger";
import { JoinPanel } from "@/components/contact/JoinPanel";
import { contactChannels, contactCopy } from "@/content/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach μLearn GCEK — find us on campus at Government College of Engineering, Kannur, or explore the μLearn community.",
};

export default function ContactPage() {
  const published = contactChannels.filter((channel) => channel.status === "active").length;

  return (
    <div className="bg-paper text-ink">
      <section aria-labelledby="contact-title">
        <Container className="pb-12 pt-14 sm:pb-16 sm:pt-20 lg:pt-24">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="journal-kicker text-brand-700">{contactCopy.kicker}</p>
            <p className="journal-kicker text-ink-soft">μLearn GCEK / An open invitation</p>
          </div>
          <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-end lg:gap-16">
            <div>
              <h1 id="contact-title" className="journal-title max-w-3xl font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.055em]">{contactCopy.title}</h1>
              <p className="mt-6 max-w-xl leading-relaxed text-ink-soft">{contactCopy.introduction}</p>
            </div>
            <nav aria-label="Contact sections" className="border-l-2 border-brand-700 pl-5 sm:pl-8">
              <p className="journal-kicker text-brand-700">A note before you begin</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">Choose a starting point below. Chapter channels are listed separately from the wider μLearn platform.</p>
              <div className="mt-3 flex flex-wrap gap-x-6">
                <Link href="#reach" className="journal-link inline-flex min-h-11 items-center text-sm font-medium underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700">The directory</Link>
                <Link href="#join" className="journal-link inline-flex min-h-11 items-center text-sm font-medium underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700">Joining μLearn</Link>
              </div>
            </nav>
          </div>
          <ul className="journal-rule mt-10 grid border-y sm:mt-12 sm:grid-cols-2">
            {contactCopy.prompts.map((prompt, index) => (
              <li key={prompt.title} className="border-ink/20 py-6 max-sm:first:border-b sm:first:border-r sm:first:pr-8 sm:last:pl-8 lg:first:pr-12 lg:last:pl-12">
                <div className="flex items-baseline gap-4">
                  <span aria-hidden="true" className="font-mono text-xs text-brand-700">0{index + 1}</span>
                  <h2 className="text-xl font-semibold tracking-tight">{prompt.title}</h2>
                </div>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-soft">{prompt.description}</p>
                <Link href={prompt.href} className="journal-link mt-3 inline-flex min-h-11 items-center gap-3 text-sm font-medium text-brand-700 underline decoration-brand-700/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700">
                  {prompt.label}<ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="reach" aria-labelledby="reach-title" className="journal-section scroll-mt-24">
        <Container className="pb-14 sm:pb-20">
          <div className="grid gap-7 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div className="border-t-2 border-brand-700 pt-5">
              <p className="journal-kicker text-brand-700">01 / Contact ledger</p>
              <h2 id="reach-title" className="journal-title mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl">{contactCopy.ledgerTitle}</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">{contactCopy.ledgerDescription}</p>
              <p className="mt-6 font-mono text-xs text-ink-soft">{published} published {published === 1 ? "entry" : "entries"} / Campus &amp; community</p>
            </div>
            <div className="min-w-0 lg:[&>div]:mt-0"><ReachLedger /></div>
          </div>
          <aside aria-labelledby="preparation-title" className="journal-rule mt-10 grid gap-6 border-t pt-6 md:grid-cols-[1fr_2fr] md:gap-12 lg:gap-16">
            <div>
              <h3 id="preparation-title" className="text-lg font-semibold tracking-tight">{contactCopy.preparationTitle}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">{contactCopy.preparationDescription}</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-3 sm:gap-6">
              {contactCopy.preparationNotes.map((note, index) => (
                <li key={note} className="border-l border-ink/20 pl-4">
                  <span aria-hidden="true" className="font-mono text-xs text-brand-700">0{index + 1}</span>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{note}</p>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>
      <JoinPanel />
    </div>
  );
}
