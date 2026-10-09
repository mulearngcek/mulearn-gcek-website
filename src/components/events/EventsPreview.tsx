import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EventCard } from "@/components/events/EventCard";
import { events, eventsCopy } from "@/content/events";

export function EventsPreview() {
  const upcoming = events.filter((event) => event.status !== "past").sort((a, b) => a.date.localeCompare(b.date));
  const past = events.filter((event) => event.status === "past").sort((a, b) => b.date.localeCompare(a.date));
  const items = [...upcoming, ...past].slice(0, 3);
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
        {items.length ? (
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{items.map((event) => <div key={event.slug} className="border-t border-ink/20 pt-6"><EventCard event={event} /></div>)}</div>
        ) : (
          <div className="mt-10 grid gap-5 border-t border-ink/20 py-8 md:grid-cols-[1fr_2fr] md:gap-16">
            <p className="font-mono text-xs uppercase tracking-wider text-ink/70">No published dates</p>
            <div>
              <p className="max-w-xl leading-relaxed text-ink/70">{eventsCopy.previewEmpty}</p>
              <Link href="/about#method" className="journal-link mt-4 inline-block py-2 text-sm font-medium text-brand-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-700">Explore peer learning →</Link>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
