import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Plane } from "@/components/brand/Sketches";

export const metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <Container className="section-space grid gap-6 items-center sm:grid-cols-[2fr_1fr]">
      <div>
        <p className="eyebrow text-brand-700">404 / Page not found</p>
        <h1 className="page-title my-7">Lost on campus?</h1>
        <p className="mb-6">
          This page may have moved. Let’s get you back to the chapter.
        </p>
        <Button href="/">Back home</Button>
      </div>
      <div className="ml-auto w-3/4 max-w-80 rotate-12">
        <Plane />
      </div>
    </Container>
  );
}
