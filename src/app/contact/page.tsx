import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";

import { generalFaqs } from "@/data/faqs";
import { siteConfig } from "@/data/site";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { Accordion } from "@/components/ui/accordion";
import { Eyebrow } from "@/components/ui/section-heading";

export const metadata: Metadata = buildMetadata({
  title: "Contact Clotab",
  description:
    "Start a website project with Clotab. Email clotabbd@gmail.com, message WhatsApp +880 19312-15130, or send a detailed inquiry through the validated project form.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const preselected = service && getService(service) ? service : undefined;

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Tell us what the website needs to do."
        lead="A short, specific brief is more useful than a long one. Describe the business, the audience and the outcome you need — we will reply with an honest assessment of scope, approach and approximate cost."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        meta={[
          { label: "Response time", value: "Within 1 business day" },
          { label: "Email", value: siteConfig.email },
          { label: "WhatsApp", value: siteConfig.whatsapp.display },
        ]}
      />

      <section className="section bg-brand-white">
        <div className="shell grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
          <ContactForm defaultService={preselected} />

          <aside className="space-y-4">
            <div className="rounded-card border border-brand-black/8 bg-white p-6">
              <Eyebrow>Direct channels</Eyebrow>
              <ul className="mt-5 space-y-4">
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group flex items-start gap-3"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-lavender/50 text-brand-black">
                      <Mail aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-[0.78rem] uppercase tracking-[0.1em] text-brand-gray">
                        Email
                      </span>
                      <span className="mt-0.5 block text-[0.92rem] font-semibold text-brand-black group-hover:underline">
                        {siteConfig.email}
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-green text-brand-black">
                      <MessageCircle aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-[0.78rem] uppercase tracking-[0.1em] text-brand-gray">
                        WhatsApp
                      </span>
                      <span className="mt-0.5 block text-[0.92rem] font-semibold text-brand-black group-hover:underline">
                        {siteConfig.whatsapp.display}
                      </span>
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-lavender/50 text-brand-black">
                    <Clock aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[0.78rem] uppercase tracking-[0.1em] text-brand-gray">
                      Hours
                    </span>
                    <span className="mt-0.5 block text-[0.92rem] font-semibold text-brand-black">
                      Sun–Thu, 10:00–19:00 (GMT+6)
                    </span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-lavender/50 text-brand-black">
                    <MapPin aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[0.78rem] uppercase tracking-[0.1em] text-brand-gray">
                      Working
                    </span>
                    <span className="mt-0.5 block text-[0.92rem] font-semibold text-brand-black">
                      Remote-first, international
                    </span>
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-card border border-brand-black/8 bg-brand-black p-6 text-brand-white">
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-brand-green">
                What happens next
              </p>
              <ol className="mt-4 space-y-3 text-[0.86rem] leading-relaxed text-brand-white/70">
                <li>1. We read your brief and reply in writing.</li>
                <li>2. If it fits, we arrange a 30-minute call to ask questions.</li>
                <li>3. You receive a scoped proposal with phases and pricing.</li>
                <li>4. No pressure, no automated follow-up sequences.</li>
              </ol>
            </div>

            <div className="rounded-card border border-dashed border-brand-black/15 p-6">
              <p className="text-[0.82rem] font-semibold text-brand-black">Prefer not to use a form?</p>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-brand-gray">
                Email or WhatsApp is fine. If you already have a brief, requirements document or
                an existing site, mention it and we will ask for access.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section border-t border-brand-black/8 bg-brand-lavender/20">
        <div className="shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <Eyebrow>Before you ask</Eyebrow>
            <h2 className="mt-5 text-display-sm">Common questions, answered in advance.</h2>
            <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-brand-gray">
              These cover timing, pricing, ownership and process — the four things most first
              conversations spend time on.
            </p>
          </div>
          <Accordion items={generalFaqs.slice(0, 5)} />
        </div>
      </section>
    </>
  );
}
