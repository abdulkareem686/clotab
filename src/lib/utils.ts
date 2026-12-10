import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge is extended so the project's custom `display-*` font sizes are
 * treated as font sizes rather than colours. Without this, `text-display-md`
 * followed by `text-brand-black` would silently drop the size.
 */
const merge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["display-xl", "display-lg", "display-md", "display-sm"] },
      ],
    },
  },
});

/** Merge conditional class names while de-duplicating conflicting Tailwind utilities. */
export function cn(...inputs: ClassValue[]): string {
  return merge(clsx(inputs));
}

/** Join a site-relative path to the configured absolute site URL. */
export function absoluteUrl(path = "/"): string {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ?? "https://clotab.com";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Human-friendly date used by legal pages and review metadata. */
export function formatDate(date: Date | string): string {
  const value = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(value);
}

/** Clamp a number into an inclusive range. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
