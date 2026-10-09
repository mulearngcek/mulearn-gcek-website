import { Container } from "@/components/ui/Container";
import { aboutCopy, storySections } from "@/content/about";

export function StorySections() {
  return (
    <section id="story" aria-labelledby="story-title" className="journal-section scroll-mt-28">
      <Container className="pb-16 sm:pb-24">
        <div className="border-t border-ink/25 pt-6 sm:pt-8">
          <p className="journal-kicker text-brand-700">{aboutCopy.storyKicker}</p>
          <h2 id="story-title" className="journal-title mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">{aboutCopy.storyTitle}</h2>
        </div>
        <div className="mt-9 grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-20">
          {storySections.map((section, index) => (
            <article key={section.heading} className={index === storySections.length - 1 ? "grid gap-5 border-y border-brand-700/25 bg-brand-700/5 px-5 py-7 sm:px-8 md:col-span-2 md:grid-cols-[1fr_2fr] md:gap-12 lg:gap-20" : "border-t border-ink/20 pt-6"}>
              <div>
                <p className="journal-kicker mb-3 text-ink-soft">{index === storySections.length - 1 ? aboutCopy.storyNote : `${String(index + 1).padStart(2, "0")} / μLearn`}</p>
                <h3 className="font-display text-2xl font-semibold tracking-tight">{section.heading}</h3>
              </div>
              <div className={index === storySections.length - 1 ? "max-w-3xl space-y-4" : "mt-5 max-w-xl space-y-4"}>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-[1.8] text-ink-soft">{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
