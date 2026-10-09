import { Container } from "@/components/ui/Container";
import { aboutCopy, explainerSteps } from "@/content/about";

export function PeerFlow() {
  return (
    <section id="method" aria-labelledby="method-title" className="journal-section scroll-mt-24">
      <Container className="pb-16 sm:pb-24">
        <div className="journal-rule grid gap-6 border-t border-ink/30 pt-8 md:grid-cols-[1fr_1.5fr] md:gap-16">
          <p className="journal-kicker font-mono text-xs uppercase tracking-widest text-brand-700">02 / The method</p>
          <div>
            <h2 id="method-title" className="max-w-xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{aboutCopy.methodTitle}</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-ink/70">{aboutCopy.methodDescription}</p>
          </div>
        </div>
        <ol className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {explainerSteps.map((step, index) => (
            <li key={step.title} className="border-t border-ink/20 py-6">
              <span className="font-mono text-sm text-brand-700">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
