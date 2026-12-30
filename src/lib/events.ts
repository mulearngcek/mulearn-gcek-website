import type { ChapterEvent } from "../content/events";

const timeZone = "Asia/Kolkata";
const day = new Intl.DateTimeFormat("en-IN", {
  timeZone,
  day: "numeric",
  month: "short",
  year: "numeric",
});
const timed = new Intl.DateTimeFormat("en-IN", {
  timeZone,
  dateStyle: "medium",
  timeStyle: "short",
});

// IST observes UTC+05:30 throughout the year. A date-only end includes that entire day.
export function instant(value: string, end = false) {
  const local =
    value.length === 10 ? value + (end ? "T23:59:59.999" : "T00:00") : value;
  return Date.parse(local + "+05:30");
}

export function formatDate(value: string) {
  return value.length === 10
    ? day.format(instant(value))
    : timed.format(instant(value)) + " IST";
}

export function endTime(event: ChapterEvent) {
  if (event.end?.includes("T")) return instant(event.end) - 1;
  return instant(event.end ?? event.start.slice(0, 10), true);
}

export function timeline(events: ChapterEvent[], now: number) {
  const sorted = [...events].sort(
    (a, b) => instant(a.start) - instant(b.start),
  );
  return {
    ongoing: sorted.filter((e) => instant(e.start) <= now && endTime(e) >= now),
    upcoming: sorted.filter((e) => instant(e.start) > now),
    past: sorted.filter((e) => endTime(e) < now).reverse(),
  };
}
