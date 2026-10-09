import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MemberCard } from "@/components/team/MemberCard";
import { teamMembers } from "@/content/team";

export function TeamPreview() {
  const members = teamMembers.filter((member) => member.group === "core");

  return (
    <section aria-labelledby="team-preview-title">
      <Container className="py-16 sm:py-24">
        <div className="flex flex-wrap justify-between gap-2 border-t border-ink/25 pt-5">
          <p className="journal-kicker text-brand-700">03 / The people behind it</p>
          <p className="journal-kicker text-ink-soft">Execom 2026 / Core Team</p>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-[1.5fr_1fr] md:items-end md:gap-12">
          <h2 id="team-preview-title" className="journal-title max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl">Different people.<br />A shared curiosity.</h2>
          <div className="md:justify-self-end">
            <p className="max-w-xs text-sm leading-relaxed text-ink-soft">Meet the people behind μLearn GCEK.</p>
            <Link href="/team" className="journal-link mt-3 inline-flex min-h-11 items-center gap-3 text-sm underline">Meet the full Execom <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-12 sm:gap-x-7 lg:grid-cols-4 lg:gap-x-8">
          {members.map((member, index) => <MemberCard key={member.name} member={member} index={index + 1} />)}
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-ink/25 pt-4">
          <p className="journal-kicker text-ink-soft">Core · Creative & Media · Interest Groups</p>
          <p className="journal-kicker text-ink-soft">A community has many hands.</p>
        </div>
      </Container>
    </section>
  );
}
