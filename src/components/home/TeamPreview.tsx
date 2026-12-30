import { currentTeam } from "@/content/execom";
import { MemberPortrait } from "@/components/team/MemberPortrait";
import { Container } from "@/components/ui/Container";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function TeamPreview() {
  const { year, featured, members } = currentTeam;
  const preview = members.filter((m) => featured?.includes(m.id)).slice(0, 4);
  return (
    <section className="bg-white">
      <Container className="flex flex-wrap items-center justify-between gap-6 py-10 md:py-14">
        <div>
          <p className="eyebrow text-brand-700 mb-2">Execom {year}</p>
          <h2 className="text-3xl sm:text-4xl">Meet the people behind it.</h2>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-7">
          <div className="flex -space-x-3">
            {preview.map((member) => (
              <div
                key={member.id}
                className="rounded-full border-[3px] border-white"
              >
                <MemberPortrait small member={member} />
              </div>
            ))}
          </div>
          <Link href="/team" className="text-link">
            Meet the team <ArrowRight aria-hidden />
          </Link>
        </div>
      </Container>
    </section>
  );
}
