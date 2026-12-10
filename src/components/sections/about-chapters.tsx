import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { aboutPages } from "@/data/about";
import { accentOf } from "@/lib/accents";
import { cn } from "@/lib/utils";

/** Horizontal chapter switcher shown under the About hero. */
export function AboutChapters({ currentSlug }: { currentSlug?: string }) {
  return (
    <nav
      aria-label="About Clotab chapters"
      className="sticky top-[76px] z-30 border-b border-brand-black/8 bg-brand-white/90 shadow-[0_16px_40px_-34px_rgba(3,3,3,0.55)] backdrop-blur-xl lg:top-[88px]"
    >
      <div className="shell no-scrollbar flex gap-2 overflow-x-auto py-3 [mask-image:linear-gradient(to_right,#000_93%,transparent)]">
        {aboutPages.map((page) => {
          const active = page.slug === currentSlug;
          const tone = accentOf(page.accent);
          return (
            <Link
              key={page.slug}
              href={`/about/${page.slug}`}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-[0.78rem] font-medium transition-colors duration-200",
                active
                  ? "border-brand-black bg-brand-black text-brand-white"
                  : "border-brand-black/12 bg-white/60 text-brand-gray hover:border-brand-black/30 hover:text-brand-black",
              )}
            >
              <span
                className={cn(
                  "font-mono text-[0.62rem]",
                  active ? "text-brand-green" : "text-brand-gray/60",
                )}
              >
                {page.number}
              </span>
              {page.title}
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  active ? "bg-brand-green" : tone.dot,
                  active ? "opacity-100" : "opacity-40",
                )}
              />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

/** Previous / next chapter cards shown before the closing CTA. */
export function ChapterPager({ currentSlug }: { currentSlug: string }) {
  const index = aboutPages.findIndex((page) => page.slug === currentSlug);
  const previous = index > 0 ? aboutPages[index - 1] : undefined;
  const next = index >= 0 && index < aboutPages.length - 1 ? aboutPages[index + 1] : undefined;

  const card = (
    page: (typeof aboutPages)[number],
    direction: "previous" | "next",
    Icon: typeof ArrowLeft,
  ) => {
    const tone = accentOf(page.accent);
    return (
      <Link
        href={`/about/${page.slug}`}
        className={cn(
          "group flex items-center gap-4 rounded-card border border-brand-black/8 bg-white p-5 transition-[border-color,box-shadow,transform] duration-300 ease-brand hover:-translate-y-0.5 hover:border-brand-black/15 hover:shadow-soft",
          direction === "next" && "sm:flex-row-reverse sm:text-right",
        )}
      >
        <span
          className={cn(
            "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border",
            tone.soft,
            tone.border,
            tone.text,
          )}
        >
          <Icon aria-hidden="true" className="h-4 w-4" />
        </span>
        <span className="min-w-0">
          <span className="block font-mono text-[0.6rem] uppercase tracking-[0.16em] text-brand-gray/70">
            {direction === "next" ? "Next chapter" : "Previous chapter"}
          </span>
          <span className="mt-1 block truncate text-[0.98rem] font-semibold text-brand-black">
            {page.number} — {page.title}
          </span>
        </span>
      </Link>
    );
  };

  return (
    <section className="border-b border-brand-black/8 bg-brand-white py-10">
      <div className="shell grid gap-3 sm:grid-cols-2">
        {previous ? (
          <div className={next ? "" : "sm:col-span-2"}>{card(previous, "previous", ArrowLeft)}</div>
        ) : null}
        {next ? (
          <div className={previous ? "" : "sm:col-span-2"}>
            {card(next, "next", ArrowRight)}
          </div>
        ) : null}
      </div>
    </section>
  );
}

