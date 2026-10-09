import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { contactCopy } from "@/content/contact";
import { links } from "@/content/site";
import { externalAnchorProps, isJoinConfigured } from "@/lib/links";

export function JoinPanel() {
  const configured = isJoinConfigured();
  const href = configured ? links.joinUrl : links.mulearn;
  return (
    <section aria-labelledby="join-title" className="journal-section">
      <Container className="pb-16 sm:pb-24">
        <div className="journal-rule grid gap-8 border-t border-ink/30 pt-8 md:grid-cols-[1fr_1.5fr] md:gap-16">
          <p className="journal-kicker font-mono text-xs uppercase tracking-widest text-brand-700">02 / Join the community</p>
          <div>
            <h2 id="join-title" className="max-w-xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{contactCopy.joinTitle}</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-ink/70">{contactCopy.joinDescription}</p>
            <Button href={href} {...externalAnchorProps(href)} variant="ghost" className="journal-link mt-6 h-auto justify-start px-0 py-3 text-brand-700 decoration-brand-700 hover:text-brand-800">
              {configured ? "Join μLearn GCEK" : "Explore mulearn.org"}<ArrowUpRight className="size-4" aria-hidden="true" />
            </Button>
            {!configured && <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink/70">{contactCopy.inviteUnavailable}</p>}
          </div>
        </div>
      </Container>
    </section>
  );
}
