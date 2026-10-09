import { ArrowUpRight } from "lucide-react";
import { contactChannels, type ContactChannel } from "@/content/contact";

function Row({ channel, index }: { channel: ContactChannel; index: number }) {
  const clickable = channel.status === "active" && Boolean(channel.href);
  const inner = (
    <>
      <span aria-hidden="true" className="font-mono text-xs text-brand-700">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="text-base font-semibold tracking-tight">{channel.label}</h3>
      <span className="col-start-2 flex min-w-0 items-center justify-between gap-4 text-sm leading-relaxed sm:col-start-auto">
        <span className="min-w-0 break-words">{channel.status === "pending" ? "Not published yet" : channel.value || "Open channel"}</span>
        {clickable && <ArrowUpRight className="size-4 shrink-0 text-brand-700" aria-hidden="true" />}
      </span>
    </>
  );
  const classes = "grid grid-cols-[1.5rem_1fr] items-baseline gap-x-4 gap-y-2 py-5 sm:grid-cols-[2rem_1fr_1.5fr] sm:gap-x-6";
  return (
    <li className="border-b border-ink/20">
      {clickable ? (
        <a href={channel.href} {...(channel.external ? { target: "_blank", rel: "noreferrer" } : {})} className={`${classes} journal-link text-ink hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700`}>{inner}</a>
      ) : <div className={`${classes} ${channel.status === "pending" ? "text-ink/70" : "text-ink"}`}>{inner}</div>}
    </li>
  );
}

export function ReachLedger() {
  return <ul className="mt-8 border-t border-ink/20">{contactChannels.map((channel, index) => <Row key={channel.id} channel={channel} index={index} />)}</ul>;
}
