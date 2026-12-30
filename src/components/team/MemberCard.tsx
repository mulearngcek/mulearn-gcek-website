import type { TeamMember } from "@/content/execom/types";
import { MemberPortrait } from "./MemberPortrait";
import { SocialLinks } from "./SocialLinks";

export function MemberCard({ member }: { member: TeamMember }) {
  return (
    <article className="min-w-0 max-w-[184px]">
      <MemberPortrait member={member} />
      <h3 className="mt-4 text-lg leading-tight tracking-tight [overflow-wrap:anywhere]">
        {member.name}
      </h3>
      <p className="mt-1 text-sm font-semibold text-brand-700">
        {[member.domain, member.role].filter(Boolean).join(" ")}
      </p>
      <SocialLinks member={member} />
    </article>
  );
}
