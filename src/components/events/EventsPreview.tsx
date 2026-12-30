import { events } from "@/content/events";
import { Calendar } from "./Calendar";
import { Container } from "@/components/ui/Container";
import Link from "next/link";

export function EventsPreview() {
  if (!events.length) return null;
  return (
    <Container className="pb-14">
      <Calendar items={events} initialTime={Date.now()} compact />
      <Link className="text-link" href="/events">
        All events →
      </Link>
    </Container>
  );
}
