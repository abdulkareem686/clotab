import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";

import { reviewPrinciples, reviews } from "@/data/reviews";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Eyebrow } from "@/components/ui/section-heading";
import { ReviewCard } from "@/components/cards/cards";

export const metadata: Metadata = buildMetadata({
  title: "Client Reviews",
  description:
    "How Clotab collects and publishes client feedback — attribution rules, sample content policy and the reviews page that will replace our demonstration entries.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Client Reviews"
        title="Feedback we can attribute, or nothing at all."
        lead="There is no honest way to display client endorsements before clients have given them. Every card on this page is labelled sample content until approved feedback replaces it — that is a deliberate choice, not an oversight."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Client Reviews" }]}
        meta={[
          { label: "Published reviews", value: "Sample only" },
          { label: "Attribution", value: "Name, role, company" },
          { label: "Consent", value: "Written, always" },
        ]}
      />

      <section className="border-b border-brand-black/8 bg-brand-lavender/25">
        <div className="shell py-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-deep-green" />
              <div>
                <p className="text-[0.9rem] font-semibold text-brand-black">
                  Sample content is visibly labelled
                </p>
                <p className="mt-1 max-w-xl text-[0.82rem] leading-relaxed text-brand-gray">
                  The cards below demonstrate layout and length only. They contain no claims about
                  Clotab&apos;s work and will be replaced by verified client feedback before launch.
                </p>
              </div>
            </div>
            <a
              href="mailto:clotabbd@gmail.com?subject=Client%20review%20submission"
              className="shrink-0 rounded-pill bg-brand-black px-5 py-2.5 text-[0.8rem] font-semibold text-brand-white"
            >
              Submit a review
            </a>
          </div>
        </div>
      </section>

      <section className="section bg-brand-white">
        <div className="shell">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-brand-lavender/20">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>Our policy</Eyebrow>
            <h2 className="mt-5 text-display-md">How reviews reach this page.</h2>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-brand-gray">
              A testimonial is a claim about someone else&apos;s experience. We treat it with the
              same care as a technical statement.
            </p>
          </div>
          <ul className="grid gap-3">
            {reviewPrinciples.map((principle, index) => (
              <li
                key={principle}
                className="flex items-start gap-4 rounded-2xl border border-brand-black/8 bg-white p-5"
              >
                <span className="font-mono text-[0.68rem] tracking-[0.14em] text-brand-gray/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[0.92rem] leading-relaxed text-brand-black/75">{principle}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        eyebrow="Client Reviews"
        title="Work with us, then tell people honestly what it was like."
        body="We ask for feedback after every project, publish only what the client approves, and keep the wording in the client's voice rather than ours."
        secondary={{ label: "Read our process", href: "/about/our-process" }}
      />
    </>
  );
}
