import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { links } from "@/content/site";

export function JoinCTA() {
  return (
    <section aria-labelledby="join-title" className="border-y border-ink/25 bg-brand-100">
      <Container className="py-14 sm:py-20">
        <div className="flex flex-wrap justify-between gap-2 border-b border-brand-800/25 pb-4">
          <p className="journal-kicker text-brand-800">An open invitation</p>
          <p className="journal-kicker text-brand-800">μLearn GCEK / Your starting point</p>
        </div>
        <div className="mt-8 grid gap-7 sm:mt-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16 xl:gap-20">
          <h2 id="join-title" className="journal-title max-w-2xl text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[1.08] tracking-[-0.045em]">You don’t have to<br className="hidden sm:block" /> figure it out alone.</h2>
          <div>
            <p className="max-w-md leading-relaxed text-ink-soft">Bring a question. Find a learning circle. Start something with someone. There’s room for you in μLearn GCEK.</p>
            <Button href={links.joinUrl || "/contact"} className="mt-6 h-auto min-h-12 max-w-full py-3 text-left" {...(links.joinUrl ? { target: "_blank", rel: "noreferrer" } : {})}>
              {links.joinUrl ? "Join the chapter" : "Explore how to get involved"}
              <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
