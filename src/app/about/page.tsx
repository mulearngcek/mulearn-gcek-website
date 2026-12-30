import { Container } from "@/components/ui/Container";
import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { Orbit } from "@/components/brand/Sketches";
import { questions } from "@/content/about";
import { JoinCTA } from "@/components/home/JoinCTA";

export const metadata = {
  title: "About",
  description:
    "How students at GCE Kannur learn together through μLearn, from a first question to a shared project.",
};
export default function AboutPage() {
  return (
    <>
      <Container className="section-space grid items-center gap-8 md:grid-cols-[1.7fr_1fr]">
        <div>
          <p className="eyebrow mb-5 text-brand-700">About μLearn GCE Kannur</p>
          <h1 className="page-title">
            You can be a <span className="text-brand-700">beginner</span> here.
          </h1>
          <p className="intro">
            μLearn is a community where people teach each other. At Government
            College of Engineering, Kannur, we bring that idea to campus through
            small learning groups, workshops and student projects.
          </p>
        </div>
        <div className="mx-auto w-52 text-brand-700 md:w-4/5">
          <Orbit />
        </div>
      </Container>
      <section id="method" className="bg-lilac">
        <Container className="section-space grid gap-7 md:grid-cols-2">
          <h2 className="section-title max-w-[12ch]">
            What does that look like?
          </h2>
          <div className="space-y-4 max-w-xl">
            <p>
              Say you want to measure the temperature in your classroom. A
              friend knows how to wire a sensor. You’re curious about plotting
              the readings. Someone else can design a case.
            </p>
            <p>
              Build a rough version together. When the readings look wrong,
              compare notes. Once it works, share the diagram, the code and the
              mistake that took you an hour to spot.
            </p>
            <Link className="text-link" href="/initiatives">
              Explore our initiatives <ArrowRight aria-hidden />
            </Link>
          </div>
        </Container>
      </section>
      <Container className="section-space grid gap-6 md:grid-cols-[1fr_1.5fr]">
        <h2 className="section-title">First questions</h2>
        <div>
          {questions.map((item) => (
            <details key={item.title} className="group border-b border-ink/20">
              <summary className="flex items-center justify-between gap-5 py-5 text-lg font-bold hover:text-brand-700">
                {item.title}
                <Plus
                  aria-hidden
                  className="shrink-0 motion-safe:transition-transform group-open:rotate-45"
                />
              </summary>
              <p className="max-w-xl pb-6 text-ink-soft">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
      <JoinCTA />
    </>
  );
}
