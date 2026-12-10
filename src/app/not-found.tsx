import Link from "next/link";
import { ArrowRight, Home, Search } from "lucide-react";

import { services } from "@/data/services";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-brand-radial" />
        <div className="absolute inset-0 grid-lines opacity-40 [mask-image:radial-gradient(60%_60%_at_50%_40%,#000,transparent)]" />
        <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-green/20 blur-[110px]" />
      </div>

      <div className="shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-brand-deep-green">
            Error 404
          </p>
          <h1 className="mt-5 text-display-lg">This page took a different route.</h1>
          <p className="mt-6 text-[1rem] leading-relaxed text-brand-gray">
            The address you followed does not exist on this site — it may have moved, been renamed,
            or never existed. Nothing is broken on your side.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-pill bg-brand-green px-6 text-[0.92rem] font-semibold text-brand-black"
            >
              <Home aria-hidden="true" className="h-4 w-4" />
              Back to homepage
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-pill border border-brand-black/15 px-6 text-[0.92rem] font-semibold"
            >
              Contact us
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-3xl rounded-card border border-brand-black/8 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2 text-brand-gray">
            <Search aria-hidden="true" className="h-4 w-4" />
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em]">Popular destinations</p>
          </div>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {[
              { label: "About Clotab", href: "/about" },
              { label: "All services", href: "/services" },
              { label: "Work & case studies", href: "/work" },
              { label: "Client reviews", href: "/reviews" },
              ...services.slice(0, 2).map((service) => ({
                label: service.shortTitle,
                href: `/services/${service.slug}`,
              })),
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[0.88rem] font-medium text-brand-black/80 transition-colors hover:bg-brand-white hover:text-brand-black"
                >
                  {item.label}
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-brand-black/25 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
