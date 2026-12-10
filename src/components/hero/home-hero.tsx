import Link from "next/link";
import { ArrowDownRight, Sparkles } from "lucide-react";

import { homeContent } from "@/data/home";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "@/components/hero/hero-visual";

/**
 * Homepage hero.
 *
 * Deliberately free of scroll-reveal wrappers: the headline is the Largest
 * Contentful Paint element, so it must paint from the server response rather
 * than wait for hydration.
 */
export function HomeHero() {
  const { hero } = homeContent;

  return (
    <section className="relative overflow-hidden pb-16 pt-8 sm:pt-12 lg:pb-24 lg:pt-16">
      {/* Background layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-brand-radial" />
        <div className="absolute inset-x-0 top-0 h-[620px] bg-brand-mesh opacity-90" />
        <div className="absolute inset-0 grid-lines opacity-[0.55] [mask-image:radial-gradient(70%_60%_at_50%_35%,#000,transparent)]" />
        <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-brand-green/20 blur-[120px]" />
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-accent-violet/10 blur-[120px]" />
      </div>

      <div className="shell grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8">
        <div className="relative">
          <span className="anim-rise inline-flex items-center gap-2 rounded-full border border-brand-black/10 bg-white/70 px-3.5 py-1.5 backdrop-blur">
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-brand-deep-green" />
            <span className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-brand-gray">
              {hero.eyebrow}
            </span>
          </span>

          <h1 className="mt-6 text-display-xl text-brand-black">
            {hero.headline.map((line, index) => (
              <span
                key={line}
                className="anim-rise block"
                style={{ animationDelay: `${90 + index * 70}ms` }}
              >
                {index === hero.headline.length - 1 ? (
                  <span className="relative inline-block">
                    {line}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 320 28"
                      preserveAspectRatio="none"
                      className="absolute -bottom-[0.24em] left-0 h-[0.15em] w-full text-brand-green"
                    >
                      <path
                        d="M4 20C74 8 160 4 316 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="9"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>

          <p
            className="anim-rise mt-7 max-w-[46ch] text-[1.05rem] leading-relaxed text-brand-gray sm:text-[1.12rem]"
            style={{ animationDelay: "360ms" }}
          >
            {hero.support}
          </p>

          <div className="anim-rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ animationDelay: "440ms" }}>
            <Button href={hero.primaryCta.href} size="lg" withArrow>
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} size="lg" variant="outline" withArrow>
              {hero.secondaryCta.label}
            </Button>
          </div>

          <dl
            className="anim-rise mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-brand-black/10 pt-6"
            style={{ animationDelay: "520ms" }}
          >
            {[
              { value: "12", label: "Web services" },
              { value: "AA", label: "Accessibility" },
              { value: "7", label: "Process stages" },
            ].map((item) => (
              <div key={item.label}>
                <dt className="font-display text-2xl font-semibold tracking-tight">{item.value}</dt>
                <dd className="mt-0.5 text-[0.76rem] leading-tight text-brand-gray">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <HeroVisual />
        </div>
      </div>

      <div className="shell mt-14 flex items-center justify-between gap-6 border-t border-brand-black/10 pt-6">
        <p className="max-w-md text-[0.78rem] leading-relaxed text-brand-gray">
          Strategy, design and engineering for businesses that have outgrown templates.
        </p>
        <Link
          href="#company"
          className="group inline-flex items-center gap-2 text-[0.78rem] font-semibold text-brand-black"
        >
          <span className="hidden sm:inline">Scroll to explore</span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-black/15 transition-colors group-hover:border-brand-black/40">
            <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </section>
  );
}
