import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { galleryCopy, galleryItems } from "@/content/gallery";

export function GalleryPreview() {
  const items = galleryItems.slice(0, 3);
  return (
    <section aria-labelledby="gallery-preview-title" className="journal-section bg-paper text-ink">
      <Container className="py-16 sm:py-24">
        <div className="journal-rule border-t border-ink/30 pt-6">
          <p className="journal-kicker font-mono text-xs uppercase tracking-widest text-brand-700">Gallery / The visual archive</p>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <h2 id="gallery-preview-title" className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{galleryCopy.previewTitle}</h2>
            <Button variant="ghost" href="/gallery" className="journal-link px-0 text-brand-700 decoration-brand-700">Open the archive <ArrowRight className="size-4" aria-hidden="true" /></Button>
          </div>
        </div>
        {items.length > 0 && <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink-soft">{galleryCopy.archiveNote}</p>}
        {items.length ? (
          <div className="mt-10 grid items-start gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <figure key={item.src} className={index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}>
                <Link href="/gallery" aria-label={`Open gallery: ${item.caption || item.alt}`} className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700">
                  <Image src={`/images/gallery/${item.src}`} alt={item.alt} width={item.width || 800} height={item.height || 600} sizes={index === 0 ? "(min-width: 1024px) 800px, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"} className="h-auto w-full" />
                </Link>
                <figcaption className="mt-3 border-t border-ink/20 pt-3 text-sm leading-relaxed">{item.caption || item.alt}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-5 border-t border-ink/20 py-8 md:grid-cols-[1fr_2fr] md:gap-16">
            <p className="font-mono text-xs uppercase tracking-wider text-ink/70">No published photographs</p>
            <div>
              <p className="max-w-xl leading-relaxed text-ink/70">{galleryCopy.previewEmpty}</p>
              <Link href="/contact#reach" className="journal-link mt-4 inline-block py-2 text-sm font-medium text-brand-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-700">Have a chapter photograph? See contact channels →</Link>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
