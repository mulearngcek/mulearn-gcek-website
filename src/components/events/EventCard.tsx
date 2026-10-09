import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { externalAnchorProps } from "@/lib/links";
import type { Event } from "@/content/events";

const categories: Record<Event["category"], string> = {
  workshop: "Workshop", hackathon: "Hackathon", meetup: "Meetup",
  "learning-circle": "Learning Circle", competition: "Competition",
  session: "Session", "campus-activity": "Campus Activity", community: "Community",
};
const statuses: Record<Event["status"], string> = {
  upcoming: "Upcoming", ongoing: "Happening now", past: "Past",
};

export function EventCard({ event }: { event: Event }) {
  const date = new Date(`${event.date}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });
  return (
    <article className="h-full py-6 first:pt-0">
      {event.image && (
        <div className="relative mb-6 aspect-[16/10] overflow-hidden">
          <Image src={`/images/events/${event.image}`} alt={event.alt || event.title} fill sizes="(min-width: 1024px) 600px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        </div>
      )}
      <p className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-brand-700">
        <span>{categories[event.category]}</span><span aria-hidden="true">/</span><span>{statuses[event.status]}</span>
      </p>
      <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight">{event.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink/70">{event.description}</p>
      <dl className="mt-5 grid gap-2 text-sm">
        <div className="flex flex-wrap gap-x-4"><dt className="w-12 shrink-0 font-mono text-xs text-ink/70">Date</dt><dd><time dateTime={event.date}>{date}</time></dd></div>
        {event.time && <div className="flex flex-wrap gap-x-4"><dt className="w-12 shrink-0 font-mono text-xs text-ink/70">Time</dt><dd>{event.time}</dd></div>}
        {event.venue && <div className="flex flex-wrap gap-x-4"><dt className="w-12 shrink-0 font-mono text-xs text-ink/70">Venue</dt><dd className="min-w-0 flex-1">{event.venue}</dd></div>}
      </dl>
      {event.link && (
        <a href={event.link} {...externalAnchorProps(event.link)} className="journal-link mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700" aria-label={`${event.linkLabel || "View details"}: ${event.title}`}>
          {event.linkLabel || "View details"}<ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      )}
    </article>
  );
}
