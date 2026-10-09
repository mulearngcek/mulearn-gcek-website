import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EventCard } from "@/components/events/EventCard";
import { CalendarNote } from "@/components/events/CalendarNote";
import { events, eventsCopy } from "@/content/events";

export const metadata: Metadata = {
  title: "Events",
  description: "Workshops, hackathons, meetups, and learning sessions at μLearn GCEK — Government College of Engineering, Kannur.",
};

export default function EventsPage() {
  const upcoming = events.filter((event) => event.status !== "past").sort((a, b) => a.date.localeCompare(b.date));
  const past = events.filter((event) => event.status === "past").sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="bg-paper text-ink">
      <section aria-labelledby="events-title">
        <Container className="pb-12 pt-14 sm:pb-16 sm:pt-20 lg:pt-24">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="journal-kicker text-brand-700">{eventsCopy.kicker}</p>
            <p className="journal-kicker text-ink-soft">μLearn GCEK / Campus journal</p>
          </div>
          <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-end lg:gap-16">
            <h1 id="events-title" className="journal-title max-w-3xl font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.055em]">{eventsCopy.title}</h1>
            <div className="lg:border-l lg:border-ink/20 lg:pl-8">
              <p className="max-w-xl leading-relaxed text-ink-soft">{eventsCopy.introduction}</p>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink-soft">{eventsCopy.calendarNote}</p>
            </div>
          </div>
          <nav aria-label="Event sections" className="journal-rule mt-10 grid border-y sm:mt-12 sm:grid-cols-3">
            {[
              { href: "#upcoming", label: "Coming up", note: `${upcoming.length} published`, index: "01" },
              { href: "#archive", label: "The archive", note: `${past.length} published`, index: "02" },
              { href: "#participate", label: "Ways to take part", note: "Start here", index: "03" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="group flex min-h-16 items-center gap-4 border-ink/20 px-1 py-4 transition-colors hover:bg-paper-warm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700 max-sm:border-b max-sm:last:border-b-0 sm:px-5 sm:first:pl-0 sm:not-last:border-r">
                <span aria-hidden="true" className="font-mono text-xs text-brand-700">{item.index}</span>
                <span className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className="text-sm font-medium group-hover:text-brand-700">{item.label}</span>
                  <span className="font-mono text-[11px] text-ink-soft">{item.note}</span>
                </span>
              </Link>
            ))}
          </nav>
        </Container>
      </section>

      <Container className="pb-16 sm:pb-24">
        <section id="upcoming" aria-labelledby="upcoming-title" className="journal-section scroll-mt-24">
          <div className="grid gap-7 md:grid-cols-[1fr_2fr] md:gap-12 lg:gap-16">
            <div className="border-t-2 border-brand-700 pt-5">
              <p className="journal-kicker text-brand-700">01 / Coming up</p>
              <h2 id="upcoming-title" className="journal-title mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl">{eventsCopy.upcomingTitle}</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">{eventsCopy.upcomingDescription}</p>
            </div>
            {upcoming.length ? (
              <div className="divide-y divide-ink/20">{upcoming.map((event) => <EventCard key={event.slug} event={event} />)}</div>
            ) : <CalendarNote kind="upcoming" />}
          </div>
        </section>

        <section id="archive" aria-labelledby="archive-title" className="journal-section mt-14 scroll-mt-24 sm:mt-20">
          <div className="grid gap-7 md:grid-cols-[1fr_2fr] md:gap-12 lg:gap-16">
            <div className="journal-rule border-t pt-5">
              <p className="journal-kicker text-brand-700">02 / Looking back</p>
              <h2 id="archive-title" className="journal-title mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl">{eventsCopy.archiveTitle}</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">{eventsCopy.archiveDescription}</p>
            </div>
            {past.length ? (
              <div className="divide-y divide-ink/20">{past.map((event) => <EventCard key={event.slug} event={event} />)}</div>
            ) : <CalendarNote kind="archive" />}
          </div>
        </section>

        <section id="participate" aria-labelledby="participate-title" className="journal-section journal-rule mt-14 scroll-mt-24 border-t pt-8 sm:mt-20">
          <p className="journal-kicker text-brand-700">03 / Beyond the calendar</p>
          <div className="mt-6 grid gap-6 md:grid-cols-[1fr_1fr] md:gap-12 lg:gap-16">
            <h2 id="participate-title" className="journal-title max-w-xl font-display text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl">{eventsCopy.participationTitle}</h2>
            <p className="max-w-xl leading-relaxed text-ink-soft">{eventsCopy.participationDescription}</p>
          </div>
          <ul className="mt-8 grid gap-x-12 sm:grid-cols-2 lg:gap-x-16">
            {eventsCopy.participationPaths.map((path, index) => (
              <li key={path.href} className="border-t border-ink/20 py-6">
                <p className="journal-kicker text-brand-700">Path / {String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">{path.title}</h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-soft">{path.description}</p>
                <Link href={path.href} className="journal-link mt-4 inline-flex min-h-11 items-center gap-3 text-sm font-medium text-brand-700 underline decoration-brand-700/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700">
                  {path.label}<ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </div>
  );
}
