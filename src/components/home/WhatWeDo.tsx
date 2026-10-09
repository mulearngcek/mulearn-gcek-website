import { Container } from "@/components/ui/Container";
import { whatWeDo } from "@/content/home";
import { iconMap } from "@/components/home/icons";

export function WhatWeDo() {
  return (
    <section id="what-we-do" aria-labelledby="activities-title" className="scroll-mt-24 bg-ink text-paper">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="flex flex-wrap justify-between gap-2 border-b border-paper/25 pb-4">
          <p className="journal-kicker text-brand-300">02 / The workshop floor</p>
          <p className="journal-kicker text-paper/65">μLearn GCEK / In practice</p>
        </div>
        <div className="mt-9 grid gap-10 lg:mt-12 lg:grid-cols-[0.85fr_1.5fr] lg:gap-14 xl:gap-20">
          <div>
            <h2 id="activities-title" className="journal-title max-w-md text-4xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl">Less watching.<br />More making.</h2>
            <p className="mt-6 max-w-sm leading-relaxed text-paper/75">A question, a small group, a project worth trying. There’s more than one way to learn here.</p>
          </div>
          <div className="grid gap-x-8 sm:grid-cols-2 lg:gap-x-7 xl:gap-x-10">
            {whatWeDo.map((item, index) => {
              const Icon = iconMap[item.icon];
              return (
                <article key={item.title} className="border-t border-paper/25 pb-7 pt-5 sm:pb-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-paper/65" aria-hidden="true">/ 0{index + 1}</span>
                    <Icon className="size-5 text-brand-300" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-medium tracking-tight">{item.title}</h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-paper/75">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
        <p className="journal-kicker mt-4 border-t border-paper/25 pt-5 text-paper/65 sm:mt-6">Bring your curiosity. Share what you find.</p>
      </Container>
    </section>
  );
}
