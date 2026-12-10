import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, CornerDownRight } from "lucide-react";

import type { AboutBlock } from "@/data/about";
import type { AccentKey } from "@/data/site";
import { accentOf } from "@/lib/accents";
import { cn } from "@/lib/utils";
import { iconFor } from "@/components/ui/icon";
import { Reveal } from "@/components/animations/reveal";

/**
 * Content modules for the ten About pages.
 *
 * The visual language is deliberately product-like: a framed module header, a
 * card surface with a hairline border, tinted icon tiles and monospace metadata.
 * Every module type has its own composition so the pages never read as one
 * template with swapped headings.
 */

function ModuleHeader({
  index,
  label,
  accent,
}: {
  index: string;
  label: string;
  accent: AccentKey;
}) {
  const tone = accentOf(accent);
  return (
    <div className="flex items-center gap-3">
      <span
        className={cn(
          "inline-flex h-9 w-9 items-center justify-center rounded-xl border font-mono text-[0.7rem] font-medium",
          tone.border,
          tone.soft,
          tone.text,
        )}
      >
        {index}
      </span>
      <span className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-brand-gray">
        {label}
      </span>
    </div>
  );
}

function ModuleShell({
  children,
  tone,
  className,
  muted = false,
}: {
  children: React.ReactNode;
  tone: AccentKey;
  className?: string;
  muted?: boolean;
}) {
  const accent = accentOf(tone);
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-brand-black/8 py-16 sm:py-20",
        className,
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className={cn("absolute inset-0", muted ? "bg-brand-lavender/25" : "bg-brand-white")} />
        <div className="absolute inset-0 grid-lines opacity-[0.3] [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />
        <div
          className={cn(
            "absolute -right-24 top-0 h-72 w-72 rounded-full bg-gradient-to-br blur-[110px] opacity-70",
            accent.gradient,
          )}
        />
      </div>
      {children}
    </section>
  );
}

export function AboutBlocks({ blocks, accent }: { blocks: AboutBlock[]; accent: AccentKey }) {
  const tone = accentOf(accent);

  return (
    <>
      {blocks.map((block, index) => {
        const key = `${block.kind}-${index}`;
        const moduleIndex = String(index + 1).padStart(2, "0");

        if (block.kind === "quote") {
          return (
            <section
              key={key}
              className="on-dark relative overflow-hidden bg-brand-black py-16 text-brand-white sm:py-20"
            >
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-gradient-to-br blur-[120px]",
                  tone.gradient,
                )}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 grid-lines opacity-[0.06]"
              />
              <div className="shell relative">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 font-mono text-[0.7rem] text-brand-green">
                    {moduleIndex}
                  </span>
                  <span className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-brand-white/45">
                    Point of view
                  </span>
                </div>
                <Reveal>
                  <blockquote className="mt-8 max-w-4xl font-display text-[1.55rem] font-medium leading-[1.25] tracking-tight sm:text-[2.1rem]">
                    <span aria-hidden="true" className="mr-1 text-brand-green">
                      “
                    </span>
                    {block.text}
                    <span aria-hidden="true" className="text-brand-green">
                      ”
                    </span>
                  </blockquote>
                </Reveal>
                {block.attribution ? (
                  <p className="mt-6 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-brand-white/40">
                    <span aria-hidden="true" className="h-px w-8 bg-brand-green/60" />
                    {block.attribution}
                  </p>
                ) : null}
              </div>
            </section>
          );
        }

        if (block.kind === "pillars") {
          return (
            <ModuleShell key={key} tone={accent}>
              <div className="shell">
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl">
                    <ModuleHeader index={moduleIndex} label={block.heading ?? "Principles"} accent={accent} />
                    <h2 className="mt-5 text-display-sm text-brand-black">
                      {block.heading ?? "How the work is shaped"}
                    </h2>
                    {block.intro ? (
                      <p className="mt-4 text-[0.98rem] leading-relaxed text-brand-gray">
                        {block.intro}
                      </p>
                    ) : null}
                  </div>
                  <span className="hidden shrink-0 rounded-full border border-brand-black/10 bg-white/70 px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-brand-gray md:inline-flex">
                    {block.items.length} modules
                  </span>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {block.items.map((item, itemIndex) => {
                    const Icon = iconFor(item.icon);
                    const isLast = itemIndex === block.items.length - 1;
                    // Avoid an orphan card in the final row of a three-column grid.
                    const widensLastRow = block.items.length % 3 === 1 && isLast;
                    return (
                      <Reveal
                        key={item.title}
                        delay={itemIndex * 0.05}
                        className={cn("h-full", widensLastRow && "lg:col-span-2")}
                      >
                        <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-brand-black/8 bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 ease-brand hover:-translate-y-1 hover:border-brand-black/15 hover:shadow-soft">
                          <div className="flex items-start justify-between gap-4">
                            <span
                              className={cn(
                                "inline-flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ring-inset transition-transform duration-300 group-hover:scale-105",
                                tone.soft,
                                tone.text,
                                tone.border,
                              )}
                            >
                              <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                            </span>
                            <span className="font-mono text-[0.62rem] tracking-[0.16em] text-brand-gray/50">
                              {String(itemIndex + 1).padStart(2, "0")}
                            </span>
                          </div>
                          <h3 className="mt-5 text-[1.02rem] font-semibold leading-snug">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-[0.9rem] leading-relaxed text-brand-gray">
                            {item.body}
                          </p>
                        </article>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            </ModuleShell>
          );
        }

        if (block.kind === "checks") {
          return (
            <ModuleShell key={key} tone={accent} muted>
              <div className="shell grid gap-10 lg:grid-cols-[0.75fr_1fr] lg:gap-16">
                <div className="lg:sticky lg:top-36 lg:self-start">
                  <ModuleHeader index={moduleIndex} label={block.heading ?? "Commitments"} accent={accent} />
                  <h2 className="mt-5 text-display-sm text-brand-black">
                    {block.heading ?? "What we verify"}
                  </h2>
                  {block.intro ? (
                    <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-brand-gray">
                      {block.intro}
                    </p>
                  ) : null}
                </div>

                <div className="overflow-hidden rounded-card border border-brand-black/8 bg-white">
                  <div className="flex items-center justify-between gap-4 border-b border-brand-black/8 bg-brand-white/70 px-6 py-4">
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-brand-gray">
                      Verified at delivery
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green/15 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-brand-deep-green">
                      <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
                      {block.items.length} checks
                    </span>
                  </div>
                  <ul className="grid gap-px bg-brand-black/5 sm:grid-cols-2">
                    {block.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 bg-white p-5">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green text-brand-black">
                          <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
                        </span>
                        <span className="text-[0.88rem] leading-relaxed text-brand-gray">{item}</span>
                      </li>
                    ))}
                  </ul>
                  {block.note ? (
                    <p className="border-t border-brand-black/8 bg-brand-white/60 px-6 py-4 text-[0.8rem] leading-relaxed text-brand-gray">
                      {block.note}
                    </p>
                  ) : null}
                </div>
              </div>
            </ModuleShell>
          );
        }

        if (block.kind === "steps") {
          return (
            <ModuleShell key={key} tone={accent}>
              <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
                <div className="lg:sticky lg:top-36 lg:self-start">
                  <ModuleHeader index={moduleIndex} label={block.heading ?? "Sequence"} accent={accent} />
                  <h2 className="mt-5 text-display-sm text-brand-black">
                    {block.heading ?? "How it happens, in order"}
                  </h2>
                  {block.intro ? (
                    <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-brand-gray">
                      {block.intro}
                    </p>
                  ) : null}
                </div>

                <ol className="relative space-y-3">
                  <span
                    aria-hidden="true"
                    className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-brand-black/15 via-brand-black/10 to-transparent"
                  />
                  {block.items.map((item, itemIndex) => (
                    <li key={item.title} className="relative pl-16">
                      <span
                        className={cn(
                          "absolute left-0 top-1 inline-flex h-14 w-14 items-center justify-center rounded-2xl border bg-white font-display text-[1.05rem] font-semibold shadow-[0_10px_30px_-22px_rgba(3,3,3,0.5)]",
                          tone.border,
                          tone.text,
                        )}
                      >
                        {String(itemIndex + 1).padStart(2, "0")}
                      </span>
                      <div className="rounded-2xl border border-brand-black/8 bg-white px-5 py-4 transition-colors duration-300 hover:border-brand-black/15">
                        <h3 className="text-[1rem] font-semibold leading-snug">{item.title}</h3>
                        <p className="mt-1.5 text-[0.89rem] leading-relaxed text-brand-gray">
                          {item.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </ModuleShell>
          );
        }

        if (block.kind === "timeline") {
          return (
            <ModuleShell key={key} tone={accent} muted>
              <div className="shell">
                <ModuleHeader index={moduleIndex} label={block.heading ?? "Timeline"} accent={accent} />
                <h2 className="mt-5 max-w-2xl text-display-sm text-brand-black">
                  {block.heading ?? "The stages, end to end"}
                </h2>
                {block.intro ? (
                  <p className="mt-4 max-w-2xl text-[0.98rem] leading-relaxed text-brand-gray">
                    {block.intro}
                  </p>
                ) : null}

                <div className="mt-10 -mx-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0">
                  <ol className="flex min-w-full snap-x snap-mandatory gap-3">
                    {block.items.map((item) => (
                      <li
                        key={item.phase}
                        className="group relative flex w-[240px] shrink-0 snap-start flex-col rounded-card border border-brand-black/8 bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-brand-black/15 hover:shadow-soft sm:w-[260px]"
                      >
                        <span className="font-mono text-[0.66rem] tracking-[0.18em] text-brand-gray/60">
                          {item.phase}
                        </span>
                        <h3 className="mt-3 text-[1rem] font-semibold leading-snug">{item.title}</h3>
                        <p className="mt-2 text-[0.85rem] leading-relaxed text-brand-gray">
                          {item.body}
                        </p>
                        <span
                          aria-hidden="true"
                          className={cn("mt-4 block h-1 w-full rounded-full opacity-70", tone.soft)}
                        >
                          <span className={cn("block h-full rounded-full", tone.bg)} style={{ width: "38%" }} />
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
                <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-brand-gray/60 sm:hidden">
                  Swipe to explore →
                </p>
              </div>
            </ModuleShell>
          );
        }

        // prose
        return (
          <ModuleShell key={key} tone={accent} muted={index % 2 === 1}>
            <div className="shell grid gap-10 lg:grid-cols-[0.42fr_1fr] lg:gap-16">
              <div className="lg:sticky lg:top-36 lg:self-start">
                <ModuleHeader index={moduleIndex} label={block.heading ?? "Overview"} accent={accent} />
                <h2 className="mt-5 text-display-sm text-brand-black">
                  {block.heading ?? "The thinking behind it"}
                </h2>
                <span aria-hidden="true" className={cn("mt-6 block h-1 w-14 rounded-full", tone.bg)} />
              </div>
              <div className="space-y-5">
                {block.paragraphs.map((paragraph, paragraphIndex) => (
                  <Reveal key={paragraph} delay={paragraphIndex * 0.04}>
                    <p
                      className={cn(
                        "max-w-2xl leading-relaxed",
                        paragraphIndex === 0
                          ? "text-[1.06rem] text-brand-black/80"
                          : "text-[0.97rem] text-brand-gray",
                      )}
                    >
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </ModuleShell>
        );
      })}
    </>
  );
}

/**
 * App-style chapter card used in the About hero: window chrome, chapter progress,
 * and the metadata a reader actually wants before committing to a page.
 */
export function AboutVisual({
  accent,
  number,
  label,
  next,
}: {
  variant: "editorial" | "statement" | "split" | "grid";
  accent: AccentKey;
  number: string;
  label: string;
  next?: { slug: string; number: string; title: string };
}) {
  const tone = accentOf(accent);
  const progress = Math.min(100, Math.max(10, Number(number) * 10));

  return (
    <div className="relative hidden overflow-hidden rounded-card border border-brand-black/10 bg-white/85 shadow-[0_30px_70px_-50px_rgba(3,3,3,0.55)] backdrop-blur-xl lg:block">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-brand-black/8 bg-brand-white/80 px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-accent-pink/70" />
        <span className="h-2 w-2 rounded-full bg-accent-orange/70" />
        <span className="h-2 w-2 rounded-full bg-brand-green" />
        <span className="ml-3 truncate font-mono text-[0.6rem] text-brand-gray/70">
          clotab.app/about/{number}
        </span>
      </div>

      <div className="relative p-6">
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br blur-2xl",
            tone.gradient,
          )}
        />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-brand-gray">
              Chapter {number} of 10
            </p>
            <p className="mt-2 font-display text-[1.5rem] font-semibold leading-tight tracking-tight text-brand-black">
              {label}
            </p>
          </div>
          <Image
            src="/brand/clotab-logo.png"
            alt=""
            width={120}
            height={90}
            className="mt-1 h-5 w-auto opacity-70"
          />
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between font-mono text-[0.58rem] uppercase tracking-[0.14em] text-brand-gray/70">
            <span>Reading progress</span>
            <span>{progress}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-black/8">
            <div
              className={cn("h-full rounded-full", tone.bg)}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-brand-black/8 pt-5 text-[0.72rem]">
          {[
            { label: "Reading time", value: "4–6 min" },
            { label: "Series", value: "About 01–10" },
            { label: "Updated", value: "2026" },
            { label: "Owner", value: "Clotab studio" },
          ].map((item) => (
            <div key={item.label}>
              <dt className="uppercase tracking-[0.12em] text-brand-gray/60">{item.label}</dt>
              <dd className="mt-0.5 font-medium text-brand-black/80">{item.value}</dd>
            </div>
          ))}
        </dl>

        {next ? (
          <Link
            href={`/about/${next.slug}`}
            className="group mt-5 flex items-center gap-3 rounded-xl border border-brand-black/8 bg-brand-white px-3 py-2.5 transition-colors hover:border-brand-black/20"
          >
            <CornerDownRight
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 text-brand-deep-green"
            />
            <span className="min-w-0 flex-1">
              <span className="block font-mono text-[0.56rem] uppercase tracking-[0.16em] text-brand-gray/70">
                Next chapter
              </span>
              <span className="mt-0.5 block truncate text-[0.74rem] font-medium text-brand-black">
                {next.number} — {next.title}
              </span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 text-brand-black/30 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        ) : null}      </div>
    </div>
  );
}

