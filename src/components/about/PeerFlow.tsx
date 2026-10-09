import { ArrowDown, ArrowRight, CornerDownLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { aboutCopy, explainerSteps } from "@/content/about";

export function PeerFlow() {
  return (
    <section id="method" aria-labelledby="method-title" className="journal-section scroll-mt-28">
      <Container className="pb-16 sm:pb-24">
        <div className="bg-ink px-5 py-8 text-paper sm:px-8 sm:py-12 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-16">
            <div>
              <p className="journal-kicker text-brand-300">{aboutCopy.methodKicker}</p>
              <h2 id="method-title" className="journal-title mt-5 max-w-xl font-display text-3xl font-semibold leading-[1.1] tracking-[-0.04em] sm:text-4xl lg:text-5xl">{aboutCopy.methodTitle}</h2>
            </div>
            <p className="max-w-xl leading-relaxed text-paper/75">{aboutCopy.methodDescription}</p>
          </div>

          <ol className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {explainerSteps.map((step, index) => (
              <li key={step.title} className="border-t border-paper/25 py-6">
                <div aria-hidden="true" className="flex items-center justify-between gap-4">
                  <span className="font-mono text-3xl tracking-tight text-brand-300">{String(index + 1).padStart(2, "0")}</span>
                  {index === explainerSteps.length - 1 ? (
                    <CornerDownLeft className="size-5 text-brand-300" />
                  ) : (
                    <>
                      <ArrowDown className={`size-5 text-paper/50 ${index % 2 === 1 ? "lg:hidden" : "sm:hidden"}`} />
                      <ArrowRight className={`hidden size-5 text-paper/50 ${index % 2 === 1 ? "lg:block" : "sm:block"}`} />
                    </>
                  )}
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-[1.8] text-paper/75">{step.description}</p>
              </li>
            ))}
          </ol>
          <p className="journal-kicker mt-3 flex items-center gap-3 border-t border-paper/25 pt-5 text-brand-300">
            <CornerDownLeft aria-hidden="true" className="size-4 shrink-0" />
            {aboutCopy.methodNote}
          </p>
        </div>
      </Container>
    </section>
  );
}
