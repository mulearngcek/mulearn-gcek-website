import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Plane } from "@/components/brand/Sketches";
import { getJoinHref } from "@/lib/links";

export function JoinCTA() {
  return (
    <section className="bg-yellow">
      <Container className="relative flex items-center justify-between gap-4 py-12 md:py-16">
        <div>
          <h2 className="section-title max-w-[14ch]">
            What do you want to learn?
          </h2>
          <Button href={getJoinHref()} className="mt-6">
            Join us <ArrowUpRight aria-hidden />
          </Button>
        </div>
        <div className="w-[30%] max-w-80 max-sm:absolute max-sm:bottom-11 max-sm:right-6">
          <Plane />
        </div>
      </Container>
    </section>
  );
}
