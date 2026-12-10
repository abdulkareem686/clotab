import type { Metadata } from "next";

import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "Terms governing use of the Clotab website, the status of its content and how project engagements are contracted.",
  path: "/terms-and-conditions",
});

const sections = [
  {
    id: "scope",
    heading: "Scope of these terms",
    paragraphs: [
      "These terms govern your use of this website. They do not govern a project engagement: client work is contracted under a separate written proposal and agreement, which takes precedence over anything on this site.",
      "By using this website you accept these terms. If you do not accept them, please do not use the site.",
    ],
  },
  {
    id: "content",
    heading: "Website content",
    paragraphs: [
      "We aim to keep the content accurate and current, but information about services, timelines and pricing models is indicative rather than a quotation. Descriptions of projects and reviews are labelled where they are demonstration or sample content; those labels are part of the information, not decoration.",
      "Nothing on this website constitutes legal, financial or professional advice.",
    ],
  },
  {
    id: "portfolio",
    heading: "Demonstration project content",
    paragraphs: [
      "Portfolio entries marked as concept or demonstration projects are original design and engineering exercises created by Clotab to illustrate an approach. They do not describe a paid engagement, a named client, a delivered outcome or a verified performance metric.",
      "Where an entry carries a live website link, that link points to a genuine, published URL supplied by the project owner.",
    ],
  },
  {
    id: "reviews",
    heading: "Client reviews",
    paragraphs: [
      "Testimonials are published only with written client consent and attributable detail. Until such feedback is supplied, the reviews page displays entries that are explicitly labelled as samples.",
    ],
  },
  {
    id: "intellectual-property",
    heading: "Intellectual property",
    paragraphs: [
      "The Clotab name, logo and visual identity are owned by Clotab and may not be reproduced, modified or used to imply endorsement without written permission. The logo artwork on this site is the official asset and must not be recreated, distorted or replaced with typed text.",
      "Text, layout and code on this website are protected by copyright. You may view and print pages for your own reference, but may not republish them commercially without written consent.",
      "Ownership of project deliverables is defined in the relevant client agreement. Unless stated otherwise, clients receive full rights to the code and content produced for them on final payment.",
    ],
  },
  {
    id: "acceptable-use",
    heading: "Acceptable use",
    list: [
      "Do not attempt to gain unauthorised access to this website, its servers or any connected system.",
      "Do not submit malicious code, automated spam or deliberately misleading inquiries.",
      "Do not scrape or reproduce substantial parts of the site for competing commercial purposes.",
      "Do not use the contact form to send unlawful, abusive or infringing material.",
    ],
  },
  {
    id: "third-party",
    heading: "Third-party links",
    paragraphs: [
      "This website links to external services such as WhatsApp and email clients. We do not control those services and are not responsible for their content, availability or privacy practices.",
    ],
  },
  {
    id: "liability",
    heading: "Limitation of liability",
    paragraphs: [
      "This website is provided on an \"as is\" basis. To the extent permitted by law, Clotab excludes liability for indirect or consequential loss arising from use of the site or reliance on its content.",
      "Nothing in these terms limits liability for death or personal injury caused by negligence, fraud, or any liability that cannot lawfully be excluded.",
    ],
  },
  {
    id: "engagements",
    heading: "Project engagements",
    paragraphs: [
      "Project scope, payment terms, revisions, intellectual property transfer and support periods are defined in a written proposal accepted by the client. Estimates on this site are illustrative and depend on confirmed requirements.",
      "Where a client supplies content, assets or credentials, the client confirms they have the rights to do so.",
    ],
  },
  {
    id: "privacy",
    heading: "Privacy",
    paragraphs: [
      "Our handling of personal data is described in the Privacy Policy, which forms part of these terms.",
    ],
  },
  {
    id: "governing-law",
    heading: "Governing law",
    paragraphs: [
      "These terms are intended to be governed by the laws of [JURISDICTION — to be confirmed by Clotab's legal counsel], with disputes subject to the courts of that jurisdiction.",
      "This placeholder is deliberate. Clotab has not yet confirmed a governing-law jurisdiction, and stating one that had not been verified would be inaccurate.",
    ],
  },
  {
    id: "changes",
    heading: "Changes",
    paragraphs: [
      "We may update these terms from time to time. The updated date at the top of this page indicates when the current version took effect. Continued use of the site after an update constitutes acceptance of the revised terms.",
    ],
  },
  {
    id: "contact",
    heading: "Contact",
    paragraphs: [
      `Questions about these terms can be sent to ${siteConfig.email} or via WhatsApp on ${siteConfig.whatsapp.display}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="7 December 2026"
      intro="These terms cover use of this website and set out how project engagements are contracted. They are written to be read, not to be survived — and they mark clearly where a placeholder still needs legal confirmation."
      sections={sections}
      reviewed="governing-law clause and retention periods require counsel confirmation"
    />
  );
}
