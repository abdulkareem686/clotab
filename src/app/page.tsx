import type { Metadata } from "next";

import { generalFaqs } from "@/data/faqs";
import { homeContent } from "@/data/home";
import { faqJsonLd } from "@/lib/json-ld";
import { buildMetadata } from "@/lib/seo";
import { HomeHero } from "@/components/hero/home-hero";
import { CtaBand } from "@/components/sections/cta-band";
import {
  AboutClotab,
  ClientLogosMarquee,
  ClientsSection,
  CompanyIntro,
  FaqSection,
  FeaturedProjects,
  PortfolioPreview,
  ProcessTimeline,
  ReviewsSection,
  ServicesOverview,
  WhyChoose,
} from "@/components/sections/home-sections";

export const metadata: Metadata = buildMetadata({
  title: "Clotab — International Web Development Agency",
  description:
    "Clotab is an international website development company building fast, accessible and distinctive digital experiences — business websites, e-commerce, portfolios, landing pages and custom web applications.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ClientLogosMarquee />
      <CompanyIntro />
      <AboutClotab />
      <ServicesOverview />
      <WhyChoose />
      <ProcessTimeline />
      <FeaturedProjects />
      <PortfolioPreview />
      <ReviewsSection />
      <ClientsSection />
      <FaqSection />
      <CtaBand
        eyebrow="Start here"
        title={homeContent.finalCta.title}
        body={homeContent.finalCta.body}
        primary={homeContent.finalCta.primary}
        secondary={homeContent.finalCta.secondary}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(generalFaqs.slice(0, 8))) }}
      />
    </>
  );
}
