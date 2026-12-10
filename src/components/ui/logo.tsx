import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

const RATIO = { width: 541, height: 405 };

export function Logo({
  variant = "dark",
  className,
  priority = false,
  href = "/",
}: {
  /** "dark" = original artwork for light surfaces, "light" = colour variant for dark surfaces. */
  variant?: "dark" | "light";
  className?: string;
  priority?: boolean;
  href?: string | null;
}) {
  const image = (
    <Image
      src={variant === "light" ? "/brand/clotab-logo-on-dark.png" : "/brand/clotab-logo.png"}
      alt="Clotab"
      width={RATIO.width}
      height={RATIO.height}
      priority={priority}
      sizes="(max-width: 640px) 80px, 96px"
      className={cn("h-9 w-auto sm:h-10", className)}
    />
  );

  if (!href) return image;

  return (
    <Link
      href={href}
      aria-label="Clotab — return to homepage"
      className="inline-flex items-center rounded-md py-1 transition-opacity duration-200 hover:opacity-75"
    >
      {image}
    </Link>
  );
}
