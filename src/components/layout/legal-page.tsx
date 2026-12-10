import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/page-hero";

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

export function LegalPage({
  title,
  updated,
  intro,
  sections,
  reviewed,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
  reviewed: string;
}) {
  return (
    <>
      <section className="relative overflow-hidden border-b border-brand-black/8 pb-14 pt-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-brand-radial" />
        <div className="shell">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: title }]} />
          <p className="mt-8 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-brand-gray">
            Legal · Updated {updated}
          </p>
          <h1 className="mt-4 max-w-3xl text-display-lg">{title}</h1>
          <p className="mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-brand-gray">{intro}</p>
          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-accent-orange/30 bg-accent-orange/10 px-3.5 py-1.5">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-orange" />
            <span className="text-[0.72rem] font-medium text-[#a35c00]">
              Draft for legal review — {reviewed}
            </span>
          </div>
        </div>
      </section>

      <section className="section bg-brand-white">
        <div className="shell grid gap-12 lg:grid-cols-[0.34fr_1fr] lg:gap-16">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-brand-gray/70">
              On this page
            </p>
            <ul className="mt-4 space-y-2">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-[0.84rem] text-brand-gray transition-colors hover:text-brand-black"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-brand-black/8 pt-5 text-[0.75rem] leading-relaxed text-brand-gray">
              Questions about this document?{" "}
              <Link href="/contact" className="font-medium text-brand-black underline">
                Contact us
              </Link>
              .
            </p>
          </nav>

          <div className="max-w-3xl">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28 border-b border-brand-black/8 py-8 first:pt-0 last:border-0">
                <h2 className="text-[1.25rem] font-semibold tracking-tight">{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-[0.94rem] leading-relaxed text-brand-gray">
                    {paragraph}
                  </p>
                ))}
                {section.list ? (
                  <ul className="mt-4 space-y-2.5">
                    {section.list.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[0.92rem] leading-relaxed text-brand-gray"
                      >
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-green" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
