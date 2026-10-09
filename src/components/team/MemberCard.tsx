import { cn } from "@/lib/utils";
import { type TeamMember } from "@/content/team";
import { SocialLinks } from "./SocialLinks";
import { MemberPortrait } from "./MemberPortrait";

export function MemberCard({ member, featured = false, className }: { member: TeamMember; featured?: boolean; className?: string }) {
  const role = member.domain ? `${member.domain} ${member.role}` : member.role;
  return (
    <article className={cn("min-w-0", className)}>
      <MemberPortrait key={member.photo || member.name} name={member.name} photo={member.photo} position={member.photoPosition} />
      <div className="mt-4 border-t border-ink/30 pt-3">
        <h3 className={cn("font-semibold leading-tight tracking-tight", featured ? "text-xl sm:text-2xl" : "text-lg")}>{member.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-brand-700">{role}</p>
        <SocialLinks member={member} />
      </div>
    </article>
  );
}
