import { Container } from "@/components/ui/Container";
import { storySections } from "@/content/about";

export function StorySections() {
  return (
    <section id="story" aria-label="Our story" className="journal-section scroll-mt-24">
      <Container className="pb-16 sm:pb-24">
        {storySections.map((section, index) => (
          <article key={section.heading} className="journal-rule grid gap-5 border-t border-ink/20 py-8 md:grid-cols-[1fr_1.5fr] md:gap-16 sm:py-10">
            <div>
              <p className="journal-kicker mb-4 font-mono text-xs text-brand-700">{String(index + 1).padStart(2, "0")} / Our story</p>
              <h2 className="max-w-sm font-display text-2xl font-semibold tracking-tight sm:text-3xl">{section.heading}</h2>
            </div>
            <div className="max-w-2xl space-y-4">
              {section.paragraphs.map((paragraph) => <p key={paragraph} className="text-base leading-relaxed text-ink/70">{paragraph}</p>)}
            </div>
          </article>
        ))}
      </Container>
    </section>
  );
}
