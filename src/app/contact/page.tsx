import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ReachLedger } from "@/components/contact/ReachLedger";
import { JoinPanel } from "@/components/contact/JoinPanel";
import { contactChannels, contactCopy } from "@/content/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach μLearn GCEK — find us on campus at Government College of Engineering, Kannur, or explore the μLearn community.",
};

export default function ContactPage() {
  const active = contactChannels.filter((channel) => channel.status === "active").length;
  const pending = contactChannels.length - active;
  return (
    <div className="bg-[#f6f5ef] text-[#20211f]">
      <section aria-labelledby="contact-title">
        <Container className="pb-12 pt-14 sm:pb-16 sm:pt-20 lg:pt-24">
          <p className="journal-kicker font-mono text-xs uppercase tracking-widest text-brand-700">{contactCopy.kicker}</p>
          <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-end lg:gap-16">
            <h1 id="contact-title" className="journal-title max-w-3xl font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.055em]">{contactCopy.title}</h1>
            <p className="max-w-xl text-base leading-relaxed text-ink/70">{contactCopy.introduction}</p>
          </div>
          <div className="journal-rule mt-12 grid gap-x-12 border-t border-ink/20 sm:grid-cols-2">
            {contactCopy.prompts.map((prompt, index) => (
              <div key={prompt.title} className="py-6">
                <p className="font-mono text-xs text-brand-700">0{index + 1} / Start here</p>
                <h2 className="mt-4 text-xl font-semibold tracking-tight">{prompt.title}</h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/70">{prompt.description}</p>
                <Link href={prompt.href} className="journal-link mt-3 inline-block py-2 text-sm font-medium text-brand-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-700">{prompt.label} →</Link>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <section id="reach" aria-labelledby="reach-title" className="journal-section scroll-mt-24">
        <Container className="pb-16 sm:pb-24">
          <div className="journal-rule flex flex-wrap items-end justify-between gap-5 border-t border-ink/30 pt-8">
            <div>
              <p className="journal-kicker font-mono text-xs uppercase tracking-widest text-brand-700">01 / Contact ledger</p>
              <h2 id="reach-title" className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">{contactCopy.ledgerTitle}</h2>
            </div>
            <p className="font-mono text-xs text-ink/70">{active} published / {pending} unavailable</p>
          </div>
          <ReachLedger />
          {pending > 0 && <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/70">{contactCopy.pendingNote}</p>}
        </Container>
      </section>
      <JoinPanel />
    </div>
  );
}
