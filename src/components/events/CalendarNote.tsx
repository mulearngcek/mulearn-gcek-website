import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { eventsCopy } from "@/content/events";

export function CalendarNote({ kind }: { kind: "upcoming" | "archive" }) {
  const upcoming = kind === "upcoming";
  const title = upcoming ? eventsCopy.emptyUpcomingTitle : eventsCopy.emptyArchiveTitle;
  const description = upcoming ? eventsCopy.emptyUpcomingDescription : eventsCopy.emptyArchiveDescription;
  const link = upcoming ? eventsCopy.upcomingLink : eventsCopy.archiveLink;

  return (
    <div className={`border border-ink/20 ${upcoming ? "bg-paper-warm" : "bg-paper"}`}>
      <div className="flex items-center justify-between gap-4 border-b border-ink/20 px-5 py-4 sm:px-8">
        <p className="journal-kicker text-ink-soft">{upcoming ? "Calendar note" : "Archive note"}</p>
        <span aria-hidden="true" className="font-mono text-xs text-brand-700">— / —</span>
      </div>
      <div className="px-5 py-8 sm:p-8 lg:p-10">
        <p className="journal-kicker text-brand-700">{upcoming ? "No upcoming dates published" : "No past entries published"}</p>
        <h3 className="journal-title mt-5 max-w-lg font-display text-3xl font-semibold leading-[1.1] tracking-[-0.04em] sm:text-4xl">{title}</h3>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">{description}</p>
        <Link href={link.href} className="journal-link mt-6 inline-flex min-h-11 items-center gap-3 text-sm font-medium text-brand-700 underline decoration-brand-700/40 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700">
          {link.label}<ArrowRight className="size-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
