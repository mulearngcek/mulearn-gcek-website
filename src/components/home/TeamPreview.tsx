import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MemberCard } from "@/components/team/MemberCard";
import { teamMembers } from "@/content/team";

export function TeamPreview() {
  return (
    <section aria-labelledby="team-preview-title">
      <Container className="py-16 sm:py-24">
        <p className="journal-kicker text-brand-700">03 / The people behind it</p>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <h2 id="team-preview-title" className="journal-title max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl">Different people.<br />A shared curiosity.</h2>
          <Link href="/team" className="journal-link inline-flex min-h-11 items-center gap-3 text-sm underline">Meet the full Execom <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <div className="mt-9 grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-7 lg:grid-cols-4 lg:gap-x-9">
          {teamMembers.slice(0, 4).map(member => <MemberCard key={member.name} member={member} />)}
        </div>
        <p className="journal-kicker mt-7 border-t border-ink/25 pt-4 text-ink-soft">Execom 2026 / Core · Creative & Media · Interest Groups</p>
      </Container>
    </section>
  );
}
