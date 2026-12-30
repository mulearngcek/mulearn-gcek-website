"use client";
import { useState } from "react";
import type { Album } from "@/content/gallery";
import { Albums } from "./Albums";

export function GalleryArchive({ items }: { items: Album[] }) {
  const [year, setYear] = useState<number | null>(null);
  const years = Array.from(new Set(items.map((item) => item.year))).sort(
    (a, b) => b - a,
  );
  const visible = items.filter((item) => year === null || item.year === year);
  const collections = [
    {
      title: "Campus memories",
      albums: visible.filter((a) => a.category !== "Announcement"),
    },
    {
      title: "Announcements",
      albums: visible.filter((a) => a.category === "Announcement"),
    },
  ];
  return (
    <>
      {years.length > 1 && (
        <div
          role="group"
          aria-label="Filter albums by year"
          className="mb-8 flex flex-wrap"
        >
          {[null, ...years].map((value) => (
            <button
              key={value ?? "all"}
              aria-pressed={year === value}
              className="year"
              onClick={() => setYear(value)}
            >
              {value ?? "All years"}
            </button>
          ))}
        </div>
      )}
      <div aria-live="polite" className="space-y-10">
        {collections
          .filter((c) => c.albums.length)
          .map((c) => (
            <section key={c.title}>
              <h2 className="mb-5 text-xl">{c.title}</h2>
              <Albums items={c.albums} />
            </section>
          ))}
      </div>
    </>
  );
}
