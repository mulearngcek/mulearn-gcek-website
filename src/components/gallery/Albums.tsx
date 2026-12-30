import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Album } from "@/content/gallery";
import { PhotoImage } from "@/components/ui/PhotoImage";

export function Albums({ items }: { items: Album[] }) {
  return (
    <div className="grid gap-9 md:grid-cols-2">
      {items.map((album) => {
        const artwork = album.category === "Announcement";
        return (
          <Link
            href={"/gallery/" + album.slug}
            key={album.slug}
            className={
              "group " +
              (items.length === 1
                ? "md:col-span-2 md:grid md:grid-cols-2 md:items-center md:gap-14"
                : "")
            }
          >
            {artwork ? (
              <div className="flex items-center justify-center overflow-hidden bg-lilac p-8 sm:p-10">
                {album.photos.slice(0, 2).map((photo, i) => (
                  <div
                    key={photo.src}
                    className={
                      "w-[48%] max-w-64 shadow-lg motion-safe:transition-transform motion-safe:group-hover:rotate-0 " +
                      (i ? "-ml-6 rotate-6" : "-rotate-6")
                    }
                  >
                    <PhotoImage
                      photo={photo}
                      sizes="(min-width:768px) 256px, 42vw"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="relative aspect-[3/2] overflow-hidden">
                <PhotoImage
                  photo={album.photos[0]}
                  mode="cover"
                  sizes="(min-width:768px) 45vw, 95vw"
                />
              </div>
            )}
            <div className="pt-5">
              <p className="eyebrow text-ink-soft">
                {album.year} · {album.photos.length}{" "}
                {album.photos.length === 1 ? "image" : "images"}
              </p>
              <h3 className="mt-2 text-3xl sm:text-4xl group-hover:text-brand-700">
                {album.title}
              </h3>
              <span className="text-link mt-3">
                View album <ArrowUpRight aria-hidden />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
