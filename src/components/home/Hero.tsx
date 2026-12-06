import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { heroContent } from "@/content/home";
import { teamMembers, type TeamMember } from "@/content/team";

export function Hero() {
  const people = heroContent.portraitNames
    .map((name) => teamMembers.find((member) => member.name === name))
    .filter((member): member is TeamMember => Boolean(member?.photo));

  return (
    <section aria-labelledby="home-title">
      <Container className="pb-12 pt-6 sm:pb-16 sm:pt-8">
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-b border-ink/25 pb-4">
          <p className="journal-kicker text-ink-soft">A campus community for the curious</p>
          <p className="journal-kicker text-ink-soft">GCE Kannur / Kerala</p>
        </div>

        <div className="grid items-center gap-10 py-10 sm:gap-12 sm:py-14 lg:grid-cols-[1.15fr_1fr] lg:gap-12 xl:gap-20">
          <div className="min-w-0">
            <p className="journal-kicker mb-5 max-w-sm text-brand-700">{heroContent.eyebrow}</p>
            <h1 id="home-title" className="hero-headline">
              {heroContent.titleLines[0]}<br />
              {heroContent.titleLines[1]}<br />
              <span className="text-brand-700">{heroContent.titleLines[2]}</span>
            </h1>
            <p className="mt-7 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">{heroContent.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Button href="/contact" size="lg" className="h-auto min-h-12 py-3 text-left">Find your starting point <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" /></Button>
              <a href="#what-we-do" className="journal-link inline-flex min-h-12 items-center gap-3 text-sm underline">Explore the chapter <ArrowDown className="size-4" aria-hidden="true" /></a>
            </div>
          </div>

          <div className="min-w-0 lg:pt-10">
            <div className="border border-ink/25 bg-paper-warm p-4 sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-ink/20 pb-4">
                <p className="journal-kicker">People, not profiles.</p>
                <span className="journal-kicker text-brand-700">Execom ’26</span>
              </div>
              <div className="grid grid-cols-[1.05fr_1fr] items-start gap-3 sm:gap-4">
                {people.map((person, index) => (
                  <figure key={person.name} className={index === 0 ? "row-span-2" : ""}>
                    <div className={`relative overflow-hidden bg-paper-soft ${index === 0 ? "aspect-[3/5]" : "aspect-[5/4]"}`}>
                      <Image
                        src={`/images/team/${person.photo}`}
                        alt={`Portrait of ${person.name}`}
                        fill
                        sizes="(min-width: 1440px) 250px, (min-width: 1024px) 22vw, (min-width: 640px) 43vw, 42vw"
                        priority={index === 0}
                        className="object-cover"
                        style={{ objectPosition: person.photoPosition }}
                      />
                    </div>
                    <figcaption className="mt-2">
                      <p className="text-xs font-medium leading-snug sm:text-sm">{person.name}</p>
                      <p className="mt-1 text-[0.625rem] leading-relaxed text-ink-soft sm:text-xs">{person.domain || person.role}</p>
                    </figcaption>
                  </figure>
                ))}
                <figure>
                  <Link href="/gallery" aria-label="View the Execom 2026 announcement artwork in the gallery" className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700">
                    <div className="relative aspect-[5/4] overflow-hidden bg-paper-soft">
                      <Image src="/images/gallery/posters/execom-2026-leadership.webp" alt="" fill sizes="(min-width: 1024px) 200px, (min-width: 640px) 35vw, 40vw" className="object-cover object-top transition-transform duration-300 hover:scale-[1.03]" />
                    </div>
                  </Link>
                  <figcaption className="mt-2">
                    <p className="text-xs font-medium leading-snug sm:text-sm">Chapter, in the making.</p>
                    <p className="mt-1 text-[0.625rem] leading-relaxed text-ink-soft sm:text-xs">Execom ’26 / Announcement artwork</p>
                  </figcaption>
                </figure>
              </div>
              <div className="mt-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-t border-ink/25 pt-4">
                <p className="max-w-48 text-sm leading-relaxed">Learning starts with a conversation.</p>
                <Link href="/team" aria-label="Meet the Execom team" className="journal-link inline-flex min-h-11 items-center gap-2 text-sm underline">Meet us <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
              </div>
            </div>
            <p className="journal-kicker mt-3 text-ink-soft">From the chapter / Execom 2026</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-ink/25 py-3">
          <p className="journal-kicker">μLearn GCEK / Learn. Build. Share.</p>
          <Link href="/about" className="journal-link inline-flex min-h-11 items-center gap-2 text-sm">A little about us <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
        </div>
      </Container>
    </section>
  );
}
