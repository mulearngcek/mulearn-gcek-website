"use client";
import Image from "next/image";
import { useState } from "react";
import type { Photo } from "@/content/gallery";

export function PhotoImage({
  photo,
  sizes,
  mode = "natural",
}: {
  photo: Photo;
  sizes: string;
  mode?: "natural" | "cover" | "full";
}) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <span className="grid min-h-28 place-content-center bg-lilac p-4 text-sm text-ink">
        {photo.alt}
      </span>
    );
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      sizes={sizes}
      onError={() => setFailed(true)}
      {...(mode === "natural"
        ? { width: photo.width, height: photo.height }
        : { fill: true })}
      loading={mode === "full" ? "eager" : "lazy"}
      className={
        mode === "full"
          ? "object-contain"
          : mode === "cover"
            ? "object-cover motion-safe:transition-transform motion-safe:group-hover:scale-[1.025]"
            : "h-auto w-full"
      }
      style={mode === "cover" ? { objectPosition: photo.position } : undefined}
    />
  );
}
