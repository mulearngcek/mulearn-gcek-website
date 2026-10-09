import { Container } from "@/components/ui/Container";
import { whatWeDo } from "@/content/home";
import { iconMap } from "@/components/home/icons";

export function WhatWeDo() {
  return (
    <section id="what-we-do" aria-labelledby="activities-title" className="scroll-mt-24 bg-ink text-paper">
      <Container className="py-16 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <p className="journal-kicker text-brand-300">02 / The workshop floor</p>
            <h2 id="activities-title" className="journal-title mt-6 max-w-md text-4xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl">Less watching.<br />More making.</h2>
            <p className="mt-6 max-w-sm leading-relaxed text-paper/75">A question, a small group, a project worth trying. There’s more than one way to learn here.</p>
            <p className="journal-kicker mt-10 border-t border-paper/25 pt-4 text-paper/65">Bring your curiosity. Share what you find.</p>
          </div>
          <div>
            {whatWeDo.map((item, index) => { const Icon = iconMap[item.icon]; return (
              <article key={item.title} className="grid grid-cols-[1.5rem_1fr_1.5rem] gap-4 border-t border-paper/25 py-5 sm:gap-6">
                <span className="journal-kicker pt-1 text-paper/60" aria-hidden="true">0{index + 1}</span>
                <div><h3 className="text-xl font-medium tracking-tight">{item.title}</h3><p className="mt-2 max-w-lg text-sm leading-relaxed text-paper/70">{item.description}</p></div>
                <Icon className="mt-1 size-5 text-brand-300" strokeWidth={1.5} aria-hidden="true" />
              </article>
            ); })}
          </div>
        </div>
      </Container>
    </section>
  );
}
