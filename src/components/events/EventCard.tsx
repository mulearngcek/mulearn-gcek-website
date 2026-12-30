import Link from "next/link";
import type { ChapterEvent } from "@/content/events";
import { formatDate } from "@/lib/events";
import { PhotoImage } from "@/components/ui/PhotoImage";

export function EventCard({
  event,
  past,
}: {
  event: ChapterEvent;
  past: boolean;
}) {
  return (
    <article
      id={event.slug}
      className="flex flex-col items-start gap-6 border-t border-ink/20 py-7 sm:flex-row sm:gap-10"
    >
      {event.poster && (
        <div className="w-full max-w-xs shrink-0 sm:w-1/3">
          <PhotoImage
            photo={event.poster}
            sizes="(min-width:768px) 320px, 86vw"
          />
        </div>
      )}
      <div className="max-w-2xl">
        <p className="eyebrow text-brand-700">{event.category}</p>
        <h3 className="my-3 text-3xl">{event.title}</h3>
        <p className="font-semibold">
          <time dateTime={event.start}>{formatDate(event.start)}</time>
          {event.end && " – " + formatDate(event.end)}
          {event.venue && " · " + event.venue}
        </p>
        <p className="mt-3 text-ink-soft">{event.description}</p>
        <div className="flex flex-wrap gap-x-6">
          {!past && event.registration && (
            <a className="text-link" href={event.registration}>
              Register for {event.title}
            </a>
          )}
          {event.report && (
            <a className="text-link" href={event.report}>
              Read report
            </a>
          )}
          {event.album && (
            <Link className="text-link" href={"/gallery/" + event.album}>
              View album
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
