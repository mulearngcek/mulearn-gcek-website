import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { aboutCopy, whyJoin } from "@/content/about";
import { getJoinHref, externalAnchorProps } from "@/lib/links";

export function WhyJoin() {
  const href = getJoinHref();
  return (
    <section aria-labelledby="why-title" className="journal-section">
      <Container className="pb-16 sm:pb-24">
        <div className="journal-rule grid gap-8 border-t border-ink/30 pt-8 md:grid-cols-[1fr_1.5fr] md:gap-16">
          <div>
            <p className="journal-kicker font-mono text-xs uppercase tracking-widest text-brand-700">04 / Your next step</p>
            <h2 id="why-title" className="mt-6 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{aboutCopy.whyTitle}</h2>
            <p className="mt-5 max-w-sm leading-relaxed text-ink/70">{aboutCopy.whyDescription}</p>
            <Button href={href} {...externalAnchorProps(href)} variant="ghost" className="journal-link mt-6 h-auto justify-start px-0 py-3 text-brand-700 decoration-brand-700 hover:text-brand-800">Get involved <ArrowRight aria-hidden="true" className="size-4" /></Button>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {whyJoin.map((item) => (
              <li key={item.title} className="border-t border-ink/20 py-6">
                <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
