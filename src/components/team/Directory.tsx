import Link from "next/link";
import type { Committee } from "@/content/execom/types";
import { committees, currentYear } from "@/content/execom";
import { Container } from "@/components/ui/Container";
import { MemberCard } from "./MemberCard";
import { ArrowDown } from "lucide-react";

export function Directory({ team }: { team: Committee }) {
  const groups = [...team.groups].sort((a, b) => a.order - b.order);
  return (
    <>
      <section className="bg-lilac">
        <Container className="py-10 sm:py-16">
          <p className="eyebrow mb-4">Executive Committee</p>
          <h1 className="page-title">
            Execom <span className="text-brand-700">{team.year}</span>
          </h1>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
            <nav aria-label="Execom years" className="flex flex-wrap">
              {[...committees]
                .sort((a, b) => b.year - a.year)
                .map(({ year }) => (
                  <Link
                    key={year}
                    href={"/team/" + year}
                    className="year"
                    aria-current={year === team.year ? "page" : undefined}
                  >
                    {year}
                    {year === currentYear ? " · Current" : ""}
                  </Link>
                ))}
            </nav>
            <nav aria-label="Team sections" className="flex flex-wrap gap-x-5">
              {groups.map((group) => (
                <a
                  key={group.id}
                  className="text-link text-sm"
                  href={"#" + group.id}
                >
                  {group.label}
                  <ArrowDown aria-hidden />
                </a>
              ))}
            </nav>
          </div>
        </Container>
      </section>
      <Container className="section-space space-y-14 md:space-y-20">
        {groups.map((group) => (
          <section
            id={group.id}
            key={group.id}
            className="grid gap-6 lg:grid-cols-[1fr_3fr] lg:gap-12"
          >
            <div>
              <h2 className="text-3xl sm:text-4xl">{group.label}</h2>
              <p className="mt-3 text-sm text-ink-soft">{group.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 md:grid-cols-4 lg:gap-x-7">
              {team.members
                .filter((m) => m.group === group.id)
                .map((member) => (
                  <MemberCard key={member.id} member={member} />
                ))}
            </div>
          </section>
        ))}
      </Container>
    </>
  );
}
