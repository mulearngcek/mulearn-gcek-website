import { introduction } from "@/content/home";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { EventsPreview } from "@/components/events/EventsPreview";
import { TeamPreview } from "@/components/home/TeamPreview";
import { JoinCTA } from "@/components/home/JoinCTA";
import { Container } from "@/components/ui/Container";
import { Orbit } from "@/components/brand/Sketches";
import { Albums } from "@/components/gallery/Albums";
import { albums } from "@/content/gallery";

export default function HomePage() {
  const memories = albums
    .filter((a) => a.category !== "Announcement")
    .slice(0, 2);
  return (
    <>
      <Hero />
      <section className="bg-brand-700 text-white">
        <Container className="grid items-center gap-6 py-10 sm:grid-cols-[1fr_2.6fr] sm:gap-12 sm:py-14">
          <div className="w-32 sm:w-full max-w-72 sm:mx-auto">
            <Orbit />
          </div>
          <div>
            <h2 className="max-w-[26ch] text-[clamp(2rem,3.6vw,3.55rem)]">
              {introduction.title}
            </h2>
            <p className="mt-4 max-w-xl">{introduction.body}</p>
            <Link href="/about" className="text-link mt-3 text-yellow">
              About the chapter <ArrowRight aria-hidden />
            </Link>
          </div>
        </Container>
      </section>
      <WhatWeDo />
      <EventsPreview />
      {memories.length > 0 && (
        <Container className="pb-12">
          <h2 className="section-title mb-6">Campus memories</h2>
          <Albums items={memories} />
        </Container>
      )}
      <TeamPreview />
      <JoinCTA />
    </>
  );
}
