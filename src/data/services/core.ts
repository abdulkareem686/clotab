import type { ServicePage } from "./types";

/** Core web solutions — services one to six of the Clotab directory. */
export const coreServices: ServicePage[] = [
  {
    slug: "business-website-development",
    number: "01",
    title: "Business Website Development",
    shortTitle: "Business Websites",
    category: "Core web solutions",
    tagline: "A website that earns trust before the first conversation.",
    description:
      "We design and build corporate websites for companies whose credibility depends on how they present themselves online. The work combines a clear information architecture, a considered visual system and an engineering foundation that stays fast as content grows. The result is a site that explains what you do, proves that you can do it, and makes it easy for the right visitor to start a conversation.",
    accent: "green",
    icon: "globe",
    problems: [
      "Visitors cannot tell what the company actually sells within the first screen.",
      "Pages are slow on mobile, and the enquiry form is buried or broken.",
      "The website cannot be updated without a developer, so it goes stale.",
      "There is no consistent structure across services, so each page tells a different story.",
    ],
    features: [
      {
        title: "Message architecture",
        body: "A written hierarchy of what the company does, who it serves and why it is credible, expressed as page structure rather than slogans.",
      },
      {
        title: "Service and capability pages",
        body: "Reusable page templates with distinct content per service, so the site scales without duplicating copy or layout.",
      },
      {
        title: "Enquiry pathways",
        body: "Contact forms, WhatsApp handoff and calendar links placed where intent is highest, with validation and real delivery.",
      },
      {
        title: "Editorial design system",
        body: "Typography, spacing, colour and components defined once, then applied consistently across every page and state.",
      },
      {
        title: "Performance foundation",
        body: "Static rendering, optimised images and a small JavaScript payload so the site is fast on ordinary hardware.",
      },
      {
        title: "Search and metadata",
        body: "Unique titles and descriptions, structured data, canonical URLs, sitemap and social preview images on every route.",
      },
    ],
    benefits: [
      {
        title: "Shorter path to enquiry",
        body: "Clear hierarchy and a visible next step reduce the number of decisions between interest and contact.",
      },
      {
        title: "Credibility at first glance",
        body: "Considered typography and consistent detail signal a company that operates carefully.",
      },
      {
        title: "Lower cost of change",
        body: "A typed content layer means new services and pages are added without rebuilding templates.",
      },
      {
        title: "A measurable baseline",
        body: "Analytics with consent, form events and performance budgets give you something to improve against.",
      },
    ],
    process: [
      {
        title: "Discovery and content audit",
        body: "We map audiences, existing pages, search demand and sales objections, then agree the pages the site actually needs.",
      },
      {
        title: "Structure and design",
        body: "Sitemap, wireframes and a visual system are reviewed at mobile width first, then extended to desktop.",
      },
      {
        title: "Build and content entry",
        body: "Components are built, pages assembled and real copy entered, with accessible forms and tested failure states.",
      },
      {
        title: "Launch and handover",
        body: "Redirects, analytics, security headers, performance checks and a written guide for updating the site.",
      },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    deliverables: [
      "Sitemap and page-level content plan",
      "Design system and component inventory",
      "Production codebase with typed content modules",
      "Accessibility and performance report",
      "Editing and deployment documentation",
    ],
    faqs: [
      {
        question: "How long does a business website take to build?",
        answer:
          "Most projects run between six and twelve weeks depending on the number of page templates, how much content already exists and how many review rounds are needed. We give a stage-by-stage schedule after discovery, not a single optimistic number.",
      },
      {
        question: "Can we keep our existing domain and email?",
        answer:
          "Yes. We deploy to your hosting or ours and update DNS records without interrupting existing mail. Redirects from old URLs are mapped in advance so rankings and inbound links survive the move.",
      },
      {
        question: "Who updates the site after launch?",
        answer:
          "Your team can, because content lives in clearly documented modules with plain fields. We also offer a maintenance plan that covers updates, backups and a monthly improvement cycle.",
      },
    ],
    relatedProjects: ["meridian-consulting", "northfield-capital"],
  },
  {
    slug: "ecommerce-website-development",
    number: "02",
    title: "E-commerce Website Development",
    shortTitle: "E-commerce",
    category: "Core web solutions",
    tagline: "Storefronts engineered to convert, not just to display products.",
    description:
      "We build online stores for businesses that need control over the buying experience: catalogue structure, product storytelling, checkout speed and the operational details behind them. Every decision is made against conversion, mobile usability and the practical reality of fulfilment, returns and stock. Where a platform is the right answer we say so; where a custom build earns its budget, we build it properly with type-safe product modelling and integrations that can be replaced as the business changes.",
    accent: "orange",
    icon: "handshake",
    problems: [
      "Product pages look like database rows rather than persuasive sales content.",
      "Checkout abandons on mobile because of slow pages and too many steps.",
      "Stock, pricing and order data are split across tools that disagree.",
      "Discount logic, tax rules and shipping options are hard-coded and fragile.",
    ],
    features: [
      {
        title: "Catalogue architecture",
        body: "Categories, filters, variants and attributes modelled deliberately, so customers can narrow a range without confusion.",
      },
      {
        title: "Product storytelling",
        body: "Editorial product pages with enriched media, sizing and specification tables, comparison views and honest stock states.",
      },
      {
        title: "Fast checkout",
        body: "A short, accessible, validated flow with saved addresses, clear error recovery and no surprise costs at the final step.",
      },
      {
        title: "Payments and tax",
        body: "Provider-integrated payments with server-side verification, region-aware tax and currency handling through a small adapter layer.",
      },
      {
        title: "Operations integration",
        body: "Inventory, order management and fulfilment connected through documented interfaces rather than manual exports.",
      },
      {
        title: "Merchandising tools",
        body: "Collections, promotions and featured placements that your team can schedule without engineering involvement.",
      },
    ],
    benefits: [
      {
        title: "Higher conversion",
        body: "Clearer product information, faster pages and a shorter path to purchase reduce friction at every step.",
      },
      {
        title: "Fewer support tickets",
        body: "Accurate stock, delivery and returns information answers the questions customers would otherwise email.",
      },
      {
        title: "Operational confidence",
        body: "Orders, payments and inventory stay consistent because the integrations are verified, monitored and observable.",
      },
      {
        title: "Room to grow",
        body: "Adding a market, currency or product line is a configuration change rather than a rebuild.",
      },
    ],
    process: [
      {
        title: "Commercial discovery",
        body: "We map products, margins, customer questions, fulfilment and returns, then define the metrics the store must move.",
      },
      {
        title: "Catalogue and journey design",
        body: "Information architecture, filters, product templates and the checkout flow are designed and tested on mobile first.",
      },
      {
        title: "Build and integrate",
        body: "Storefront, product model, payments, tax, shipping and inventory are implemented with sandboxed provider tests before launch.",
      },
      {
        title: "Launch and monitor",
        body: "Order flow, payment reconciliation, stock sync and error monitoring are verified in production, then reviewed monthly.",
      },
    ],
    technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Prisma", "Tailwind CSS"],
    deliverables: [
      "Catalogue and variant model",
      "Storefront with product and collection templates",
      "Checkout with server-verified payments",
      "Stock, tax and shipping configuration",
      "Operations runbook and launch checklist",
    ],
    faqs: [
      {
        question: "Should we use Shopify or a custom storefront?",
        answer:
          "If your catalogue is standard, your team is small and speed to market matters, a hosted platform is usually correct. Custom development earns its cost when the buying experience is part of the product — configurable items, unusual pricing, deep integrations or a brand-led experience. We will recommend against custom if the platform fits.",
      },
      {
        question: "Can you migrate an existing store without losing SEO?",
        answer:
          "Yes. We crawl the current site, map every product and collection URL to its new equivalent, implement redirects, preserve metadata and monitor search performance closely for the first month after launch.",
      },
      {
        question: "How are payments secured?",
        answer:
          "Card data never reaches our servers. Payments are tokenised by the provider, verified server-side with signed webhooks, and every order state change is recorded so disputes can be resolved from evidence.",
      },
    ],
    relatedProjects: ["atlas-supply", "harbor-outfitters"],
  },
  {
    slug: "portfolio-website-development",
    number: "03",
    title: "Portfolio Website Development",
    shortTitle: "Portfolio Websites",
    category: "Core web solutions",
    tagline: "An editorial showcase that treats your work as the argument.",
    description:
      "A portfolio has one job: let the work speak with as little interference as possible. We design showcases for studios, agencies, photographers, architects and independent creatives where typography, pacing and image presentation carry the experience. The engineering is deliberately quiet — fast images, considered transitions, sensible project structure — so that attention stays on the work rather than the interface around it.",
    accent: "violet",
    icon: "layers",
    problems: [
      "Large images load slowly, so the first impression is a blank screen.",
      "Case studies describe the process but never show the outcome.",
      "The grid looks identical for every project, flattening the work.",
      "Updating the portfolio requires a developer, so it stops being updated.",
    ],
    features: [
      {
        title: "Varied project layouts",
        body: "Full-bleed features, paired spreads and tighter editorial grids assigned per project, so no two entries read the same.",
      },
      {
        title: "Image pipeline",
        body: "Responsive AVIF and WebP derivatives with correct dimensions, art-directed crops and lazy loading below the fold.",
      },
      {
        title: "Case study structure",
        body: "A consistent narrative: context, constraint, decision, outcome — with room for your own voice and captions.",
      },
      {
        title: "Motion with restraint",
        body: "Transitions that reveal work rather than decorate it, with reduced-motion support and no scroll hijacking.",
      },
      {
        title: "Filtering and collections",
        body: "Discipline or category filters with URL state, so a filtered view can be shared and indexed.",
      },
      {
        title: "Press and enquiries",
        body: "A clear contact path, downloadable assets and availability status for commissioned work.",
      },
    ],
    benefits: [
      {
        title: "Work shown at its best",
        body: "Art-directed crops and full-resolution detail views present each piece the way it was intended to be seen.",
      },
      {
        title: "Faster shortlisting",
        body: "Structured case studies help a prospective client understand your approach in a single visit.",
      },
      {
        title: "Easy updates",
        body: "Add a project by adding images and filling four fields — no layout work, no developer required.",
      },
      {
        title: "Searchable credibility",
        body: "Each project is a real, indexable page with metadata, not an item in a lightbox gallery.",
      },
    ],
    process: [
      {
        title: "Edit the archive",
        body: "We review existing work together and choose a focused selection with a reason for each inclusion.",
      },
      {
        title: "Design the rhythm",
        body: "A typographic system and a set of layout patterns give the showcase variation without disorder.",
      },
      {
        title: "Build the showcase",
        body: "Image pipeline, project templates, filters and detail views are built and tested on slow connections.",
      },
      {
        title: "Prepare for growth",
        body: "You receive a short guide and a content structure for adding future projects consistently.",
      },
    ],
    technologies: ["Next.js", "TypeScript", "next/image", "Framer Motion", "Tailwind CSS", "Vercel"],
    deliverables: [
      "Curated project selection and narrative structure",
      "Typographic and layout system",
      "Optimised image derivatives",
      "Project templates with filters",
      "Guidance for adding future work",
    ],
    faqs: [
      {
        question: "How many projects should the portfolio show?",
        answer:
          "Usually between six and twelve. A focused selection reads as confidence; thirty undifferentiated entries read as a catalogue. We help choose the work that supports the projects you want next.",
      },
      {
        question: "Can we publish work under NDA?",
        answer:
          "Yes. We can publish a redacted case study describing the approach without client identity, or mark the entry as private with a password if your agreement allows it.",
      },
      {
        question: "Will the site handle very large photographs?",
        answer:
          "Yes. Originals stay out of the page payload; the build generates responsive derivatives and serves the appropriate size per device, with explicit dimensions to avoid layout shift.",
      },
    ],
    relatedProjects: ["studio-fable", "lumen-photography"],
  },
  {
    slug: "landing-page-development",
    number: "04",
    title: "Landing Page Development",
    shortTitle: "Landing Pages",
    category: "Core web solutions",
    tagline: "One page, one argument, one action.",
    description:
      "A landing page is a conversion instrument. We build focused campaign pages for product launches, paid traffic, events and lead generation where every element has to justify its presence. That means a single clear promise, evidence placed where doubt appears, a fast first render and a form that works on the first attempt. Pages are designed to be measured, so experiments are easy to run and results are attributable.",
    accent: "pink",
    icon: "target",
    problems: [
      "Paid traffic lands on a homepage that offers too many choices.",
      "The page loads slowly, and the ad spend is wasted before the form appears.",
      "There is no evidence — no proof, no specifics, no risk reduction.",
      "Nobody knows which version performs better because nothing is measured.",
    ],
    features: [
      {
        title: "Single-message structure",
        body: "A hero that states the offer plainly, followed by evidence, objection handling, specificity and a repeated call to action.",
      },
      {
        title: "Fast first render",
        body: "Static generation, inlined critical styles and optimised media so the page is usable within the first moments of a visit.",
      },
      {
        title: "Conversion forms",
        body: "Minimal fields, inline validation, accessible error states and a genuine confirmation — never a fake success message.",
      },
      {
        title: "Experiment readiness",
        body: "Content and copy isolated so variants can be published quickly, with event tracking for view, start and submit.",
      },
      {
        title: "Trust elements",
        body: "Verifiable proof, transparent pricing or process, and clear contact routes for visitors who are not ready to convert.",
      },
      {
        title: "Tracking with consent",
        body: "Consent-gated analytics and conversion events that respect privacy regulation and still give usable numbers.",
      },
    ],
    benefits: [
      {
        title: "Better return on ad spend",
        body: "A focused page converts a higher share of the traffic you are already paying for.",
      },
      {
        title: "Faster launch",
        body: "A single-purpose page can be designed, built and shipped in days rather than months.",
      },
      {
        title: "Cleaner attribution",
        body: "Defined conversion events make it obvious which campaigns, audiences and messages produce enquiries.",
      },
      {
        title: "Reusable system",
        body: "Once the pattern exists, future campaigns launch from the same components without starting over.",
      },
    ],
    process: [
      {
        title: "Offer and audience",
        body: "We clarify the promise, the audience, the traffic source and the single action the page must produce.",
      },
      {
        title: "Argument design",
        body: "Copy and layout are drafted together: claim, evidence, objection, proof, action.",
      },
      {
        title: "Build and instrument",
        body: "The page is built, forms are connected, errors are handled and conversion events are verified.",
      },
      {
        title: "Measure and iterate",
        body: "After launch we review the funnel and recommend the next change based on observed drop-off.",
      },
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Zod", "Resend", "Plausible"],
    deliverables: [
      "Landing page copy structure",
      "Responsive page build",
      "Connected, validated form",
      "Conversion event tracking",
      "Post-launch measurement notes",
    ],
    faqs: [
      {
        question: "Can you write the page copy?",
        answer:
          "We can draft it from your brief and refine it with you. The words are part of the design; writing them separately usually produces a page that looks complete and persuades nobody.",
      },
      {
        question: "Do we need a separate domain?",
        answer:
          "Rarely. A dedicated path on your main domain is usually better for SEO and trust. We can support both, with canonical handling if a campaign requires its own domain.",
      },
      {
        question: "How quickly can a landing page go live?",
        answer:
          "A straightforward page with existing brand assets typically takes five to ten working days. Complex integrations or new creative direction extend that.",
      },
    ],
    relatedProjects: ["atlas-supply", "vector-launch"],
  },
  {
    slug: "custom-website-development",
    number: "05",
    title: "Custom Website Development",
    shortTitle: "Custom Websites",
    category: "Core web solutions",
    tagline: "Built around the business, not around a template.",
    description:
      "Some businesses do not fit an off-the-shelf site. Their content has a shape that no theme anticipates, their workflow needs specific screens, or their positioning demands an experience nobody else has. Custom development is for those cases. We model the actual domain, design the interfaces the work requires, and engineer a codebase that can be extended by another team without archaeology.",
    accent: "cyan",
    icon: "blocks",
    problems: [
      "A template forces content into structures that do not match the business.",
      "Existing systems cannot talk to the website without fragile exports.",
      "The current build is unmaintainable and every change is risky.",
      "Unique functionality is promised by plugins that cannot deliver it.",
    ],
    features: [
      {
        title: "Domain modelling",
        body: "Content types, relationships and permissions defined from your actual operations rather than from a theme's defaults.",
      },
      {
        title: "Bespoke interfaces",
        body: "Screens designed for the tasks your team and customers perform, including the awkward states templates ignore.",
      },
      {
        title: "API and integrations",
        body: "Typed interfaces to internal systems, CRMs and providers, each isolated so it can be replaced independently.",
      },
      {
        title: "Editorial tooling",
        body: "An admin experience shaped around the content your team maintains, with validation that prevents broken pages.",
      },
      {
        title: "Testing and types",
        body: "Strict typing, schema validation at every boundary and tests around the logic that carries commercial risk.",
      },
      {
        title: "Documented architecture",
        body: "Decisions recorded, folders explained, environment setup scripted — so the next developer is not guessing.",
      },
    ],
    benefits: [
      {
        title: "Exact fit",
        body: "The website works the way your business works, instead of requiring the business to work around it.",
      },
      {
        title: "Durable advantage",
        body: "Functionality competitors cannot replicate with a purchased theme is a real differentiator.",
      },
      {
        title: "Lower long-term cost",
        body: "No licence stack, no plugin conflicts and no forced migrations when a platform changes direction.",
      },
      {
        title: "Independent future",
        body: "Standard frameworks and documented code mean you are not tied to one supplier.",
      },
    ],
    process: [
      {
        title: "Requirements and modelling",
        body: "Workshops, process mapping and a written specification define the domain before any interface is drawn.",
      },
      {
        title: "Architecture and prototype",
        body: "Technical architecture, data model and a clickable prototype validate the approach early.",
      },
      {
        title: "Iterative build",
        body: "Features are delivered in vertical slices, each one demonstrable and reviewable in a working environment.",
      },
      {
        title: "Hardening and handover",
        body: "Performance, security, accessibility and documentation are completed, then a guided handover with your team.",
      },
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Zod", "Playwright"],
    deliverables: [
      "Written specification and data model",
      "Working prototype for key journeys",
      "Production application with tests",
      "Admin tooling for content and settings",
      "Architecture notes and handover session",
    ],
    faqs: [
      {
        question: "Is custom development always more expensive?",
        answer:
          "In the first year, sometimes. Over three years, a custom build can be cheaper than platform licences, plugin subscriptions and the maintenance that accumulates around a heavily customised theme. We will model both options honestly.",
      },
      {
        question: "Can you work with our existing team?",
        answer:
          "Yes. We can lead the build, collaborate with in-house developers or take on a defined module. Ways of working are agreed before the first sprint.",
      },
      {
        question: "What happens if we need changes later?",
        answer:
          "Content and configuration are editable, and the codebase follows standard conventions. Any competent Next.js team can extend it; you are not dependent on us.",
      },
    ],
    relatedProjects: ["vector-launch", "cobalt-dashboard"],
  },
  {
    slug: "corporate-website-development",
    number: "06",
    title: "Corporate Website Development",
    shortTitle: "Corporate Websites",
    category: "Core web solutions",
    tagline: "One platform for many teams, markets and audiences.",
    description:
      "Corporate websites carry more weight than marketing sites: investor information, careers, governance, regional entities and internal stakeholders all share one system. We build platforms that remain coherent as the organisation changes, with structured content, permission-aware editing, consistent design governance and infrastructure that can pass a security review.",
    accent: "deep-green",
    icon: "shield",
    problems: [
      "Every department publishes in its own style, so the brand fragments.",
      "Regional sites duplicate content and contradict each other.",
      "Publishing requires a developer, so updates queue up and go stale.",
      "Security and procurement reviews block launch because the stack is opaque.",
    ],
    features: [
      {
        title: "Content governance",
        body: "Defined content types, fields and approval paths so multiple teams publish without breaking the design system.",
      },
      {
        title: "Multi-market structure",
        body: "Locale-aware routing, regional content variants and shared components that keep entities consistent.",
      },
      {
        title: "Role-based editing",
        body: "Permissions that let regional teams manage their own pages while central teams control structure and brand.",
      },
      {
        title: "Investor and careers sections",
        body: "Structured document publishing, announcements and job listings with clean archive and filtering behaviour.",
      },
      {
        title: "Security posture",
        body: "Hardened headers, server-side validation, audit-friendly logging and dependency policies suitable for procurement review.",
      },
      {
        title: "Scalable delivery",
        body: "Static generation with revalidation for content pages and careful caching so traffic spikes do not degrade the site.",
      },
    ],
    benefits: [
      {
        title: "Brand consistency at scale",
        body: "A governed design system keeps hundreds of pages visually and editorially aligned.",
      },
      {
        title: "Faster publishing",
        body: "Teams publish within defined structures, so the site stays current without engineering bottlenecks.",
      },
      {
        title: "Reduced compliance risk",
        body: "Accessible templates, consent-aware analytics and documented data handling make audits less painful.",
      },
      {
        title: "Predictable operating cost",
        body: "Static delivery and caching keep infrastructure costs flat as content volume grows.",
      },
    ],
    process: [
      {
        title: "Stakeholder mapping",
        body: "We identify every publishing team, audience and approval requirement before proposing structure.",
      },
      {
        title: "System design",
        body: "Content models, governance rules and a component library are designed and reviewed with each stakeholder group.",
      },
      {
        title: "Phased delivery",
        body: "Core corporate pages ship first, followed by regional, investor and careers sections in agreed phases.",
      },
      {
        title: "Adoption and support",
        body: "Editor training, documentation and a support window ensure teams actually use the system as designed.",
      },
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Payload CMS", "Tailwind CSS", "Docker"],
    deliverables: [
      "Governance and content model documentation",
      "Component library and brand guardrails",
      "Multi-market routing and regional controls",
      "Editor roles and training materials",
      "Security and compliance summary",
    ],
    faqs: [
      {
        question: "Can different teams manage their own sections?",
        answer:
          "Yes. Roles and permissions are scoped to sections and content types, so regional or departmental editors can publish within the structures the central team defines.",
      },
      {
        question: "Do you support multiple languages?",
        answer:
          "The architecture separates routing and UI strings from content, so additional languages can be activated without refactoring components. Translation content is managed per locale.",
      },
      {
        question: "How do you handle legacy content?",
        answer:
          "We audit existing pages, keep what earns traffic, rewrite what is unclear, archive what is obsolete and redirect retired URLs so no inbound link breaks.",
      },
    ],
    relatedProjects: ["northfield-capital", "meridian-consulting"],
  },
];
