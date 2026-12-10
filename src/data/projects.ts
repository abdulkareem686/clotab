import type { AccentKey } from "@/data/site";

export const projectCategories = [
  "Business Websites",
  "E-commerce",
  "Portfolio Websites",
  "Landing Pages",
  "Custom Web Applications",
  "Corporate Websites",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  summary: string;
  intro: string;
  cover: string;
  accent: AccentKey;
  services: string[];
  technologies: string[];
  challenge: string[];
  solution: { title: string; body: string }[];
  outcome: string[];
  /** Demonstration work is never presented as a delivered client engagement. */
  demo: true;
  liveUrl: null;
  note: string;
}

/**
 * All entries are demonstration concepts created to show the range and quality
 * of Clotab's approach. No client engagement, metric or testimonial is implied.
 * Replace with verified case studies — and set `demo: false`, `liveUrl` and real
 * outcomes — as engagements are approved for publication.
 */
export const projects: Project[] = [
  {
    slug: "meridian-consulting",
    title: "Meridian Consulting",
    client: "Demonstration concept",
    category: "Corporate Websites",
    summary:
      "A management consultancy site built around one idea: make expertise legible before the first meeting.",
    intro:
      "Meridian is a fictional advisory firm used to explore how a consultancy can present judgement rather than credentials. The design leans on editorial typography, disciplined whitespace and a case-study structure that leads with the client's problem.",
    cover: "/covers/meridian.svg",
    accent: "deep-green",
    services: ["corporate-website-development", "business-website-development"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    challenge: [
      "Consultancy sites usually read as lists of services and partner biographies, which makes every firm look interchangeable.",
      "The audience is sceptical and time-poor: they want evidence of thinking, not a mission statement.",
      "Long-form insight content has to remain readable and fast on mobile devices.",
    ],
    solution: [
      {
        title: "Argument-first home page",
        body: "The first screen states a point of view about the category, then supports it with evidence: selected engagements, insight writing and named disciplines.",
      },
      {
        title: "Case studies with a problem spine",
        body: "Each engagement opens with the client's situation in plain language before any description of the work, so the reader recognises their own problem.",
      },
      {
        title: "Typographic reading system",
        body: "A measured type scale with generous line height keeps long insight articles comfortable without increasing page weight.",
      },
    ],
    outcome: [
      "Demonstration of an editorial corporate system with a clear path from positioning to enquiry.",
      "Reusable case-study and insight templates driven by typed content modules.",
      "Mobile reading experience designed for long-form analysis.",
    ],
    demo: true,
    liveUrl: null,
    note: "Concept project. No client relationship, performance metric or testimonial is implied.",
  },
  {
    slug: "northfield-capital",
    title: "Northfield Capital",
    client: "Demonstration concept",
    category: "Corporate Websites",
    summary:
      "An investment firm platform balancing institutional seriousness with a readable, human tone.",
    intro:
      "Northfield is a fictional investment firm used to test how much credibility a restrained interface can carry. The palette is deliberately quiet — deep green, ink and warm white — with data presented as structured evidence rather than decoration.",
    cover: "/covers/northfield.svg",
    accent: "violet",
    services: ["corporate-website-development", "website-redesign-modernization"],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    challenge: [
      "Financial sites must satisfy several audiences — institutional investors, founders and prospective employees — without becoming a maze.",
      "Regulatory language is dense, and dense text must stay navigable.",
      "Trust depends on precision: incorrect figures or broken layouts destroy confidence instantly.",
    ],
    solution: [
      {
        title: "Audience-segmented navigation",
        body: "Primary paths are organised by audience, with each route presenting the same firm from the angle that specific reader needs.",
      },
      {
        title: "Structured document publishing",
        body: "Reports and disclosures are modelled as records with dates, categories and download types, so the archive stays orderly as it grows.",
      },
      {
        title: "Data presented as evidence",
        body: "Portfolio and strategy information is typeset in comparison tables and quiet charts, avoiding the visual noise common in the sector.",
      },
    ],
    outcome: [
      "Demonstration of a multi-audience corporate architecture with governed content types.",
      "Document archive pattern with consistent metadata and accessible downloads.",
      "Restrained visual language that keeps dense information approachable.",
    ],
    demo: true,
    liveUrl: null,
    note: "Concept project. Firm name, figures and copy are illustrative placeholders only.",
  },
  {
    slug: "atlas-supply",
    title: "Atlas Supply",
    client: "Demonstration concept",
    category: "E-commerce",
    summary:
      "A considered storefront for durable goods, built around product detail and a frictionless mobile checkout.",
    intro:
      "Atlas Supply is a fictional supplier of long-life household goods. The storefront explores how product storytelling, honest stock states and a short checkout can coexist in a lean build with no heavy commerce platform.",
    cover: "/covers/atlas.svg",
    accent: "orange",
    services: ["ecommerce-website-development", "landing-page-development"],
    technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    challenge: [
      "Product pages needed persuasive detail without hiding the practical information customers ask for.",
      "Mobile checkout had to stay short while still collecting delivery and tax information correctly.",
      "Catalogue filtering needed to remain usable with modest inventory and no search infrastructure.",
    ],
    solution: [
      {
        title: "Editorial product templates",
        body: "Photography, material notes and care instructions share a single layout with an always-visible price and availability block.",
      },
      {
        title: "Three-step checkout",
        body: "Contact, delivery and payment are separated with server-side validation at each step and a persistent order summary on larger screens.",
      },
      {
        title: "Faceted category browsing",
        body: "Filters are derived from structured product attributes, so adding a product creates new facets automatically rather than requiring new code.",
      },
    ],
    outcome: [
      "Demonstration of a fast storefront with server-verified payments and structured inventory.",
      "Accessible checkout with explicit error recovery at every step.",
      "Catalogue system that scales from a small range without a platform dependency.",
    ],
    demo: true,
    liveUrl: null,
    note: "Concept project. Products, prices and inventory are fictional.",
  },
  {
    slug: "harbor-outfitters",
    title: "Harbor Outfitters",
    client: "Demonstration concept",
    category: "E-commerce",
    summary:
      "A seasonal outdoor brand site where merchandising changes without touching the codebase.",
    intro:
      "Harbor Outfitters is a fictional outdoor apparel brand. The concept focuses on the operational side of e-commerce: collections that marketing can schedule, editorial lookbooks and a loyalty path that does not depend on third-party scripts.",
    cover: "/covers/harbor.svg",
    accent: "cyan",
    services: ["ecommerce-website-development", "website-maintenance-support"],
    technologies: ["Next.js", "TypeScript", "Stripe", "Prisma", "Cloudflare"],
    challenge: [
      "Seasonal drops require the home page and collection order to change frequently and without developer involvement.",
      "Lookbook content has to feel editorial while remaining shoppable.",
      "Peak traffic spikes must not degrade checkout reliability.",
    ],
    solution: [
      {
        title: "Scheduled merchandising",
        body: "Collections, feature slots and promotional banners are modelled as scheduled records, so campaigns publish automatically at the right time.",
      },
      {
        title: "Shoppable lookbooks",
        body: "Editorial spreads carry hotspot links to products, keeping brand storytelling connected to the purchase path.",
      },
      {
        title: "Traffic-resilient delivery",
        body: "Static storefront pages, cached product data and isolated payment calls keep the critical path stable during campaigns.",
      },
    ],
    outcome: [
      "Demonstration of campaign-ready commerce architecture with scheduled content.",
      "Editorial lookbook pattern linked to structured product records.",
      "Checkout path isolated from traffic-heavy marketing pages.",
    ],
    demo: true,
    liveUrl: null,
    note: "Concept project. Brand, products and campaign details are fictional.",
  },
  {
    slug: "studio-fable",
    title: "Studio Fable",
    client: "Demonstration concept",
    category: "Portfolio Websites",
    summary:
      "A design studio portfolio where the work sets the pace, and the interface gets out of the way.",
    intro:
      "Studio Fable is a fictional independent design studio. The site explores editorial portfolio patterns: varied spreads, deliberate scale changes between projects and captions that explain decisions rather than list deliverables.",
    cover: "/covers/fable.svg",
    accent: "violet",
    services: ["portfolio-website-development", "responsive-website-development"],
    technologies: ["Next.js", "TypeScript", "next/image", "Framer Motion"],
    challenge: [
      "Every project has a different ratio of image to text, and a single template flattened them all.",
      "Large imagery risks slow first loads, which is fatal for a portfolio.",
      "The studio adds work frequently and needs to do so without design help.",
    ],
    solution: [
      {
        title: "Three project layouts",
        body: "Feature, pair and grid layouts are assigned per project, giving variation while keeping typography and spacing consistent.",
      },
      {
        title: "Aggressive image strategy",
        body: "Art-directed crops at each breakpoint, AVIF and WebP derivatives, and priority loading only for the first visible image.",
      },
      {
        title: "Content as the interface",
        body: "Adding a project means adding images and four fields; layout, metadata and related links are generated from the record.",
      },
    ],
    outcome: [
      "Demonstration of an editorial portfolio with layout variation and fast media delivery.",
      "Project records that generate routes, metadata and navigation automatically.",
      "Motion that reveals work without competing with it.",
    ],
    demo: true,
    liveUrl: null,
    note: "Concept project. Studio, projects and imagery are illustrative.",
  },
  {
    slug: "lumen-photography",
    title: "Lumen Photography",
    client: "Demonstration concept",
    category: "Portfolio Websites",
    summary:
      "A photographer's archive built around full-bleed imagery, quiet navigation and honest licensing.",
    intro:
      "Lumen is a fictional photographer's practice site. The concept treats the archive as a body of work with series, dates and context, rather than an undifferentiated grid of thumbnails.",
    cover: "/covers/lumen.svg",
    accent: "pink",
    services: ["portfolio-website-development", "personal-website-development"],
    technologies: ["Next.js", "TypeScript", "next/image", "Cloudflare"],
    challenge: [
      "Full-resolution photographs are heavy and must not block the page from rendering.",
      "Series and individual images both need stable, shareable URLs.",
      "Print sales and licensing enquiries require different paths from editorial viewing.",
    ],
    solution: [
      {
        title: "Series-based architecture",
        body: "Each series is a record with images, dates and a statement, generating its own indexable page and metadata.",
      },
      {
        title: "Progressive image delivery",
        body: "Blurred placeholders, correct intrinsic dimensions and format negotiation keep perceived load time low even on large files.",
      },
      {
        title: "Separated enquiry routes",
        body: "Commission, print and licensing requests route to different forms with the relevant series pre-attached.",
      },
    ],
    outcome: [
      "Demonstration of a media-first portfolio that remains fast on mobile connections.",
      "Series pages with stable URLs and structured metadata.",
      "Enquiry paths separated by intent rather than one generic form.",
    ],
    demo: true,
    liveUrl: null,
    note: "Concept project. Photographs shown are generated placeholders, not licensed work.",
  },
  {
    slug: "vector-launch",
    title: "Vector Launch",
    client: "Demonstration concept",
    category: "Landing Pages",
    summary:
      "A single-purpose campaign page engineered for paid traffic and measured from the first visit.",
    intro:
      "Vector Launch is a fictional B2B product launch. The page tests a strict conversion structure: one promise, ordered evidence, objection handling and a short form — with every element measured.",
    cover: "/covers/vector.svg",
    accent: "green",
    services: ["landing-page-development", "custom-website-development"],
    technologies: ["Next.js", "TypeScript", "Zod", "Resend", "Plausible"],
    challenge: [
      "Paid traffic was landing on a homepage with too many competing paths.",
      "The form had to capture qualification data without discouraging submission.",
      "Marketing needed to change copy quickly during the campaign.",
    ],
    solution: [
      {
        title: "One argument per screen",
        body: "Each section advances a single claim and ends with a repeated, low-friction action rather than scattered links.",
      },
      {
        title: "Two-stage qualification",
        body: "A short first step collects contact details; optional questions capture scope and timeline without blocking submission.",
      },
      {
        title: "Editable copy blocks",
        body: "Headlines and proof points live in a typed content module so the team can iterate without touching components.",
      },
    ],
    outcome: [
      "Demonstration of a landing page built for measurable acquisition.",
      "Privacy-respecting analytics with consent gating and conversion events.",
      "Copy iteration possible without a deployment of layout changes.",
    ],
    demo: true,
    liveUrl: null,
    note: "Concept project. Product claims and metrics are illustrative.",
  },
  {
    slug: "cobalt-dashboard",
    title: "Cobalt Dashboard",
    client: "Demonstration concept",
    category: "Custom Web Applications",
    summary:
      "An operations dashboard that replaces a spreadsheet workflow with a typed, permission-aware interface.",
    intro:
      "Cobalt is a fictional logistics operations tool. The concept demonstrates how a dense internal product can remain clear: consistent table patterns, explicit states and permissions enforced on the server.",
    cover: "/covers/cobalt.svg",
    accent: "cyan",
    services: ["web-application-development", "custom-website-development"],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Playwright"],
    challenge: [
      "Operations staff worked across four spreadsheets that disagreed about shipment status.",
      "Every role needed a different view of the same records.",
      "The previous tool failed silently, so errors were discovered by customers.",
    ],
    solution: [
      {
        title: "Single system of record",
        body: "Shipments, carriers and exceptions are modelled once, with validation at the server boundary so inconsistent states cannot be written.",
      },
      {
        title: "Role-scoped views",
        body: "Permissions are enforced in queries and actions, not hidden in the interface, so access control survives direct requests.",
      },
      {
        title: "Explicit failure states",
        body: "Loading, empty, partial and error states are designed for every table and form, with retry paths and clear explanations.",
      },
    ],
    outcome: [
      "Demonstration of a data-dense application with server-enforced authorisation.",
      "Audit trail for status changes and exception handling.",
      "Interface designed around daily repetitive tasks rather than feature menus.",
    ],
    demo: true,
    liveUrl: null,
    note: "Concept project. Shipment data, carriers and figures are fictional.",
  },
  {
    slug: "scholar-academy",
    title: "Scholar Academy",
    client: "Demonstration concept",
    category: "Business Websites",
    summary:
      "An education site that makes programmes and admissions obvious to students and parents.",
    intro:
      "Scholar Academy is a fictional institution used to explore structured education content: programme catalogues, admissions timelines and accessible policy pages that families can actually read.",
    cover: "/covers/scholar.svg",
    accent: "orange",
    services: ["educational-website-development", "responsive-website-development"],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    challenge: [
      "Programme details lived in PDFs that were out of date and inaccessible on mobile.",
      "Admissions questions repeated the same three concerns about deadlines, fees and requirements.",
      "Parents frequently used older devices and required readable, zoom-friendly layouts.",
    ],
    solution: [
      {
        title: "Programme records",
        body: "Level, duration, fees and entry requirements are structured fields, so catalogue cards and detail pages stay in sync.",
      },
      {
        title: "Admissions timeline",
        body: "A dated, ordered process with downloadable checklists and visible current status for each intake.",
      },
      {
        title: "Accessibility-led layout",
        body: "Fluid type, high contrast and generous spacing designed for zoom, older devices and assistive technology.",
      },
    ],
    outcome: [
      "Demonstration of a structured education catalogue replacing PDF-first content.",
      "Admissions journey that answers recurring questions before they are asked.",
      "Accessible, responsive reading experience for families and students.",
    ],
    demo: true,
    liveUrl: null,
    note: "Concept project. Institution, programmes and fees are fictional.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsByService(serviceSlug: string): Project[] {
  return projects.filter((project) => project.services.includes(serviceSlug));
}

export const featuredProjects = projects.slice(0, 3);
