import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { heroContent } from "@/content/home";
import { teamMembers } from "@/content/team";

export function Hero() {
  const people = [teamMembers[2], teamMembers[4], teamMembers[11]].filter(Boolean);
  return (
    <section aria-labelledby="home-title">
      <Container className="pb-10 pt-6 sm:pb-16 sm:pt-8">
        <div className="flex flex-wrap justify-between gap-2 border-b border-ink/25 pb-4">
          <p className="journal-kicker text-ink-soft">A campus community for the curious</p>
          <p className="journal-kicker text-ink-soft">GCE Kannur / Kerala</p>
        </div>
        <div className="grid gap-10 pt-10 sm:pt-14 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <h1 id="home-title" className="hero-headline">
              {heroContent.titleLines[0]}<br />
              {heroContent.titleLines[1]}<br />
              <span className="text-brand-700">{heroContent.titleLines[2]}</span>
            </h1>
            <p className="mt-7 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">{heroContent.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/contact" size="lg">Find your starting point <ArrowUpRight className="size-4" aria-hidden="true" /></Button>
              <a href="#what-we-do" className="journal-link inline-flex min-h-12 items-center gap-3 px-2 text-sm underline">Explore the chapter <ArrowDown className="size-4" aria-hidden="true" /></a>
            </div>
          </div>
          <div className="self-end">
            <div className="hero-specimen p-4 sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <p className="journal-kicker">People, not profiles.</p>
                <span className="journal-kicker text-brand-700">Execom ’26</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {people.map((person, i) => (
                  <figure key={person.name} className={i === 0 ? "row-span-2" : ""}>
                    <div className={`relative overflow-hidden bg-paper-soft ${i === 0 ? "h-full min-h-64" : "aspect-[5/4]"}`}>
                      <Image src={`/images/team/portraits/${["karthik-s", "devika-krishnan-kv", "anandhu-o-p"][i]}.webp`} alt={person.name} fill sizes="(min-width: 1024px) 250px, 45vw" priority={i === 0} className="hero-portrait object-cover" style={{ objectPosition: i === 0 ? "50% 25%" : "50% 30%" }} />
                    </div>
                  </figure>
                ))}
              </div>
              <div className="mt-5 flex items-end justify-between gap-5 border-t border-ink/25 pt-4">
                <p className="max-w-48 text-sm leading-relaxed">Learning starts with a conversation.</p>
                <Link href="/team" aria-label="Meet the Execom team" className="journal-link flex min-h-11 items-center gap-2 text-sm underline">Meet us <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
              </div>
            </div>
            <p className="journal-kicker mt-3 text-ink-soft">01 / Karthik S · Devika Krishnan KV · Anandhu O P</p>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-y border-ink/25 py-4 sm:mt-16">
          <p className="journal-kicker">μLearn GCEK / Learn. Build. Share.</p>
          <Link href="/about" className="journal-link inline-flex min-h-8 items-center gap-2 text-sm">A little about us <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
        </div>
      </Container>
    </section>
  );
}
