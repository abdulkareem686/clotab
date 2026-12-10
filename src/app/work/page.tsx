import type { Metadata } from "next";
import { Suspense } from "react";

import { projectCategories, projects } from "@/data/projects";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { WorkGallery } from "@/components/cards/work-gallery";

export const metadata: Metadata = buildMetadata({
  title: "Work — Portfolio",
  description:
    "Clotab project work across business websites, e-commerce, portfolios, landing pages, custom web applications and corporate platforms. All current entries are clearly labelled demonstration concepts.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Projects that show the method, labelled honestly."
        lead="We have not published a client engagement as ours until that client has approved it. Until then, this page holds demonstration concepts built to show how we approach each category — and every one is marked as a concept, on every page it appears."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
        meta={[
          { label: "Concepts", value: `${projects.length}` },
          { label: "Categories", value: "6" },
          { label: "Live client URLs", value: "Supplied on approval" },
        ]}
      />

      <section className="section bg-brand-white">
        <div className="shell">
          <Suspense
            fallback={
              <div className="h-24 animate-pulse rounded-card bg-brand-lavender/30" aria-hidden="true" />
            }
          >
            <WorkGallery projects={projects} categories={projectCategories} />
          </Suspense>
        </div>
      </section>

      <CtaBand
        eyebrow="Work"
        title="Want to see how this applies to your business?"
        body="Send us the URL of your current site and a sentence about what it needs to do. We will reply with a short, specific critique — no obligation, no generic audit template."
        secondary={{ label: "Read client reviews", href: "/reviews" }}
      />
    </>
  );
}
