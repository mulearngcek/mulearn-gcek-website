import { ArrowDownRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { aboutCopy, aboutNavigation } from "@/content/about";
import { siteConfig } from "@/content/site";

export function AboutHero() {
  return (
    <section aria-labelledby="about-title">
      <Container className="pb-14 pt-6 sm:pb-20 sm:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-ink/25 pb-4">
          <p className="journal-kicker text-brand-700">{aboutCopy.kicker}</p>
          <p className="journal-kicker text-ink-soft">{siteConfig.name}</p>
        </div>

        <h1 id="about-title" className="mt-10 max-w-5xl font-display text-[clamp(2.75rem,6.8vw,6.25rem)] font-semibold leading-[0.98] tracking-[-0.065em] sm:mt-14">
          {aboutCopy.title.lead}{" "}
          <span className="block text-brand-700">{aboutCopy.title.emphasis}</span>
        </h1>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="flex flex-col justify-between gap-8">
            <p className="max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">{aboutCopy.introduction}</p>
            <nav aria-label="On this page" className="border-t border-ink/25">
              <ol className="grid sm:grid-cols-2">
                {aboutNavigation.map((item, index) => (
                  <li key={item.href} className="border-b border-ink/20 sm:odd:pr-6 sm:even:pl-6">
                    <a href={item.href} className="group flex min-h-14 items-center gap-4 py-3 text-sm hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-brand-700 motion-safe:transition-colors">
                      <span aria-hidden="true" className="font-mono text-[11px] text-brand-700">{String(index + 1).padStart(2, "0")}</span>
                      <span className="flex-1">{item.label}</span>
                      <ArrowDownRight aria-hidden="true" className="size-4 text-ink-soft group-hover:text-brand-700" />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <figure className="border border-ink/25 bg-paper-warm px-5 pb-5 pt-3 sm:px-8">
            <svg viewBox="0 0 440 230" aria-hidden="true" focusable="false" className="mx-auto w-full max-w-md text-brand-700">
              <path d="M220 67 115 162h210L220 67Z" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" />
              <g fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="220" cy="87" r="65" />
                <circle cx="164" cy="147" r="65" />
                <circle cx="276" cy="147" r="65" />
              </g>
              <g fill="currentColor">
                <circle cx="220" cy="22" r="4" />
                <circle cx="108" cy="180" r="4" />
                <circle cx="332" cy="180" r="4" />
              </g>
              <text x="220" y="148" fill="currentColor" textAnchor="middle" className="font-display text-[42px]">μ</text>
              <g fill="currentColor" textAnchor="middle" className="font-mono text-[11px] uppercase tracking-widest">
                <text x="220" y="62">{aboutCopy.illustrationLabels[0]}</text>
                <text x="145" y="169">{aboutCopy.illustrationLabels[1]}</text>
                <text x="295" y="169">{aboutCopy.illustrationLabels[2]}</text>
              </g>
            </svg>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/20 pt-4">
              <span className="text-sm font-medium">{aboutCopy.illustrationCaption}</span>
              <span className="journal-kicker text-ink-soft">{aboutCopy.closingNote}</span>
            </figcaption>
          </figure>
        </div>
        <p className="mt-7 max-w-xl font-mono text-[11px] leading-relaxed text-ink-soft">{siteConfig.college}</p>
      </Container>
    </section>
  );
}
