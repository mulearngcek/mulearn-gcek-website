"use client";

import Image from "next/image";
import { useState } from "react";
import { initialsOf } from "@/content/team";

export function MemberPortrait({ name, photo, position }: { name: string; photo?: string; position?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-paper-soft">
      {photo && !failed ? (
        <Image src={`/images/team/${photo}`} alt={`Portrait of ${name}`} fill sizes="(min-width: 1280px) 280px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" className="object-cover transition-transform duration-300 hover:scale-[1.025] motion-reduce:hover:scale-100" style={{ objectPosition: position || "50% 20%" }} onError={() => setFailed(true)} />
      ) : <div className="grid h-full place-content-center text-center"><span aria-hidden="true" className="text-5xl font-medium text-ink-soft">{initialsOf(name)}</span><span className="journal-kicker mt-4 text-ink-soft">Portrait unavailable</span></div>}
    </div>
  );
}
