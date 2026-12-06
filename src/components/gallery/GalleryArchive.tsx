"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { galleryCategories, galleryCopy, type GalleryItem } from "@/content/gallery";
import { Lightbox } from "@/components/gallery/Lightbox";
import { cn } from "@/lib/utils";

type Filter = "all" | (typeof galleryCategories)[number]["id"];

function categoryLabel(id: GalleryItem["category"]) {
  return galleryCategories.find((category) => category.id === id)?.label ?? id;
}

export function GalleryArchive({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const filtered = useMemo(() => filter === "all" ? items : items.filter((item) => item.category === filter), [items, filter]);

  if (items.length === 0) {
    return (
      <section aria-labelledby="empty-gallery-title" className="journal-section">
        <div className="journal-rule grid gap-8 border-t border-ink/30 py-8 md:grid-cols-[1fr_2fr] md:gap-16 sm:py-10">
          <p className="journal-kicker font-mono text-xs uppercase tracking-widest text-brand-700">01 / An open archive</p>
          <div>
            <h2 id="empty-gallery-title" className="max-w-xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{galleryCopy.emptyTitle}</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-ink/70">{galleryCopy.emptyDescription}</p>
            <Link href="/events" className="journal-link mt-5 inline-block py-2 text-sm font-medium text-brand-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-700">Visit the events ledger →</Link>
          </div>
        </div>
        <div className="journal-rule mt-10 grid gap-8 border-t border-ink/20 pt-8 md:grid-cols-[1fr_2fr] md:gap-16">
          <p className="journal-kicker font-mono text-xs uppercase tracking-widest text-brand-700">02 / Contribute to the record</p>
          <div>
            <h3 className="text-xl font-semibold tracking-tight">{galleryCopy.contributionTitle}</h3>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/70">{galleryCopy.contributionDescription}</p>
            <Link href="/contact#reach" className="journal-link mt-4 inline-block py-2 text-sm font-medium text-brand-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-700">See available contact channels →</Link>
          </div>
        </div>
      </section>
    );
  }

  const filters: Filter[] = ["all", ...galleryCategories.map((category) => category.id)];
  return (
    <section aria-label="Published gallery" className="journal-section">
      <div role="group" aria-label="Filter images by category" className="journal-rule flex flex-wrap gap-x-6 gap-y-2 border-y border-ink/20 py-3">
        {filters.map((id) => {
          const count = id === "all" ? items.length : items.filter((item) => item.category === id).length;
          if (!count && id !== "all") return null;
          return (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => { setFilter(id); setLightboxIndex(null); }} className={cn("min-h-11 border-b-2 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700", filter === id ? "border-brand-700 text-brand-700" : "border-transparent text-ink/70 hover:text-ink")}>
              {id === "all" ? "All entries" : categoryLabel(id)}<span className="ml-2 font-mono text-xs">{count}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-tight">{galleryCopy.archiveTitle}</h2>
        <p aria-live="polite" aria-atomic="true" className="font-mono text-xs leading-relaxed text-ink-soft">Showing {filtered.length} of {items.length} / Open an image for a closer look</p>
      </div>
      <div className="mt-8 grid items-start gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, index) => (
          <figure key={item.src} className={index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}>
            <button type="button" onClick={() => setLightboxIndex(index)} onKeyDown={event => { if (event.key === "Enter") { event.preventDefault(); setLightboxIndex(index); } }} aria-label={`View image: ${item.caption || item.alt}`} className="group block w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700">
              <Image src={`/images/gallery/${item.src}`} alt={item.alt} width={item.width || 800} height={item.height || 600} sizes={index === 0 ? "(min-width: 1024px) 800px, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"} className="h-auto w-full transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none" />
            </button>
            <figcaption className="mt-4 border-t border-ink/20 pt-3">
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-brand-700">{categoryLabel(item.category)}{item.date ? ` / ${item.date}` : ""}</p>
                <span className="font-mono text-[11px] text-ink-soft">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed">{item.caption || item.alt}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      {lightboxIndex !== null && <Lightbox items={filtered} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onNavigate={setLightboxIndex} />}
    </section>
  );
}
