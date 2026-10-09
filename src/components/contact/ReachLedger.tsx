import { ArrowUpRight, ChevronDown } from "lucide-react";
import { contactChannels, contactCopy, type ContactChannel } from "@/content/contact";

function Row({ channel, index }: { channel: ContactChannel; index: number }) {
  const clickable = Boolean(channel.href);
  const inner = (
    <>
      <span aria-hidden="true" className="pt-1 font-mono text-xs text-brand-700">{String(index + 1).padStart(2, "0")}</span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{channel.label}</h3>
          <span className="journal-kicker text-ink-soft">{clickable ? "Published link" : "Campus information"}</span>
        </div>
        {channel.description && <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">{channel.description}</p>}
      </div>
      <div className="col-start-2 flex min-w-0 items-start justify-between gap-4 sm:col-start-auto">
        <span className={`min-w-0 break-words text-sm leading-relaxed ${clickable ? "text-brand-700 underline decoration-brand-700/40 underline-offset-4" : "text-ink"}`}>
          {channel.value || "Open channel"}
          {channel.external && <span className="sr-only"> (opens in a new tab)</span>}
        </span>
        {clickable && <ArrowUpRight className="mt-0.5 size-5 shrink-0 text-brand-700" aria-hidden="true" />}
      </div>
    </>
  );
  const classes = "grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-x-4 gap-y-4 py-7 sm:grid-cols-[2rem_minmax(0,1.3fr)_minmax(0,1fr)] sm:gap-x-6 sm:py-8";

  return (
    <li className="border-b border-ink/20">
      {clickable ? (
        <a href={channel.href} {...(channel.external ? { target: "_blank", rel: "noreferrer" } : {})} className={`${classes} group transition-colors hover:bg-paper-warm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700`}>{inner}</a>
      ) : <div className={classes}>{inner}</div>}
    </li>
  );
}

export function ReachLedger() {
  const published = contactChannels.filter((channel) => channel.status === "active");
  const pending = contactChannels.filter((channel) => channel.status === "pending");
  const hasChapterContact = published.some((channel) => channel.id !== "campus" && channel.id !== "platform" && channel.href);

  return (
    <div className="mt-8">
      {!hasChapterContact && (
        <p className="border-l-2 border-brand-700 bg-paper-warm px-5 py-4 text-sm leading-relaxed text-ink-soft">{contactCopy.noChapterContact}</p>
      )}
      {published.length > 0 && (
        <ul aria-label="Published contact and campus information" className="mt-6 border-t border-ink/20">
          {published.map((channel, index) => <Row key={channel.id} channel={channel} index={index} />)}
        </ul>
      )}
      {pending.length > 0 && (
        <details className="group mt-6 border-y border-ink/20">
          <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700 [&::-webkit-details-marker]:hidden">
            <span className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <span className="text-sm font-medium">{contactCopy.pendingTitle}</span>
              <span className="font-mono text-[11px] text-ink-soft">{pending.length} unavailable channels</span>
            </span>
            <ChevronDown className="size-4 shrink-0 text-brand-700 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="border-t border-ink/20 pb-5 pt-4">
            <p className="max-w-2xl text-sm leading-relaxed text-ink-soft">{contactCopy.pendingNote}</p>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {pending.map((channel) => (
                <li key={channel.id} className="flex flex-wrap items-baseline justify-between gap-3 border-t border-ink/10 py-3">
                  <span className="text-sm text-ink-soft">{channel.label}</span>
                  <span className="font-mono text-[11px] text-ink-soft">Not published</span>
                </li>
              ))}
            </ul>
          </div>
        </details>
      )}
    </div>
  );
}
