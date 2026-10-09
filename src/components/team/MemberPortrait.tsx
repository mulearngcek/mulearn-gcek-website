"use client";

import Image from "next/image";
import { useState } from "react";
import { initialsOf } from "@/content/team";

export function MemberPortrait({ name, photo, position, sizes }: { name: string; photo?: string; position?: string; sizes?: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-paper-soft">
      {photo && !failed ? (
        <Image
          src={`/images/team/${photo}`}
          alt={`Portrait of ${name}`}
          fill
          sizes={sizes || "(min-width: 1440px) 292px, (min-width: 1024px) 23vw, 46vw"}
          className="object-cover transition-transform duration-300 group-hover/member:scale-[1.025] motion-reduce:transform-none"
          style={{ objectPosition: position || "50% 20%" }}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="grid h-full place-content-center px-3 text-center">
          <span aria-hidden="true" className="text-4xl font-medium text-ink-soft sm:text-5xl">{initialsOf(name)}</span>
          <span className="journal-kicker mt-4 text-ink-soft">Portrait unavailable</span>
        </div>
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 border border-ink/15" />
    </div>
  );
}
