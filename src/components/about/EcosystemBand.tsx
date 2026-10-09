import { Container } from "@/components/ui/Container";
import { aboutCopy, ecosystemTerms } from "@/content/about";

export function EcosystemBand() {
  return (
    <section id="vocabulary" aria-labelledby="vocabulary-title" className="journal-section scroll-mt-24">
      <Container className="pb-16 sm:pb-24">
        <div className="journal-rule grid gap-8 border-t border-ink/30 pt-8 md:grid-cols-[1fr_1.5fr] md:gap-16">
          <div>
            <p className="journal-kicker font-mono text-xs uppercase tracking-widest text-brand-700">03 / Field guide</p>
            <h2 id="vocabulary-title" className="mt-6 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{aboutCopy.glossaryTitle}</h2>
            <p className="mt-5 max-w-sm leading-relaxed text-ink/70">{aboutCopy.glossaryDescription}</p>
          </div>
          <div className="border-t border-ink/20">
            {ecosystemTerms.map((item, index) => (
              <details key={item.term} className="group border-b border-ink/20 open:pb-6">
                <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700 [&::-webkit-details-marker]:hidden">
                  <span aria-hidden="true" className="font-mono text-xs text-brand-700">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="flex-1 text-lg font-semibold tracking-tight">{item.term}</h3>
                  <span aria-hidden="true" className="font-mono text-xl text-brand-700 group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden font-mono text-xl text-brand-700 group-open:block">−</span>
                </summary>
                <p className="max-w-xl pl-8 text-sm leading-relaxed text-ink/70">{item.definition}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
