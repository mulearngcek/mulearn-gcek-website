"use client";
import Image from "next/image";
import { useState } from "react";
import { initialsOf } from "@/lib/initials";
import type { TeamMember } from "@/content/execom/types";

export function MemberPortrait({
  member,
  small = false,
}: {
  member: TeamMember;
  small?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={
        "relative overflow-hidden aspect-square bg-lilac " +
        (small ? "rounded-full w-14 sm:w-20" : "max-w-[184px] rounded-sm")
      }
    >
      {member.photo && !failed ? (
        <Image
          src={"/images/team/" + member.photo}
          fill
          sizes={small ? "80px" : "184px"}
          alt={small ? "" : "Portrait of " + member.name}
          onError={() => setFailed(true)}
          className="object-cover"
          style={{ objectPosition: member.photoPosition || "50% 20%" }}
        />
      ) : (
        <span
          aria-hidden
          className="grid h-full place-items-center text-xl font-bold text-brand-700"
        >
          {initialsOf(member.name)}
        </span>
      )}
    </div>
  );
}
