import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EventCard } from "@/components/events/EventCard";
import { eventsCopy, getEventTimeline } from "@/content/events";

export function EventsPreview() {
  const { upcoming, past } = getEventTimeline();
  const featured = upcoming[0];
  const archive = past.slice(0, featured ? 2 : 3);
  return (
    <section aria-labelledby="events-preview-title" className="journal-section bg-[#f6f5ef] text-[#20211f]">
      <Container className="py-16 sm:py-24">
        <div className="journal-rule border-t border-ink/30 pt-6">
          <p className="journal-kicker font-mono text-xs uppercase tracking-widest text-brand-700">Events / The chapter calendar</p>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <h2 id="events-preview-title" className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{eventsCopy.previewTitle}</h2>
            <Button variant="ghost" href="/events" className="journal-link px-0 text-brand-700 decoration-brand-700">The events ledger <ArrowRight className="size-4" aria-hidden="true" /></Button>
          </div>
        </div>
        {featured ? (
          <div className="mt-10 grid gap-8 border-t-2 border-brand-700 pt-6 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
            <div>
              <p className="journal-kicker text-brand-700">Next up / {featured.status === "ongoing" ? "Happening now" : "Coming up"}</p>
              <EventCard event={featured} />
            </div>
            <aside className="flex flex-col items-start justify-between gap-6 border-t border-ink/20 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <p className="journal-kicker text-ink-soft">Make a plan</p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">Check the event details, then use its published link to take part. If no registration link is listed, visit the events page for the full calendar.</p>
              </div>
              <Link href="/events#upcoming" className="journal-link inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand-700 underline underline-offset-4">See all upcoming events <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </aside>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 border-t border-ink/20 py-8 md:grid-cols-[1fr_2fr] md:gap-16">
            <p className="font-mono text-xs uppercase tracking-wider text-ink/70">No upcoming dates</p>
            <div>
              <p className="max-w-xl leading-relaxed text-ink/70">{eventsCopy.previewEmpty}</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                <Link href="/contact#join" className="journal-link inline-flex min-h-11 items-center text-sm font-medium text-brand-700 underline underline-offset-4">Explore ways to get involved →</Link>
                <Link href="/events#archive" className="journal-link inline-flex min-h-11 items-center text-sm font-medium text-brand-700 underline underline-offset-4">Visit the event archive →</Link>
              </div>
            </div>
          </div>
        )}
        {archive.length > 0 && (
          <div className="mt-10 border-t border-ink/20 pt-5">
            <p className="journal-kicker text-ink-soft">From the archive</p>
            <div className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">{archive.map((event) => <div key={event.slug} className="border-t border-ink/20 pt-5"><EventCard event={event} /></div>)}</div>
          </div>
        )}
      </Container>
    </section>
  );
}
