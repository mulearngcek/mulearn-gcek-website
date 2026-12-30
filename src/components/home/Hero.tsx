import { hero } from "@/content/home";
import Image from "next/image";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/content/site";
import { getJoinHref } from "@/lib/links";

export function Hero() {
  return (
    <section aria-labelledby="home-title">
      <Container className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow flex items-center gap-3">
            <span className="sun" aria-hidden="true">
              ✳
            </span>
            {siteConfig.name}
          </p>
          <h1 id="home-title" className="headline">
            {hero.title[0]}
            <br />
            <span className="relative">
              {hero.title[1]}
              <svg
                className="signal"
                aria-hidden="true"
                viewBox="0 0 48 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              >
                <path d="M7 30 3 13m18 16 5-24m4 31 13-15" />
              </svg>
            </span>
            <br />
            <span className="relative text-brand-700">
              {hero.title[2]}
              <svg
                aria-hidden="true"
                viewBox="0 0 440 28"
                className="underline-sketch"
              >
                <path d="M5 22C103 8 305 -2 433 14 300 7 145 15 81 25" />
              </svg>
            </span>
          </h1>
          <p className="mt-10 sm:mt-12 max-w-[27em] text-base text-ink-soft sm:text-lg">
            {hero.introduction}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button href={getJoinHref()}>
              Join us <ArrowUpRight />
            </Button>
            <a className="text-link" href="#explore">
              What we do <ArrowDown />
            </a>
          </div>
        </div>
        <div className="relative">
          <Image
            src={hero.image}
            width={700}
            height={554}
            priority
            className="w-full"
            alt={hero.alt}
          />
        </div>
      </Container>
    </section>
  );
}
