import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/content/site";

export function Logo({
  inverted,
  onClick,
}: {
  inverted?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={siteConfig.name + " home"}
      className="inline-flex min-h-12 items-center"
    >
      <Image
        src="/brand/mulearn-wordmark.png"
        alt={siteConfig.name}
        width={2172}
        height={724}
        sizes="140px"
        priority
        className={
          "w-[122px] sm:w-[140px]" + (inverted ? " brightness-0 invert" : "")
        }
      />
    </Link>
  );
}
