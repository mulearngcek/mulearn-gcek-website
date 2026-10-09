import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { EventCard } from "@/components/events/EventCard";
import { events, eventsCopy } from "@/content/events";

export const metadata: Metadata = {
  title: "Events",
  description: "Workshops, hackathons, meetups, and learning sessions at μLearn GCEK — Government College of Engineering, Kannur.",
};

export default function EventsPage() {
  const upcoming = events.filter((event) => event.status !== "past").sort((a, b) => a.date.localeCompare(b.date));
  const past = events.filter((event) => event.status === "past").sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="bg-[#f6f5ef] text-[#20211f]">
      <section aria-labelledby="events-title">
        <Container className="pb-12 pt-14 sm:pb-16 sm:pt-20 lg:pt-24">
          <p className="journal-kicker font-mono text-xs uppercase tracking-widest text-brand-700">{eventsCopy.kicker}</p>
          <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-end lg:gap-16">
            <h1 id="events-title" className="journal-title max-w-3xl font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.055em]">{eventsCopy.title}</h1>
            <p className="max-w-xl text-base leading-relaxed text-ink/70">{eventsCopy.introduction}</p>
          </div>
          <nav aria-label="Event sections" className="journal-rule mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-ink/20 pt-4 font-mono text-xs">
            <Link href="#upcoming" className="journal-link py-2 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-700">Coming up / {upcoming.length}</Link>
            <Link href="#archive" className="journal-link py-2 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-700">Archive / {past.length}</Link>
          </nav>
        </Container>
      </section>
      <Container className="pb-16 sm:pb-24">
        <section id="upcoming" aria-labelledby="upcoming-title" className="journal-section scroll-mt-24">
          <div className="journal-rule grid gap-6 border-t border-ink/30 py-8 md:grid-cols-[1fr_2fr] md:gap-16">
            <div>
              <p className="journal-kicker font-mono text-xs uppercase tracking-widest text-brand-700">01 / Coming up</p>
              <h2 id="upcoming-title" className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{eventsCopy.upcomingTitle}</h2>
            </div>
            {upcoming.length ? (
              <div className="divide-y divide-ink/20">{upcoming.map((event) => <EventCard key={event.slug} event={event} />)}</div>
            ) : (
              <div className="border-l-2 border-brand-700 pl-5 sm:pl-8">
                <p className="font-mono text-xs uppercase tracking-wider text-ink/70">Calendar / No published entries</p>
                <h3 className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl">{eventsCopy.emptyUpcomingTitle}</h3>
                <p className="mt-4 max-w-xl leading-relaxed text-ink/70">{eventsCopy.emptyUpcomingDescription}</p>
                <Link href="/contact" className="journal-link mt-6 inline-block py-2 text-sm font-medium text-brand-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-700">Find the available community channels →</Link>
              </div>
            )}
          </div>
        </section>
        <section id="archive" aria-labelledby="archive-title" className="journal-section mt-12 scroll-mt-24 sm:mt-20">
          <div className="journal-rule grid gap-6 border-t border-ink/30 py-8 md:grid-cols-[1fr_2fr] md:gap-16">
            <div>
              <p className="journal-kicker font-mono text-xs uppercase tracking-widest text-brand-700">02 / Looking back</p>
              <h2 id="archive-title" className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{eventsCopy.archiveTitle}</h2>
            </div>
            {past.length ? (
              <div className="divide-y divide-ink/20">{past.map((event) => <EventCard key={event.slug} event={event} />)}</div>
            ) : (
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{eventsCopy.emptyArchiveTitle}</h3>
                <p className="mt-4 max-w-xl leading-relaxed text-ink/70">{eventsCopy.emptyArchiveDescription}</p>
                <Link href="/about#method" className="journal-link mt-6 inline-block py-2 text-sm font-medium text-brand-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-700">Read how learning happens here →</Link>
              </div>
            )}
          </div>
        </section>
      </Container>
    </div>
  );
}
