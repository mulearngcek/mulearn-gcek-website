import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { JoinCTA } from "@/components/home/JoinCTA";
import { MemberCard } from "@/components/team/MemberCard";
import { teamGroups, teamMembers } from "@/content/team";

export const metadata: Metadata = { title: "Execom 2026", description: "Meet the 2026 executive committee of μLearn GCEK: chapter leadership, creative and media team, and interest group leads." };

export default function TeamPage() {
  const groups = [...teamGroups].sort((a, b) => a.order - b.order);
  return (
    <>
      <section aria-labelledby="team-title">
        <Container className="pb-12 pt-14 sm:pb-16 sm:pt-20">
          <p className="journal-kicker text-brand-700">The people / Execom 2026</p>
          <div className="mt-7 grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-20">
            <h1 id="team-title" className="journal-title max-w-3xl text-[clamp(3rem,6.5vw,6rem)] font-semibold leading-[1.02] tracking-[-0.055em]">A community<br />has many hands.</h1>
            <p className="max-w-md leading-relaxed text-ink-soft">Meet the people behind μLearn GCEK. Chapter leadership, creative voices, and interest group leads—bringing peer learning to life at GCE Kannur.</p>
          </div>
          <nav aria-label="Team sections" className="mt-10 flex flex-wrap gap-x-7 gap-y-2 border-y border-ink/25 py-3">
            {groups.map((group, i) => <a key={group.id} href={`#${group.id}`} className="journal-link inline-flex min-h-11 items-center gap-3 text-sm underline"><span className="font-mono text-xs text-brand-700">0{i + 1}</span>{group.label}</a>)}
          </nav>
        </Container>
      </section>
      {groups.map((group, i) => {
        const members = teamMembers.filter(member => member.group === group.id);
        if (!members.length) return null;
        return (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-24">
            <Container className="pb-16 sm:pb-24">
              <div className="mb-8 grid gap-4 border-t border-ink/25 pt-5 sm:grid-cols-[1fr_1fr] sm:items-end">
                <div><p className="journal-kicker text-brand-700">0{i + 1} / {members.length} people</p><h2 id={`${group.id}-title`} className="mt-3 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">{group.label}</h2></div>
                <p className="max-w-md text-sm leading-relaxed text-ink-soft sm:justify-self-end">{group.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 sm:gap-x-7 lg:grid-cols-4 lg:gap-x-9">
                {members.map(member => <MemberCard key={member.name} member={member} featured={group.id === "core"} />)}
              </div>
            </Container>
          </section>
        );
      })}
      <JoinCTA />
    </>
  );
}
