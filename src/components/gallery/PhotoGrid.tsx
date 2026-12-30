"use client";
import { useState } from "react";
import { Maximize2 } from "lucide-react";
import type { Photo } from "@/content/gallery";
import { PhotoImage } from "../ui/PhotoImage";
import { Lightbox } from "./Lightbox";

export function PhotoGrid({ items }: { items: Photo[] }) {
  const [index, select] = useState<number | null>(null);
  return (
    <>
      <div className="grid items-start gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((photo, i) => (
          <figure key={photo.src}>
            <button
              className="group relative block w-full cursor-zoom-in"
              aria-label={"View image: " + (photo.caption || photo.alt)}
              onClick={() => select(i)}
            >
              <PhotoImage
                photo={photo}
                sizes="(min-width:1024px) 32vw, (min-width:640px) 46vw, 94vw"
              />
              <span className="absolute right-2 top-2 bg-ink p-2 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Maximize2 size={16} />
              </span>
            </button>
            {photo.caption && (
              <figcaption className="mt-2 font-semibold">
                {photo.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
      {index !== null && (
        <Lightbox
          items={items}
          index={index}
          onClose={() => select(null)}
          onNavigate={select}
        />
      )}
    </>
  );
}
