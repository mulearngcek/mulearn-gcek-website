import { Container } from "@/components/ui/Container";
import { valueProps } from "@/content/home";

export function ValueProps() {
  return (
    <section aria-label="Our approach to learning">
      <Container className="pb-16 sm:pb-24">
        <div className="grid gap-8 md:grid-cols-3 md:gap-12">
          {valueProps.map((prop, index) => (
            <article key={prop.title} className="grid grid-cols-[2rem_1fr] gap-3">
              <span className="journal-kicker pt-1 text-brand-700" aria-hidden="true">0{index + 1}</span>
              <div><h2 className="text-xl font-semibold tracking-tight">{prop.title}</h2><p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">{prop.description}</p></div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
