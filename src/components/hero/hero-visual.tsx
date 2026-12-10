"use client";

// Rendered directly rather than through next/dynamic: the static composition must
// be part of the server HTML so the hero is complete before JavaScript loads.
// Three.js itself is still imported lazily inside HeroScene's effect.
import HeroScene from "@/components/hero/hero-scene";

export function HeroVisual() {
  return (
    <div className="relative aspect-square w-full">
      <HeroScene />

      {/* Floating interface previews */}
      <div className="pointer-events-none absolute -left-4 top-8 hidden w-[190px] rounded-2xl border border-brand-black/8 bg-white/90 p-3 shadow-soft backdrop-blur-sm sm:block">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-accent-pink/70" />
          <span className="h-2 w-2 rounded-full bg-accent-orange/70" />
          <span className="h-2 w-2 rounded-full bg-brand-green" />
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="h-1.5 w-4/5 rounded-full bg-brand-black/80" />
          <div className="h-1.5 w-2/3 rounded-full bg-brand-black/20" />
          <div className="h-1.5 w-3/4 rounded-full bg-brand-black/15" />
        </div>
        <div className="mt-3 flex gap-1.5">
          <div className="h-9 flex-1 rounded-lg bg-brand-lavender/70" />
          <div className="h-9 flex-1 rounded-lg bg-brand-green/70" />
        </div>
      </div>

      <div className="pointer-events-none absolute -right-2 bottom-10 hidden w-[176px] rounded-2xl border border-brand-black/8 bg-brand-black p-3.5 shadow-lift sm:block">
        <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-brand-green">
          Build standards
        </p>
        <ul className="mt-2.5 space-y-1.5">
          {["Strict TypeScript", "WCAG 2.1 AA target", "Responsive to 320px"].map((item) => (
            <li key={item} className="flex items-center gap-2 text-[0.58rem] text-brand-white/70">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand-green" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-2.5 border-t border-white/10 pt-2 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-brand-white/35">
          Every Clotab build
        </p>
      </div>

      <div className="pointer-events-none absolute right-6 top-2 hidden rounded-full border border-brand-black/10 bg-white/80 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-brand-gray backdrop-blur sm:block">
        3D · interactive
      </div>
    </div>
  );
}
