import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { initiatives } from "@/content/initiatives";
import { Blocks } from "../brand/Sketches";

export function WhatWeDo() {
  return (
    <Container className="section-space">
      <section
        id="explore"
        aria-labelledby="activities"
        className="grid gap-3 md:grid-cols-2 md:gap-8 lg:gap-16"
      >
        <div>
          <h2 id="activities" className="section-title">
            What we do
          </h2>
          <Link
            className="group mt-7 flex items-center justify-between gap-3 bg-lilac p-5 lg:p-8"
            href="/initiatives#mbuild"
          >
            <div>
              <h3 className="text-4xl sm:text-5xl">μBuild</h3>
              <p className="mt-3 max-w-55 text-sm sm:text-base">
                Take a project from your first sketch to a working version.
              </p>
              <span className="text-link mt-3">
                Explore μBuild <ArrowUpRight aria-hidden />
              </span>
            </div>
            <div className="w-[40%] shrink-0 motion-safe:transition-transform group-hover:-rotate-3 motion-reduce:transform-none">
              <Blocks />
            </div>
          </Link>
        </div>
        <div className="self-end">
          {initiatives
            .filter((item) => item.id !== "mbuild")
            .map((item) => (
              <Link
                key={item.id}
                href={"/initiatives#" + item.id}
                className="group flex items-center justify-between gap-2 border-b border-ink/25 py-5 hover:text-brand-700"
              >
                <div>
                  <span className="text-sm text-ink-soft">{item.action}</span>
                  <h3 className="mt-1 text-[clamp(1.65rem,2.5vw,2.3rem)]">
                    {item.name}
                  </h3>
                </div>
                <ArrowUpRight
                  className="size-7 motion-safe:transition-transform motion-safe:group-hover:rotate-45"
                  aria-hidden
                />
              </Link>
            ))}
        </div>
      </section>
    </Container>
  );
}
