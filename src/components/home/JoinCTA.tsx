import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { links } from "@/content/site";

export function JoinCTA() {
  return (
    <section aria-labelledby="join-title" className="border-y border-ink/25 bg-brand-100">
      <Container className="grid gap-8 py-16 sm:py-20 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-20">
        <div><p className="journal-kicker text-brand-800">An open invitation</p><h2 id="join-title" className="journal-title mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-6xl">You don’t have to<br />figure it out alone.</h2></div>
        <div><p className="max-w-md leading-relaxed text-ink-soft">Bring a question. Find a learning circle. Start something with someone. There’s room for you in μLearn GCEK.</p><Button href={links.joinUrl || "/contact"} className="mt-7" {...(links.joinUrl ? { target: "_blank", rel: "noreferrer" } : {})}>{links.joinUrl ? "Join the chapter" : "Explore how to get involved"}<ArrowUpRight className="size-4" aria-hidden="true" /></Button></div>
      </Container>
    </section>
  );
}
