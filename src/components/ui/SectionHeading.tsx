import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  kicker?: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({
  kicker,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {kicker && (
        <p className="journal-kicker mb-5 text-brand-700">
          {kicker}
        </p>
      )}
      <h2 className="journal-title font-display text-3xl font-semibold leading-[1.05] tracking-[-0.045em] text-ink sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
          {description}
        </p>
      )}
    </div>
  );
}
