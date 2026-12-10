import Link from "next/link";
import type { ReactNode } from "react";

import type { AccentKey } from "@/data/site";
import { accentOf } from "@/lib/accents";
import { cn } from "@/lib/utils";

export type HeroVariant = "editorial" | "statement" | "split" | "grid";

export function Breadcrumbs({
  items,
  tone = "light",
}: {
  items: { label: string; href?: string }[];
  tone?: "light" | "dark";
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={cn(
          "flex flex-wrap items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.14em]",
          tone === "dark" ? "text-brand-white/45" : "text-brand-gray/80",
        )}
      >
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {item.href ? (
              <Link
                href={item.href}
                className={cn(
                  "transition-colors",
                  tone === "dark" ? "hover:text-brand-white" : "hover:text-brand-black",
                )}
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={tone === "dark" ? "text-brand-white/70" : "text-brand-black/70"}>
                {item.label}
              </span>
            )}
            {index < items.length - 1 ? <span aria-hidden="true">/</span> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Shared hero for interior pages. The variant changes the composition — not just
 * the colour — so the ten About pages and twelve service pages do not read as one
 * template with swapped headings.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  accent = "green",
  variant = "editorial",
  breadcrumbs,
  meta,
  aside,
  children,
  compact = false,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  accent?: AccentKey;
  variant?: HeroVariant;
  breadcrumbs?: { label: string; href?: string }[];
  meta?: { label: string; value: string }[];
  aside?: ReactNode;
  children?: ReactNode;
  compact?: boolean;
}) {
  const tone = accentOf(accent);

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-brand-black/8",
        compact ? "pb-12 pt-8 sm:pb-16" : "pb-16 pt-8 sm:pb-20 sm:pt-12",
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-brand-radial" />
        <div className="absolute inset-0 grid-lines opacity-40 [mask-image:linear-gradient(to_bottom,#000,transparent_75%)]" />
        <div
          className={cn(
            "absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-gradient-to-br opacity-70 blur-[120px]",
            tone.gradient,
          )}
        />
      </div>

      <div className="shell">
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}

        <div
          className={cn(
            "mt-8 grid gap-10",
            variant === "split" || aside ? "lg:grid-cols-[1.15fr_0.85fr] lg:items-end" : "",
          )}
        >
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className={cn("h-2 w-2 rounded-full", tone.dot)} />
              <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-brand-gray">
                {eyebrow}
              </span>
            </div>

            <h1
              className={cn(
                "mt-5 max-w-4xl text-brand-black",
                variant === "statement" ? "text-display-lg" : "text-display-lg",
              )}
            >
              {title}
            </h1>

            <p className="mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-brand-gray sm:text-[1.08rem]">
              {lead}
            </p>

            {meta && meta.length > 0 ? (
              <dl className="mt-9 flex flex-wrap gap-x-10 gap-y-5 border-t border-brand-black/10 pt-6">
                {meta.map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-brand-gray/70">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-[0.95rem] font-semibold text-brand-black">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>

          {aside ? (
            <div className="relative">{aside}</div>
          ) : variant === "grid" ? (
            <div aria-hidden="true" className="relative hidden lg:block">
              <div className="grid grid-cols-3 gap-3">
                {Array.from({ length: 9 }).map((_, index) => (
                  <div
                    key={index}
                    className={cn(
                      "aspect-square rounded-2xl border border-brand-black/8",
                      index % 4 === 0 ? tone.soft : "bg-white/60",
                    )}
                  />
                ))}
              </div>
            </div>
          ) : variant === "split" ? (
            <div aria-hidden="true" className="relative hidden justify-end lg:flex">
              <div className="relative h-40 w-full max-w-sm">
                <span className="absolute inset-x-0 top-0 h-px bg-brand-black/15" />
                <span className="absolute inset-x-0 bottom-0 h-px bg-brand-black/15" />
                <span className={cn("absolute left-0 top-0 h-full w-1", tone.bg)} />
                <p className="pl-6 pt-4 font-display text-[2.6rem] font-semibold leading-none tracking-tight text-brand-black/10">
                  {String(new Date().getFullYear()).slice(0, 2)}
                  <br />
                  design
                </p>
              </div>
            </div>
          ) : null}
        </div>

        {children}
      </div>
    </section>
  );
}
