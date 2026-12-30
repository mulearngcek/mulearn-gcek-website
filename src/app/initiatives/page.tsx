import { Container } from "@/components/ui/Container";
import { Blocks } from "@/components/brand/Sketches";
import { JoinCTA } from "@/components/home/JoinCTA";
import { initiatives } from "@/content/initiatives";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Initiatives",
  description:
    "Explore μBuild, Interest Groups, Learning Circles and workshops with μLearn GCE Kannur.",
};
export default function InitiativesPage() {
  return (
    <>
      <Container className="section-space">
        <h1 className="page-title">
          Our <span className="text-brand-700">initiatives.</span>
        </h1>
        <nav aria-label="Initiatives" className="mt-6 flex flex-wrap gap-x-6">
          {initiatives.map((item) => (
            <a key={item.id} href={"#" + item.id} className="text-link">
              {item.name}
              <ArrowDown aria-hidden />
            </a>
          ))}
        </nav>
        <div className="mt-8">
          {initiatives.map((item) => (
            <section
              key={item.id}
              id={item.id}
              className={
                item.id === "mbuild"
                  ? "grid gap-7 bg-lilac p-6 sm:p-12 md:grid-cols-[1fr_2fr] items-center"
                  : "mt-12 grid gap-5 md:grid-cols-[1fr_1.4fr] lg:mt-20"
              }
            >
              {item.id === "mbuild" ? (
                <div className="mx-auto w-2/3 md:w-full">
                  <Blocks />
                </div>
              ) : (
                <h2 className="section-title">{item.name}</h2>
              )}
              <div className="max-w-xl">
                {item.id === "mbuild" && (
                  <h2 className="section-title mb-4">{item.name}</h2>
                )}
                <p className="sm:text-lg">{item.description}</p>
                <p className="mt-4 border-l-2 border-brand-700 pl-4 text-ink-soft">
                  {item.example}
                </p>
                {item.href && (
                  <Link
                    href={item.href}
                    className="text-link mt-4 text-brand-700"
                  >
                    {item.label}
                    <ArrowUpRight aria-hidden />
                  </Link>
                )}
              </div>
            </section>
          ))}
        </div>
      </Container>
      <JoinCTA />
    </>
  );
}
