import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  inverted = false,
  className,
  onClick,
}: {
  inverted?: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <Link
      href="/"
      aria-label="μLearn GCEK — Home"
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-3 outline-offset-4 outline-brand-600 focus-visible:outline-2",
        className,
      )}
    >
      <Image
        src="/assets/mulearn-wordmark.png"
        alt="μLearn GCEK"
        width={2172}
        height={724}
        sizes="108px"
        priority
        className={cn("h-9 w-auto shrink-0", inverted && "brightness-0 invert")}
      />
      <span className="leading-none">
        <span
          className={cn(
            "block font-mono text-[10px] font-medium uppercase tracking-[0.2em]",
            inverted ? "text-paper/70" : "text-ink-soft",
          )}
        >
          GCEK · Kannur
        </span>
      </span>
    </Link>
  );
}
