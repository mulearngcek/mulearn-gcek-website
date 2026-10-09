import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { aboutCopy } from "@/content/about";

export function AboutHero() {
  return (
    <section aria-labelledby="about-title">
      <Container className="pb-12 pt-14 sm:pb-16 sm:pt-20 lg:pt-24">
        <p className="journal-kicker font-mono text-xs uppercase tracking-widest text-brand-700">{aboutCopy.kicker}</p>
        <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-end lg:gap-16">
          <h1 id="about-title" className="journal-title max-w-3xl font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.055em]">{aboutCopy.title}</h1>
          <div>
            <p className="max-w-xl text-base leading-relaxed text-ink/70">{aboutCopy.introduction}</p>
            <nav aria-label="On this page" className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs">
              <Link href="#story" className="journal-link min-h-6 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-700">Our story</Link>
              <Link href="#method" className="journal-link min-h-6 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-700">The method</Link>
              <Link href="#vocabulary" className="journal-link min-h-6 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-700">Field guide</Link>
            </nav>
          </div>
        </div>
        <p className="journal-rule mt-12 border-t border-ink/20 pt-4 font-mono text-xs text-ink/70">μLearn GCEK / Government College of Engineering, Kannur</p>
      </Container>
    </section>
  );
}
