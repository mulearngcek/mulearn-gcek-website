import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { JoinCTA } from "@/components/home/JoinCTA";
import { MemberCard } from "@/components/team/MemberCard";
import { teamGroups, teamMembers } from "@/content/team";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Execom 2026", description: "Meet the 2026 executive committee of μLearn GCEK: chapter leadership, creative and media team, and interest group leads." };

export default function TeamPage() {
  const groups = [...teamGroups]
    .sort((a, b) => a.order - b.order)
    .map((group) => ({ ...group, members: teamMembers.filter((member) => member.group === group.id) }))
    .filter((group) => group.members.length > 0);

  return (
    <>
      <section aria-labelledby="team-title">
        <Container className="pb-12 pt-6 sm:pb-16 sm:pt-8">
          <div className="flex flex-wrap justify-between gap-2 border-b border-ink/25 pb-4">
            <p className="journal-kicker text-brand-700">The people / Execom 2026</p>
            <p className="journal-kicker text-ink-soft">μLearn GCEK / Committee directory</p>
          </div>
          <div className="grid gap-8 py-10 sm:py-14 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16">
            <h1 id="team-title" className="journal-title min-w-0 text-[clamp(2.75rem,6.5vw,6rem)] font-semibold leading-[1.02] tracking-[-0.055em]">A community<br />has many <span className="text-brand-700">hands.</span></h1>
            <div className="border-l border-brand-700/40 pl-5 sm:pl-6">
              <p className="journal-kicker text-brand-700">Executive Committee / 2026</p>
              <p className="mt-4 max-w-md leading-relaxed text-ink-soft">Meet the people behind μLearn GCEK. Chapter leadership, creative voices, and interest group leads—bringing peer learning to life at GCE Kannur.</p>
            </div>
          </div>
          <nav aria-label="Team sections" className="grid border-y border-ink/25 md:grid-cols-3">
            {groups.map((group, index) => (
              <a key={group.id} href={`#${group.id}`} className="group flex items-center justify-between gap-4 border-b border-ink/20 py-5 last:border-b-0 hover:text-brand-700 md:border-r md:border-b-0 md:px-5 md:first:pl-0 md:last:border-r-0 md:last:pr-0 lg:px-7">
                <div>
                  <span className="journal-kicker text-ink-soft"><span className="text-brand-700">0{index + 1}</span> / {group.members.length} people</span>
                  <p className="mt-2 text-sm font-medium sm:text-base">{group.label}</p>
                </div>
                <ArrowDown className="size-4 shrink-0 text-brand-700 transition-transform group-hover:translate-y-1 motion-reduce:transform-none" aria-hidden="true" />
              </a>
            ))}
          </nav>
        </Container>
      </section>

      {groups.map((group, index) => {
        const isCore = group.id === "core";
        return (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-24">
            <Container className="pb-16 sm:pb-24">
              <div className={cn("grid gap-7 border-t border-ink/25 pt-6 sm:gap-9", !isCore && "lg:grid-cols-[12rem_1fr] lg:gap-10 xl:grid-cols-[15rem_1fr] xl:gap-12")}>
                <div className={cn(isCore && "grid gap-4 sm:grid-cols-2 sm:items-end")}>
                  <div>
                    <p className="journal-kicker text-brand-700">0{index + 1} / Execom 2026</p>
                    <h2 id={`${group.id}-title`} className="journal-title mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] sm:text-4xl">{group.label}</h2>
                  </div>
                  <p className={cn("max-w-sm text-sm leading-relaxed text-ink-soft", isCore ? "sm:justify-self-end" : "mt-4")}>
                    {group.description}
                  </p>
                  {!isCore && <p className="journal-kicker mt-6 hidden border-t border-ink/20 pt-4 text-ink-soft lg:block">{group.members.length} people / {group.id === "ig" ? "Interest Groups" : "Creative & Media"}</p>}
                </div>
                <div className={cn("grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-10", isCore ? "lg:grid-cols-4 lg:gap-x-8" : "sm:grid-cols-3")}>
                  {group.members.map((member, memberIndex) => (
                    <MemberCard
                      key={member.name}
                      member={member}
                      featured={isCore}
                      index={memberIndex + 1}
                      portraitSizes={isCore ? undefined : "(min-width: 1440px) 290px, (min-width: 1024px) 24vw, (min-width: 640px) 30vw, 46vw"}
                    />
                  ))}
                </div>
              </div>
            </Container>
          </section>
        );
      })}

      <Container className="pb-12 sm:pb-16">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-ink/25 pt-4">
          <p className="journal-kicker text-ink-soft">μLearn GCEK / Learn. Build. Share.</p>
          <Link href="/contact" className="journal-link inline-flex min-h-11 items-center gap-2 text-sm underline">Start a conversation <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
        </div>
      </Container>
      <JoinCTA />
    </>
  );
}
