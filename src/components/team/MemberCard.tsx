import { cn } from "@/lib/utils";
import { type TeamMember } from "@/content/team";
import { SocialLinks } from "./SocialLinks";
import { MemberPortrait } from "./MemberPortrait";

export function MemberCard({ member, featured = false, index, portraitSizes, className }: {
  member: TeamMember;
  featured?: boolean;
  index?: number;
  portraitSizes?: string;
  className?: string;
}) {
  return (
    <article className={cn("group/member min-w-0", className)}>
      <MemberPortrait key={member.photo || member.name} name={member.name} photo={member.photo} position={member.photoPosition} sizes={portraitSizes} />
      <div className="mt-3 border-t border-ink/30 pt-3 sm:mt-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className={cn("min-w-0 font-semibold leading-snug tracking-tight [overflow-wrap:anywhere]", featured ? "text-lg sm:text-2xl" : "text-base sm:text-lg")}>{member.name}</h3>
          {index !== undefined && <span className="shrink-0 font-mono text-[0.625rem] text-ink-soft" aria-hidden="true">{String(index).padStart(2, "0")}</span>}
        </div>
        {member.domain && <p className="mt-2 text-sm font-medium leading-snug text-brand-700">{member.domain}</p>}
        <p className={cn("text-xs leading-relaxed sm:text-sm", member.domain ? "mt-1 text-ink-soft" : "mt-2 text-brand-700")}>{member.role}</p>
        <SocialLinks member={member} />
      </div>
    </article>
  );
}
