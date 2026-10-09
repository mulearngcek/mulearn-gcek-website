import { Container } from "@/components/ui/Container";
import { aboutCopy, ecosystemTerms } from "@/content/about";

export function EcosystemBand() {
  return (
    <section id="vocabulary" aria-labelledby="vocabulary-title" className="journal-section scroll-mt-28">
      <Container className="pb-16 sm:pb-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="border-t border-ink/25 pt-6">
            <p className="journal-kicker text-brand-700">{aboutCopy.glossaryKicker}</p>
            <h2 id="vocabulary-title" className="journal-title mt-5 max-w-md font-display text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">{aboutCopy.glossaryTitle}</h2>
            <p className="mt-5 max-w-sm leading-relaxed text-ink-soft">{aboutCopy.glossaryDescription}</p>
          </div>
          <div className="border border-ink/25 bg-paper-warm px-5 sm:px-8">
            <div className="flex items-center justify-between gap-4 border-b border-ink/25 py-4">
              <p className="journal-kicker text-ink-soft">{aboutCopy.glossaryNote}</p>
              <span aria-hidden="true" className="font-display text-lg text-brand-700">μ</span>
            </div>
            {ecosystemTerms.map((item, index) => (
              <details key={item.term} open={index === 0} className="group border-b border-ink/20 last:border-b-0 open:pb-6">
                <summary className="flex min-h-18 cursor-pointer list-none items-center gap-3 py-5 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700 motion-safe:transition-colors sm:gap-5 [&::-webkit-details-marker]:hidden">
                  <span aria-hidden="true" className="font-mono text-[11px] text-brand-700">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="min-w-0 flex-1 text-lg font-semibold tracking-tight sm:text-xl">{item.term}</h3>
                  <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center border border-ink/25 font-mono text-lg text-brand-700 group-open:border-brand-700 group-open:bg-brand-700 group-open:text-paper">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:block">−</span>
                  </span>
                </summary>
                <p className="max-w-xl border-l border-brand-700/40 pl-4 text-sm leading-[1.8] text-ink-soft sm:ml-9 sm:pl-5">{item.definition}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
