"use client";
import { useState, useEffect } from "react";
import { type ChapterEvent } from "@/content/events";
import { timeline, endTime, instant } from "@/lib/events";
import { EventCard } from "./EventCard";

// Sleep until the next status change. Recheck on tab restoration and at least hourly.
export function Calendar({
  items,
  initialTime,
  compact = false,
}: {
  items: ChapterEvent[];
  initialTime: number;
  compact?: boolean;
}) {
  const [now, setNow] = useState(initialTime);
  useEffect(() => {
    let timer: number;
    function refresh() {
      window.clearTimeout(timer);
      const time = Date.now();
      setNow(time);
      let delay = 3600000;
      for (const e of items) {
        for (const boundary of [instant(e.start), endTime(e) + 1]) {
          if (boundary > time) delay = Math.min(delay, boundary - time);
        }
      }
      timer = window.setTimeout(refresh, delay);
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, [items]);
  const { ongoing, upcoming, past } = timeline(items, now);
  const years = Array.from(new Set(past.map((e) => e.start.slice(0, 4))));
  const sections = [
    { label: "Happening now", list: ongoing, past: false },
    { label: "Coming up", list: upcoming, past: false },
    ...(compact
      ? [{ label: "Recently", list: past, past: true }]
      : years.map((year) => ({
          label: "Past events · " + year,
          list: past.filter((e) => e.start.startsWith(year)),
          past: true,
        }))),
  ];
  return (
    <div className="space-y-8">
      {sections
        .filter((s) => s.list.length)
        .map((section) => (
          <section key={section.label}>
            <h2 className="mb-4 text-2xl">{section.label}</h2>
            {section.list.slice(0, compact ? 1 : undefined).map((event) => (
              <EventCard event={event} key={event.slug} past={section.past} />
            ))}
          </section>
        ))}
    </div>
  );
}
