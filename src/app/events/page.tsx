import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { events } from "@/content/events";
import { Calendar } from "@/components/events/Calendar";
import { Container } from "@/components/ui/Container";
import { CalendarSketch } from "@/components/brand/Sketches";

export const metadata = {
  title: "Events",
  description:
    "Find upcoming workshops and peer learning sessions at μLearn GCE Kannur.",
};
export default function EventsPage() {
  return (
    <Container className="section-space">
      <div className="mb-10 grid gap-7 sm:grid-cols-[2fr_1fr] sm:items-center">
        <div>
          <h1 className="page-title">
            Campus <span className="text-brand-700">events.</span>
          </h1>
          {!events.length && (
            <>
              <p className="intro">
                No upcoming dates just yet. In the meantime, pick a subject to
                explore with friends or start a Learning Circle.
              </p>
              <Link href="/initiatives#circles" className="text-link mt-6">
                Explore Learning Circles <ArrowRight aria-hidden />
              </Link>
            </>
          )}
        </div>
        <div className="w-3/4 max-w-80 justify-self-center">
          <CalendarSketch />
        </div>
      </div>
      {!!events.length && <Calendar items={events} initialTime={Date.now()} />}
    </Container>
  );
}
