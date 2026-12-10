import type { Metadata } from "next";
import Link from "next/link";

import { generalFaqs } from "@/data/faqs";
import { services } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { faqJsonLd } from "@/lib/json-ld";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Accordion } from "@/components/ui/accordion";
import { Eyebrow } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { ServiceCard } from "@/components/cards/cards";

export const metadata: Metadata = buildMetadata({
  title: "Web Development Services",
  description:
    "Twelve specialist website development services from Clotab: business, e-commerce, portfolio, landing page, custom, corporate, educational, personal, redesign, maintenance, web applications and responsive development.",
  path: "/services",
});

const groups = [
  {
    label: "Core web solutions",
    body: "The builds most businesses need first — a credible site, a store that converts, or a campaign page that earns its traffic.",
  },
  {
    label: "Specialized & lifecycle",
    body: "Industry-specific builds and the long-term work that keeps a website valuable after launch.",
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Twelve web disciplines. One standard of delivery."
        lead="Clotab builds websites and web applications — nothing else. That narrow focus is why we can be specific about scope, honest about timelines and consistent about quality across every type of project."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        meta={[
          { label: "Disciplines", value: "12" },
          { label: "Delivery", value: "7 stages" },
          { label: "Ownership", value: "Yours, entirely" },
        ]}
      />

      {groups.map((group) => {
        const items = services.filter((service) => service.category === group.label);
        return (
          <section key={group.label} className="section border-b border-brand-black/8 bg-brand-white last:border-0">
            <div className="shell">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <Eyebrow>{group.label}</Eyebrow>
                  <h2 className="mt-4 max-w-2xl text-display-sm">
                    {group.label === "Core web solutions"
                      ? "Start here if you need a website that works."
                      : "Specialised builds and long-term care."}
                  </h2>
                  <p className="mt-4 max-w-2xl text-[0.96rem] leading-relaxed text-brand-gray">
                    {group.body}
                  </p>
                </div>
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-brand-gray/60">
                  {items.length} services
                </p>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((service, index) => (
                  <Reveal key={service.slug} delay={index * 0.04}>
                    <ServiceCard service={service} index={index} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="section bg-brand-lavender/20">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Working with Clotab</Eyebrow>
            <h2 className="mt-5 text-display-md">Questions before you choose a service.</h2>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-brand-gray">
              If your project spans several services — which most do — say so. We will recommend the
              smallest scope that achieves the outcome.
            </p>
            <Link href="/contact" className="link-underline mt-7 text-[0.86rem]">
              Discuss your project
            </Link>
          </div>
          <Accordion items={generalFaqs.slice(0, 6)} />
        </div>
      </section>

      <CtaBand
        eyebrow="Services"
        title="Not sure which service fits?"
        body="Describe the problem rather than the solution. We will tell you which discipline applies, what it typically involves and whether a smaller engagement would serve you better."
        secondary={{ label: "View our process", href: "/about/our-process" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(generalFaqs.slice(0, 6))) }}
      />
    </>
  );
}
