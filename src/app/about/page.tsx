import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { aboutPages } from "@/data/about";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Reveal } from "@/components/animations/reveal";
import { accentOf } from "@/lib/accents";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "About Clotab",
  description:
    "Ten pages on how Clotab thinks and works: our story, mission, vision, values, goals, expertise, approach, process and the team behind the work.",
  path: "/about",
});

export default function AboutHubPage() {
  const [featured, ...rest] = aboutPages;
  const featuredTone = accentOf(featured?.accent);

  return (
    <>
      <PageHero
        eyebrow="About Clotab"
        title="A web development company built on judgement, not volume."
        lead="Clotab is an international website development company. These ten pages explain what we believe, how we work and what you should expect if you engage us — including where we will not pretend to know something we do not."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        aside={
          <div className="hidden overflow-hidden rounded-card border border-brand-black/10 bg-white/85 shadow-[0_30px_70px_-50px_rgba(3,3,3,0.55)] backdrop-blur-xl lg:block">
            <div className="flex items-center gap-2 border-b border-brand-black/8 bg-brand-white/80 px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-accent-pink/70" />
              <span className="h-2 w-2 rounded-full bg-accent-orange/70" />
              <span className="h-2 w-2 rounded-full bg-brand-green" />
              <span className="ml-3 font-mono text-[0.6rem] text-brand-gray/70">
                clotab.app/about
              </span>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-brand-gray">
                    Series overview
                  </p>
                  <p className="mt-2 font-display text-[1.5rem] font-semibold leading-tight tracking-tight">
                    Ten chapters
                  </p>
                </div>
                <span className="rounded-full border border-brand-black/10 bg-brand-white px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-brand-gray">
                  01 — 10
                </span>
              </div>

              <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
                {aboutPages.map((page) => (
                  <span
                    key={page.slug}
                    className={cn("h-1.5 flex-1 rounded-full opacity-70", accentOf(page.accent).bg)}
                  />
                ))}
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-brand-black/8 pt-5 text-[0.72rem]">
                {[
                  { label: "Chapters", value: "10" },
                  { label: "Per chapter", value: "4–6 min" },
                  { label: "Format", value: "Editorial" },
                  { label: "Updated", value: "2026" },
                ].map((item) => (
                  <div key={item.label}>
                    <dt className="uppercase tracking-[0.12em] text-brand-gray/60">{item.label}</dt>
                    <dd className="mt-0.5 font-medium text-brand-black/80">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <Link
                href={`/about/${aboutPages[0]?.slug ?? "our-story"}`}
                className="group mt-5 flex items-center justify-between gap-3 rounded-xl border border-brand-black/8 bg-brand-white px-3 py-2.5 transition-colors hover:border-brand-black/20"
              >
                <span className="text-[0.76rem] font-medium text-brand-black">
                  Start with Our Story
                </span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-green text-brand-black transition-transform group-hover:translate-x-0.5">
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </div>
        }
      />

      <section className="relative overflow-hidden bg-brand-white pb-20 pt-12 sm:pb-24 sm:pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 grid-lines opacity-40 [mask-image:radial-gradient(65%_55%_at_50%_0%,#000,transparent)]" />
          <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-brand-green/10 blur-[120px]" />
        </div>

        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-brand-black/8 pb-6">
            <div>
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-brand-gray">
                The complete set
              </p>
              <h2 className="mt-3 text-display-sm">Ten chapters, one operating philosophy.</h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-brand-gray/70">
                01 — 10
              </span>
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featured ? (
              <Reveal className="sm:col-span-2 lg:row-span-2">
                <Link
                  href={`/about/${featured.slug}`}
                  className="group relative flex h-full min-h-[290px] flex-col justify-between overflow-hidden rounded-card border border-brand-black/10 bg-brand-black p-7 text-brand-white transition-[transform,box-shadow] duration-300 ease-brand hover:-translate-y-1 hover:shadow-lift"
                >
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                    <div className={cn("absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gradient-to-br blur-[90px]", featuredTone.gradient)} />
                    <div className="absolute inset-0 grid-lines opacity-[0.08]" />
                    <div className="absolute -bottom-24 -left-10 h-56 w-56 rounded-full border border-white/10" />
                    <div className="absolute -bottom-16 -left-2 h-40 w-40 rounded-full border border-white/10" />
                  </div>

                  <div className="relative flex items-start justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-brand-white/70">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                      Start here
                    </span>
                    <span className="font-display text-[5rem] font-semibold leading-none tracking-tighter text-white/[0.07] sm:text-[6.5rem]">
                      {featured.number}
                    </span>
                  </div>

                  <div className="relative mt-8">
                    <h3 className="text-[1.7rem] font-semibold leading-tight sm:text-[2rem]">
                      {featured.title}
                    </h3>
                    <p className="mt-3 max-w-md text-[0.92rem] leading-relaxed text-brand-white/60">
                      {featured.lead}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[0.84rem] font-semibold text-brand-white">
                      Open chapter
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-green text-brand-black transition-transform duration-300 group-hover:translate-x-1">
                        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ) : null}

            {rest.map((page, index) => {
              const tone = accentOf(page.accent);
              return (
                <Reveal key={page.slug} delay={Math.min(index, 6) * 0.04} className="h-full">
                  <Link
                    href={`/about/${page.slug}`}
                    className="group flex h-full flex-col rounded-card border border-brand-black/8 bg-white p-5 transition-[transform,box-shadow,border-color] duration-300 ease-brand hover:-translate-y-1 hover:border-brand-black/15 hover:shadow-soft"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "inline-flex h-8 items-center gap-1.5 rounded-full border px-2.5 font-mono text-[0.62rem]",
                          tone.border,
                          tone.soft,
                          tone.text,
                        )}
                      >
                        {page.number}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 text-brand-black/20 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-black"
                      />
                    </div>
                    <h3 className="mt-4 text-[1.02rem] font-semibold leading-snug">{page.title}</h3>
                    <p className="mt-2 line-clamp-3 text-[0.85rem] leading-relaxed text-brand-gray">
                      {page.lead}
                    </p>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-auto block h-0.5 w-8 origin-left scale-x-0 rounded-full pt-4 transition-transform duration-300 group-hover:scale-x-100",
                        tone.bg,
                      )}
                    />
                  </Link>
                </Reveal>
              );
            })}

            <Reveal className="sm:col-span-2">
              <Link
                href="/contact"
                className="group flex h-full items-center justify-between gap-5 rounded-card border border-brand-green/40 bg-brand-green/10 p-5 transition-[border-color,background-color,transform] duration-300 ease-brand hover:-translate-y-1 hover:border-brand-green/70 hover:bg-brand-green/15"
              >
                <span>
                  <span className="block font-mono text-[0.6rem] uppercase tracking-[0.16em] text-brand-deep-green">
                    Next step
                  </span>
                  <span className="mt-1.5 block text-[1rem] font-semibold leading-snug text-brand-black">
                    Talk to the studio about your project
                  </span>
                  <span className="mt-1 block text-[0.82rem] text-brand-gray">
                    A short brief is enough to start a conversation.
                  </span>
                </span>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-black text-brand-white transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="About Clotab"
        title="Read the philosophy, then test it on a real project."
        body="The clearest way to judge an agency is to ask how it would approach your specific problem. Tell us what you are planning and we will answer in detail, before any contract exists."
        secondary={{ label: "See our work", href: "/work" }}
      />
    </>
  );
}

