import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GalleryArchive } from "@/components/gallery/GalleryArchive";
import { galleryCopy, galleryItems } from "@/content/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs and moments from μLearn GCEK — workshops, sessions, campus activities, designs, and achievements.",
};

export default function GalleryPage() {
  return (
    <div className="bg-paper text-ink">
      <section aria-labelledby="gallery-title">
        <Container className="pb-12 pt-14 sm:pb-16 sm:pt-20 lg:pt-24">
          <p className="journal-kicker font-mono text-xs uppercase tracking-widest text-brand-700">{galleryCopy.kicker}</p>
          <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-end lg:gap-16">
            <h1 id="gallery-title" className="journal-title max-w-3xl font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.055em]">{galleryCopy.title}</h1>
            <p className="max-w-xl text-base leading-relaxed text-ink/70">{galleryCopy.introduction}</p>
          </div>
          <div className="journal-rule mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-ink/25 py-3">
            <p className="journal-kicker text-ink-soft">Visual archive / {galleryItems.length} published {galleryItems.length === 1 ? "entry" : "entries"}</p>
            <a href="#archive" className="journal-link inline-flex min-h-11 items-center gap-3 text-sm">Browse the record <ArrowDown className="size-4" aria-hidden="true" /></a>
          </div>
        </Container>
      </section>
      <Container className="pb-16 sm:pb-24">
        {galleryItems.some((item) => item.category === "posters") && (
          <aside aria-labelledby="gallery-series-title" className="mb-12 grid gap-6 border-l-2 border-brand-700 bg-paper-warm p-6 sm:p-8 md:grid-cols-[1fr_2fr] md:gap-12">
            <p className="journal-kicker text-brand-700">Featured series / Execom ’26</p>
            <div>
              <h2 id="gallery-series-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">{galleryCopy.seriesTitle}</h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">{galleryCopy.seriesDescription}</p>
              <Link href="/team" className="journal-link mt-4 inline-flex min-h-11 items-center gap-3 text-sm underline">Meet the team <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </aside>
        )}
        <div id="archive" className="scroll-mt-28">
          <GalleryArchive items={galleryItems} />
        </div>
        {galleryItems.length > 0 && (
          <aside className="mt-16 grid gap-6 border-t border-ink/25 pt-6 md:grid-cols-[1fr_2fr] md:gap-12">
            <p className="journal-kicker text-brand-700">An archive we build together</p>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">{galleryCopy.contributionTitle}</h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">{galleryCopy.contributionDescription}</p>
              <Link href="/contact#reach" className="journal-link mt-4 inline-flex min-h-11 items-center gap-3 text-sm underline">Find the available channels <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </aside>
        )}
      </Container>
    </div>
  );
}
