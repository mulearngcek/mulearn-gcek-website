import { Container } from "@/components/ui/Container";
import { valueProps } from "@/content/home";

export function ValueProps() {
  return (
    <section aria-labelledby="approach-title">
      <Container className="pb-16 sm:pb-24">
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="approach-title" className="journal-kicker text-brand-700">01 / How we learn</h2>
          <p className="text-sm text-ink-soft">Learn. Build. Share.</p>
        </div>
        <div className="grid gap-7 md:grid-cols-3 md:gap-0">
          {valueProps.map((prop, index) => (
            <article key={prop.title} className="border-t border-ink/25 pt-5 md:px-6 md:first:pl-0 md:last:pr-0 lg:px-9">
              <span className="font-mono text-xs text-ink-soft" aria-hidden="true">/ 0{index + 1}</span>
              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.035em]">{prop.title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-7 text-ink-soft">{prop.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
