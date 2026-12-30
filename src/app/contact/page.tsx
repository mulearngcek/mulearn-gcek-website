import { joinSteps } from "@/content/contact";
import { Plane } from "@/components/brand/Sketches";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { links, chapterLinks } from "@/content/site";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Join us",
  description:
    "Start learning with μLearn and discover how to take part at GCE Kannur.",
};
export default function ContactPage() {
  return (
    <>
      <section id="join" className="bg-yellow">
        <Container className="section-space grid items-center gap-6 sm:grid-cols-[2fr_1fr]">
          <div>
            <p className="eyebrow mb-4">μLearn GCE Kannur</p>
            <h1 className="page-title">Come say hello.</h1>
            <p className="mt-5 max-w-lg">
              Any branch, any year. Bring a question, a half-built project or a
              subject you’ve always wanted to try.
            </p>
            <Button className="mt-6" href={links.joinUrl || links.mulearn}>
              {links.joinUrl
                ? "Join the chapter"
                : "Explore the μLearn platform"}
              <ArrowUpRight aria-hidden />
            </Button>
          </div>
          <div className="w-44 ml-auto sm:w-full">
            <Plane />
          </div>
        </Container>
      </section>
      <Container className="section-space grid gap-8 md:grid-cols-[1fr_1.5fr]">
        <h2 className="section-title">Getting started</h2>
        <ol className="space-y-7 max-w-xl">
          {joinSteps.map(({ title, body, url }, index) => (
            <li key={title} className="flex gap-5">
              <span className="font-display text-3xl font-bold text-brand-700">
                {index + 1}.
              </span>
              <div>
                <a href={url} className="text-link text-xl">
                  {title}
                  <ArrowUpRight aria-hidden />
                </a>
                <p className="mt-1 text-ink-soft">{body}</p>
              </div>
            </li>
          ))}
        </ol>
        {chapterLinks.length > 0 && (
          <section id="reach" className="md:col-span-2 mt-5">
            <h2 className="text-3xl">Contact the chapter</h2>
            <div className="mt-3 flex flex-wrap gap-x-6">
              {chapterLinks.map((item) => (
                <a
                  href={item.href}
                  className="text-link break-all"
                  key={item.label}
                >
                  {item.label}
                  <ArrowUpRight aria-hidden />
                </a>
              ))}
            </div>
          </section>
        )}
      </Container>
    </>
  );
}
