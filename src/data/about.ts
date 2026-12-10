import type { AccentKey } from "@/data/site";

export type AboutBlock =
  | { kind: "prose"; heading?: string; paragraphs: string[] }
  | {
      kind: "pillars";
      heading?: string;
      intro?: string;
      items: { title: string; body: string; icon: string }[];
    }
  | { kind: "steps"; heading?: string; intro?: string; items: { title: string; body: string }[] }
  | { kind: "checks"; heading?: string; intro?: string; items: string[]; note?: string }
  | {
      kind: "timeline";
      heading?: string;
      intro?: string;
      items: { phase: string; title: string; body: string }[];
    }
  | { kind: "quote"; text: string; attribution?: string };

export interface AboutPage {
  slug: string;
  number: string;
  title: string;
  eyebrow: string;
  headline: string;
  lead: string;
  accent: AccentKey;
  heroVariant: "editorial" | "statement" | "split" | "grid";
  stats: { value: string; label: string }[];
  blocks: AboutBlock[];
  cta: { title: string; body: string; label: string; href: string };
}

export const aboutPages: AboutPage[] = [
  {
    slug: "our-story",
    number: "01",
    title: "Our Story",
    eyebrow: "About Clotab",
    headline: "We build the web we would want to use ourselves.",
    lead:
      "Clotab began with a frustration that most business websites are built to be shipped rather than to be used. We set out to change that ratio — one deliberate project at a time.",
    accent: "green",
    heroVariant: "editorial",
    stats: [
      { value: "12", label: "Specialist service lines" },
      { value: "7", label: "Stage delivery process" },
      { value: "1", label: "Senior team from brief to launch" },
    ],
    blocks: [
      {
        kind: "prose",
        heading: "Why Clotab exists",
        paragraphs: [
          "The web has become the first place a company is judged. Before anyone reads a proposal, replies to an email or walks into an office, they have already formed an opinion from a website. That opinion is built in seconds, from typography, loading speed, clarity of language and the confidence of the design. And yet a remarkable amount of the web is still assembled from templates, patched together with plugins and left to age quietly in the corner of a hosting account.",
          "Clotab was created to work on the other side of that gap. We are an international website development company that treats a website as a piece of business infrastructure: something that has to load quickly on a mid-range phone, explain a complex offer without confusion, remain accessible to every visitor, and still be maintainable three years after launch.",
          "We do not believe quality requires spectacle. The sites we admire most are calm, structured and unusually clear. That is the standard we design against — restraint, precision and a level of polish that is felt before it is noticed.",
        ],
      },
      {
        kind: "pillars",
        heading: "What shaped the studio",
        intro:
          "Three convictions have guided Clotab since the first engagement and continue to decide how work is scoped, built and delivered.",
        items: [
          {
            title: "Design is a business discipline",
            body: "Visual decisions carry commercial consequences. A clearer hierarchy shortens the path to an enquiry; a faster page keeps a visitor who would otherwise leave. We treat both as measurable outcomes rather than taste.",
            icon: "compass",
          },
          {
            title: "Engineering is part of the design",
            body: "A layout that cannot survive a slow connection is not finished. Performance, accessibility and semantic structure are designed into the build from the first component, not added at the end.",
            icon: "cpu",
          },
          {
            title: "Ownership, not dependency",
            body: "Clients should never be trapped by their agency. We document what we build, keep the content editable and hand over a codebase that any competent developer can extend.",
            icon: "handshake",
          },
        ],
      },
      {
        kind: "prose",
        heading: "The journey so far",
        paragraphs: [
          "Clotab has grown by concentrating on the work rather than on volume. Each new service line — from e-commerce and corporate platforms to education, personal brands and custom web applications — was added because clients needed it and because we could deliver it to the same standard as everything else. That is why our service directory is narrow and specific: twelve web disciplines, no general marketing promises.",
          "The same principle applies to people. We work as a small senior team that stays on a project from discovery to launch, rather than passing work through layers of handover. It keeps judgement close to the build, and it keeps the client talking to the people who are actually making decisions.",
          "What has not changed is the measure we use for success. A project is finished when the site is fast, the content is honest, the interface is usable by keyboard and screen reader, and the client can update it without calling us for permission.",
        ],
      },
      {
        kind: "quote",
        text: "A website is not a brochure that happens to be online. It is the most consistent, most available and usually least supervised representative a company has.",
      },
    ],
    cta: {
      title: "See how the story continues in the work.",
      body: "Every project page documents the challenge, the engineering decisions and the outcome — including where a project is a demonstration concept rather than a delivered client engagement.",
      label: "Explore our work",
      href: "/work",
    },
  },
  {
    slug: "our-mission",
    number: "02",
    title: "Our Mission",
    eyebrow: "About Clotab",
    headline: "Make every digital product we touch measurably better than what came before it.",
    lead:
      "Our mission is deliberately practical. We exist to replace slow, unclear, fragile websites with digital experiences that are fast, legible, accessible and built to last.",
    accent: "deep-green",
    heroVariant: "statement",
    stats: [
      { value: "100%", label: "Client-owned code and content" },
      { value: "AA", label: "Accessibility target on every build" },
      { value: "0", label: "Template resales" },
    ],
    blocks: [
      {
        kind: "prose",
        heading: "What we are trying to achieve",
        paragraphs: [
          "Clotab's mission is to deliver digital work that improves the business it was commissioned for. That sentence sounds simple, but it rules out a great deal of what the industry normally sells: redesigns with no measurable intent, sites that look impressive in a case study and collapse under real traffic, or platforms so bespoke that the client cannot change a headline without a support ticket.",
          "For every engagement we ask the same three questions before any design work begins. What decision is this website meant to influence? What does the visitor need to believe in order to act? And what would make this experience fail for someone with a slow connection, an older device or a screen reader? The answers become the brief, the design rationale and the acceptance criteria.",
          "That is why we talk about measurably better rather than simply better. Better means a shorter path to contact, a clearer product explanation, a page that loads in a fraction of the previous time, a form that no longer loses submissions, or a content workflow that a marketing team can run without engineering support.",
        ],
      },
      {
        kind: "checks",
        heading: "The commitments behind the mission",
        intro:
          "These are not aspirations. They are conditions we apply to every project before it is considered complete.",
        items: [
          "Every page is tested at mobile, tablet and desktop widths with no horizontal overflow.",
          "Every interactive element works by keyboard and announces its state to assistive technology.",
          "Every image is served in a modern format at a sensible size, never a full-resolution upload.",
          "Every form validates on both the client and the server, with no false success messages.",
          "Every internal link resolves, and every external link has a real destination.",
          "Every deployment ships with security headers, caching policy and a documented rollback path.",
        ],
        note:
          "Where a requirement cannot be met — for example, a live client URL that has not been supplied — we label the gap explicitly instead of filling it with invented content.",
      },
      {
        kind: "pillars",
        heading: "How the mission changes the work",
        items: [
          {
            title: "For clients",
            body: "You receive a site you understand, can maintain and can measure. Documentation, environment templates and deployment notes are part of the deliverable, not an optional extra.",
            icon: "badge",
          },
          {
            title: "For visitors",
            body: "People who arrive on a slow phone get the same content, in the same order, with the same clarity as someone on a fast desktop. Accessibility is designed in, not retrofitted.",
            icon: "users",
          },
          {
            title: "For the web",
            body: "We keep pages light, avoid unnecessary third-party scripts and respect consent. A website that tracks without permission is a liability, not a feature.",
            icon: "shield",
          },
        ],
      },
    ],
    cta: {
      title: "Have a project that deserves this level of care?",
      body: "Tell us what the website needs to achieve and we will tell you honestly whether we are the right team to build it.",
      label: "Start a project",
      href: "/contact",
    },
  },
  {
    slug: "our-vision",
    number: "03",
    title: "Our Vision",
    eyebrow: "About Clotab",
    headline: "A web that respects attention, works on every screen and belongs to the business that commissioned it.",
    lead:
      "We want Clotab's work to be recognisable for what it leaves out: no noise, no borrowed templates, no dark patterns, no dependence on the agency that built it.",
    accent: "cyan",
    heroVariant: "grid",
    stats: [
      { value: "3", label: "Disciplines in one team" },
      { value: "10", label: "About pages of thinking" },
      { value: "∞", label: "Room to extend the codebase" },
    ],
    blocks: [
      {
        kind: "prose",
        heading: "Where we think the web is going",
        paragraphs: [
          "The next decade of the web will be decided by subtraction. Audiences are saturated with interfaces that compete for attention, and the businesses that earn trust will be the ones whose digital products feel calm, quick and honest. Speed will become a brand attribute rather than a technical detail. Accessibility will move from an afterthought to a procurement requirement in more markets. And content will be judged by whether it answers a question, not by how much of it exists.",
          "Clotab's vision is to be the studio that businesses call when they want to be on the right side of that shift. Not the largest, and not the cheapest — the one whose work is still performing years later, whose code is still maintainable, and whose design decisions still make sense to a new marketing director.",
        ],
      },
      {
        kind: "pillars",
        heading: "Four things we are building toward",
        items: [
          {
            title: "Interfaces that stay quiet",
            body: "Motion with a purpose, typography with a hierarchy, and no effect that exists purely to demonstrate that an effect is possible.",
            icon: "layers",
          },
          {
            title: "Performance as default",
            body: "Static rendering, image optimisation and careful JavaScript budgets so that a page is useful before it is fully interactive.",
            icon: "gauge",
          },
          {
            title: "Global readiness",
            body: "Structured content, clean string separation and locale-aware formatting so that a second language is a configuration change, not a rebuild.",
            icon: "globe",
          },
          {
            title: "Longevity",
            body: "Documented, typed, conventional architecture that outlives the fashion it was built in and the team that built it.",
            icon: "gem",
          },
        ],
      },
      {
        kind: "prose",
        heading: "What success looks like",
        paragraphs: [
          "Success, for us, is a client who returns two years later asking for an extension rather than a rebuild — because the foundation was sound. It is a marketing team publishing new pages without a developer. It is a site that passes a technical audit, ranks for the questions it answers, and converts the visitors it attracts without pressure tactics.",
          "We measure that vision in small, concrete ways: a Lighthouse performance score we are willing to publish, a documented accessibility pass, a content model that survives restructuring, and a handover document that a new developer can follow on their first morning.",
        ],
      },
    ],
    cta: {
      title: "Build something that is still working in five years.",
      body: "We scope projects around longevity: typed content, documented systems and infrastructure you control.",
      label: "Talk to us about your roadmap",
      href: "/contact",
    },
  },
  {
    slug: "our-values",
    number: "04",
    title: "Our Values",
    eyebrow: "About Clotab",
    headline: "Seven commitments we are willing to be judged by.",
    lead:
      "Values are only useful when they change behaviour. Each of these decides how we scope work, what we refuse and how we communicate when a project becomes difficult.",
    accent: "violet",
    heroVariant: "split",
    stats: [
      { value: "07", label: "Core values" },
      { value: "AA", label: "Minimum accessibility bar" },
      { value: "24h", label: "Standard response window" },
    ],
    blocks: [
      {
        kind: "pillars",
        heading: "The seven values",
        items: [
          {
            title: "Innovation",
            body: "We adopt new technology when it solves a real problem, not because it is new. Every technique we introduce has to improve speed, clarity or maintainability in a way we can explain to a client.",
            icon: "lightbulb",
          },
          {
            title: "Integrity",
            body: "We scope honestly, price transparently and say no when a request would harm the product. If we make a mistake, we report it before the client discovers it.",
            icon: "shield",
          },
          {
            title: "Quality",
            body: "Quality is a checklist, not a feeling: build passes, types are strict, layouts hold at every breakpoint, copy is proofread and forms behave under failure.",
            icon: "badge",
          },
          {
            title: "Creativity",
            body: "Originality shows in composition, pacing and detail — not in decoration. The best creative decision is often the one that removes something from the page.",
            icon: "pen",
          },
          {
            title: "Collaboration",
            body: "We work with clients, not around them. Decisions are documented, feedback is welcome at every stage and the people who make the work are the people you talk to.",
            icon: "users",
          },
          {
            title: "Reliability",
            body: "Deadlines are commitments. When a dependency shifts, you hear it from us early, with options and a revised plan rather than a surprise at launch.",
            icon: "handshake",
          },
          {
            title: "Customer satisfaction",
            body: "A project ends when the client can run the product confidently. Training, documentation and a support path are part of delivery, not a separate contract.",
            icon: "target",
          },
        ],
      },
      {
        kind: "quote",
        text: "If a value never costs us something, it is not a value. It is a slogan.",
      },
      {
        kind: "checks",
        heading: "What these values rule out",
        intro:
          "There are working practices we simply do not take on, even when a client asks for them.",
        items: [
          "Publishing testimonials or client logos we cannot verify and attribute.",
          "Presenting demonstration concepts as delivered client engagements.",
          "Dark patterns that hide costs, manufacture urgency or obstruct cancellation.",
          "Tracking pixels and analytics that load before consent is given.",
          "Handing over a site without documentation, or locking content behind the agency.",
        ],
      },
    ],
    cta: {
      title: "Work with a team whose standards are visible.",
      body: "Our process page documents exactly how a project runs, what we need from you and what you receive at each stage.",
      label: "Read our process",
      href: "/about/our-process",
    },
  },
  {
    slug: "our-goals",
    number: "05",
    title: "Our Goals",
    eyebrow: "About Clotab",
    headline: "Ambition, expressed as standards rather than slogans.",
    lead:
      "We set goals we can verify. They concern the quality of what we ship, the speed at which we respond and the independence our clients keep after launch.",
    accent: "orange",
    heroVariant: "editorial",
    stats: [
      { value: "90+", label: "Lighthouse performance target" },
      { value: "44px", label: "Minimum touch target" },
      { value: "100%", label: "Internal links verified" },
    ],
    blocks: [
      {
        kind: "prose",
        heading: "Engineering goals",
        paragraphs: [
          "Our technical goals are deliberately unglamorous. We want every production build to pass a strict type check, to compile without warnings we have ignored, and to ship a JavaScript payload we would be comfortable downloading on a mobile connection in a market where data is expensive. We aim for outstanding Lighthouse scores not because the number is a trophy, but because most of what produces it — compressed images, minimal scripts, semantic markup, caching — also produces a better experience.",
          "Beyond the build, we want the codebase to be legible to a developer who has never seen it. That means consistent naming, typed data models, no clever abstractions without a comment, and a README that explains how to run, test and deploy the project without asking us.",
        ],
      },
      {
        kind: "steps",
        heading: "Delivery goals, stage by stage",
        items: [
          {
            title: "Before design",
            body: "Every project begins with written acceptance criteria: what the site must achieve, who it serves and how success will be judged.",
          },
          {
            title: "During design",
            body: "Layouts are reviewed against content and accessibility at mobile width first, so that the hardest case is solved before the easiest.",
          },
          {
            title: "During build",
            body: "Components are built once and reused, content stays in typed data modules, and no page is duplicated from another page's markup.",
          },
          {
            title: "Before launch",
            body: "Routes, forms, links, metadata, security headers and performance budgets are verified as a checklist, with evidence recorded.",
          },
          {
            title: "After launch",
            body: "Monitoring, backups and a documented support window are in place so that the first month is not a discovery exercise.",
          },
        ],
      },
      {
        kind: "pillars",
        heading: "Client goals",
        items: [
          {
            title: "Independence",
            body: "Clients leave with the source, the content model and the credentials. Nothing about the site depends on Clotab remaining available.",
            icon: "handshake",
          },
          {
            title: "Clarity of reporting",
            body: "Progress updates describe what changed, what is blocked and what happens next — in plain language, without inflated status language.",
            icon: "chart",
          },
          {
            title: "Long-term partnership",
            body: "We would rather maintain one client site for five years than start five projects we cannot support. Retention is a quality signal.",
            icon: "users",
          },
        ],
      },
    ],
    cta: {
      title: "Want the detail behind these goals?",
      body: "Our expertise page explains the technical practices that make these standards achievable on real projects.",
      label: "Explore our expertise",
      href: "/about/our-expertise",
    },
  },
  {
    slug: "why-choose-us",
    number: "06",
    title: "Why Choose Us",
    eyebrow: "About Clotab",
    headline: "The difference between a website that exists and one that performs.",
    lead:
      "Most agencies can make a site that looks acceptable in a screenshot. Fewer can make one that stays fast, accessible and maintainable once real content and real traffic arrive.",
    accent: "pink",
    heroVariant: "split",
    stats: [
      { value: "12", label: "Web-specific services" },
      { value: "6", label: "Engineering checkpoints" },
      { value: "0", label: "Dead buttons shipped" },
    ],
    blocks: [
      {
        kind: "prose",
        heading: "What you actually get",
        paragraphs: [
          "A Clotab engagement is not a template with your logo applied. The information architecture is derived from your business, the visual system is built for your content, and the technical foundation is chosen to suit the way you operate. That is why two Clotab sites never look alike — and why either can be extended years later without a rebuild.",
          "We also bring the discipline of a product team to a marketing deliverable. Requirements are written down. Risk is raised early. Content gaps are named instead of quietly filled with placeholder text. When something cannot be verified — a client logo, a testimonial, a live project URL — it is labelled as pending rather than invented.",
        ],
      },
      {
        kind: "pillars",
        heading: "Six reasons clients stay",
        items: [
          {
            title: "Senior people, start to finish",
            body: "The people who understand your brief are the people who design and build it. No handover to a junior team after the pitch.",
            icon: "users",
          },
          {
            title: "Performance built in",
            body: "Static rendering, image optimisation and a strict JavaScript budget mean the site is fast on the devices your audience actually uses.",
            icon: "gauge",
          },
          {
            title: "Accessibility as standard",
            body: "Keyboard navigation, visible focus, sufficient contrast and semantic structure are part of acceptance, not a paid add-on.",
            icon: "shield",
          },
          {
            title: "Content you can edit",
            body: "Typed data modules and documented fields keep content maintainable by non-developers, with no proprietary page builder required.",
            icon: "blocks",
          },
          {
            title: "Honest scope",
            body: "We quote what the work needs. Where budget is limited, we say which parts matter most and what can wait for a second phase.",
            icon: "handshake",
          },
          {
            title: "Support after launch",
            body: "A structured handover, monitoring and a maintenance option that improves the site rather than merely keeping it online.",
            icon: "rocket",
          },
        ],
      },
      {
        kind: "checks",
        heading: "The questions we expect from a serious buyer",
        intro:
          "If you are comparing studios, these are the questions that separate a durable build from an expensive one.",
        items: [
          "Who actually does the work, and will they still be on the project at launch?",
          "How is performance measured, and what happens on a mid-range Android phone?",
          "Who owns the code, the content and the hosting account after delivery?",
          "How will the site be maintained, monitored and backed up?",
          "What happens to search rankings during a redesign?",
          "How are third-party scripts, cookies and consent handled?",
        ],
      },
    ],
    cta: {
      title: "Compare us against your current build.",
      body: "Send us the URL and we will tell you, honestly, what we would change first and why.",
      label: "Request a review",
      href: "/contact",
    },
  },
  {
    slug: "our-expertise",
    number: "07",
    title: "Our Expertise",
    eyebrow: "About Clotab",
    headline: "Deep craft across design, engineering, performance and integration.",
    lead:
      "Clotab is deliberately narrow: we build websites and web applications, and nothing else. That focus is why our technical judgement is reliable across twelve different kinds of project.",
    accent: "green",
    heroVariant: "grid",
    stats: [
      { value: "5", label: "Core disciplines" },
      { value: "12", label: "Service specialisations" },
      { value: "AA", label: "WCAG target" },
    ],
    blocks: [
      {
        kind: "prose",
        heading: "Design and interface",
        paragraphs: [
          "Our design practice covers brand systems for the screen, editorial layout, component design and interaction. We start with typography and hierarchy because those two decisions carry most of the clarity in a page. Spacing, colour and motion are then used to support comprehension rather than decorate it. Every layout is designed with real content structure in mind, which is why ours survive when the copy changes.",
        ],
      },
      {
        kind: "steps",
        heading: "Engineering, layer by layer",
        items: [
          {
            title: "Application layer",
            body: "React and Next.js using the App Router, server components for static content, client components only where interaction requires them, and TypeScript in strict mode throughout.",
          },
          {
            title: "Content layer",
            body: "Typed data modules that separate copy from presentation, so pages can be rewritten, translated or extended without touching layout code.",
          },
          {
            title: "Server layer",
            body: "Route handlers and server actions with schemas validated on the server, rate limiting, sanitisation and explicit failure states.",
          },
          {
            title: "Data layer",
            body: "Postgres with Prisma or Drizzle when persistence is needed, with migrations, indexes and a documented schema rather than an ad-hoc database.",
          },
          {
            title: "Integration layer",
            body: "Transactional email, CRM webhooks, payment providers, analytics and consent tooling — each isolated behind a small, replaceable adapter.",
          },
          {
            title: "Delivery layer",
            body: "CI checks, production builds, security headers, caching policy, image pipelines and deployment runbooks.",
          },
        ],
      },
      {
        kind: "checks",
        heading: "Technical practices we apply by default",
        items: [
          "Static generation with incremental revalidation for content pages.",
          "Responsive images in AVIF and WebP with explicit dimensions to prevent layout shift.",
          "Font loading through the framework's optimiser to avoid flash and shift.",
          "Semantic landmarks, logical heading order and labelled form controls.",
          "Centralised metadata, canonical URLs, Open Graph and structured data.",
          "Environment validation on the server, with secrets never exposed to the client.",
        ],
      },
      {
        kind: "quote",
        text: "Expertise is not knowing every framework. It is knowing which parts of a system carry the risk, and designing so that they fail loudly and recover easily.",
      },
    ],
    cta: {
      title: "Need a technical opinion before you commit?",
      body: "We can review an existing build, estimate a migration or help you decide between custom development and a platform.",
      label: "Book a technical conversation",
      href: "/contact",
    },
  },
  {
    slug: "our-approach",
    number: "08",
    title: "Our Approach",
    eyebrow: "About Clotab",
    headline: "Clarity first, complexity handled quietly.",
    lead:
      "Complex requirements do not need complicated websites. Our approach is to understand the business deeply, reduce it to a clear structure, then engineer it so the complexity stays invisible.",
    accent: "cyan",
    heroVariant: "editorial",
    stats: [
      { value: "03", label: "Approach phases" },
      { value: "60-75", label: "Character line length" },
      { value: "1", label: "Design system per site" },
    ],
    blocks: [
      {
        kind: "prose",
        heading: "Understanding before drawing",
        paragraphs: [
          "We begin with the operating reality of the business: how enquiries arrive, who handles them, which pages already earn traffic, which products carry margin, and what customers ask before they buy. This is not a discovery workshop for its own sake. It is how we decide what the website must do, which is a different question from what it should look like.",
          "Findings are written into a short, readable brief: audiences, primary journeys, content requirements, constraints and success measures. The brief is the reference point for every later decision, and it is shared with the client so that disagreements surface early, when they are cheap to resolve.",
        ],
      },
      {
        kind: "pillars",
        heading: "The three principles behind the work",
        items: [
          {
            title: "Structure before style",
            body: "We map the content and journeys first. A beautiful layout imposed on unclear structure will always need to be rebuilt. A clear structure can be styled confidently.",
            icon: "route",
          },
          {
            title: "Design with real content",
            body: "Headlines, product names, prices and long descriptions go into the design as early as possible. Placeholder copy hides the problems that appear at launch.",
            icon: "pen",
          },
          {
            title: "Build the smallest robust system",
            body: "We implement what the brief requires, in a way that can grow. No speculative features, no unused abstractions, no dependencies we cannot justify.",
            icon: "blocks",
          },
        ],
      },
      {
        kind: "prose",
        heading: "Managing complexity",
        paragraphs: [
          "Most projects are complicated by three things: too many stakeholders making design decisions in isolation, content that does not exist yet, and integrations whose behaviour is unknown. We plan for all three. Design decisions are reviewed in a single feedback loop with a stated decision-maker. Content gaps are tracked as open items with named owners. Integrations are prototyped against the real provider before they are promised in a timeline.",
          "The result is a project with fewer surprises. Clients see the structure early, review pages as they are built, and know exactly which items remain open. When something changes — and something always changes — the change is assessed against the brief rather than absorbed silently into the schedule.",
        ],
      },
    ],
    cta: {
      title: "See the approach applied end to end.",
      body: "Our process page walks through the seven stages of a Clotab engagement, from first conversation to post-launch care.",
      label: "View our process",
      href: "/about/our-process",
    },
  },
  {
    slug: "our-process",
    number: "09",
    title: "Our Process",
    eyebrow: "About Clotab",
    headline: "A predictable path from ambiguity to a shipped product.",
    lead:
      "Seven stages, each with a defined output. You always know what is being decided, what is expected from you and what you receive at the end of the stage.",
    accent: "violet",
    heroVariant: "split",
    stats: [
      { value: "07", label: "Defined stages" },
      { value: "04", label: "Client review points" },
      { value: "30d", label: "Post-launch care window" },
    ],
    blocks: [
      {
        kind: "timeline",
        heading: "The seven stages",
        intro:
          "Timelines vary with scope, but the sequence does not. Each stage ends with something you can review and approve.",
        items: [
          {
            phase: "01",
            title: "Discovery",
            body: "We interview stakeholders, review analytics and existing content, audit competitors and document the audiences, journeys and constraints. Output: an agreed brief with acceptance criteria.",
          },
          {
            phase: "02",
            title: "Planning",
            body: "Information architecture, sitemap, page-level content plan, technical architecture, integrations and a phased delivery schedule. Output: a signed scope and build plan.",
          },
          {
            phase: "03",
            title: "UI/UX design",
            body: "Wireframes for structure, then high-fidelity design of key templates in a reusable system of type, colour, spacing and components. Output: approved designs and a component inventory.",
          },
          {
            phase: "04",
            title: "Development",
            body: "Component build, page assembly, content entry, integration and accessibility implementation, with review builds shared as pages complete. Output: a functioning staging site.",
          },
          {
            phase: "05",
            title: "Testing",
            body: "Cross-browser and device checks, keyboard and screen-reader passes, form and failure-path testing, performance profiling and a full link and metadata audit. Output: a QA report with fixes closed.",
          },
          {
            phase: "06",
            title: "Launch",
            body: "Production build, DNS and hosting configuration, redirects, analytics with consent, search console submission, monitoring and a documented rollback. Output: a live site and a launch record.",
          },
          {
            phase: "07",
            title: "Maintenance",
            body: "Updates, backups, uptime monitoring, security patching and a monthly improvement cycle based on real usage data. Output: a supported, improving product.",
          },
        ],
      },
      {
        kind: "checks",
        heading: "What we need from you",
        items: [
          "One decision-maker who can approve design and scope.",
          "Access to existing analytics, hosting and domain records.",
          "Real content or a named owner for each content area.",
          "Feedback consolidated per review round, within an agreed window.",
          "A launch window that allows a day of post-deployment verification.",
        ],
      },
      {
        kind: "prose",
        heading: "How we communicate",
        paragraphs: [
          "Every project has a single point of contact and a weekly written update covering progress, decisions, blockers and next steps. Review rounds are numbered, feedback is consolidated, and nothing is marked complete until it has been verified in the build. If a deadline is at risk, it is raised at the point it becomes likely, not at the point it becomes certain.",
        ],
      },
    ],
    cta: {
      title: "Ready to start at stage one?",
      body: "Discovery begins with a conversation about what the website needs to achieve. There is no charge for that first discussion.",
      label: "Book discovery",
      href: "/contact",
    },
  },
  {
    slug: "meet-our-team",
    number: "10",
    title: "Meet Our Team",
    eyebrow: "About Clotab",
    headline: "The disciplines behind the work.",
    lead:
      "Clotab is a small senior team supported by a network of specialists. We publish profiles only for people who have agreed to be listed, so this page currently describes the roles that deliver your project rather than naming individuals.",
    accent: "orange",
    heroVariant: "grid",
    stats: [
      { value: "04", label: "Core disciplines" },
      { value: "1", label: "Point of contact" },
      { value: "0", label: "Invented profiles" },
    ],
    blocks: [
      {
        kind: "prose",
        heading: "An honest note about this page",
        paragraphs: [
          "Many agency team pages are assembled from stock portraits and invented biographies. We are not willing to do that. Until a colleague has reviewed and approved their own profile, photograph and title, the entry stays as a labelled placeholder you can fill in.",
          "What we can describe accurately is the structure of the team that works on a Clotab project, and the responsibilities each discipline owns. That is what follows.",
        ],
      },
      {
        kind: "pillars",
        heading: "Roles that deliver your project",
        items: [
          {
            title: "Creative direction & brand",
            body: "Owns the visual concept, typography, colour system and the consistency of the design language across every page and state.",
            icon: "compass",
          },
          {
            title: "UI/UX design",
            body: "Translates the brief into structure, wireframes and production-ready interfaces, including responsive behaviour, empty states and error states.",
            icon: "pen",
          },
          {
            title: "Frontend engineering",
            body: "Builds the component system, pages, motion and accessibility, with performance budgets and strict typing enforced in review.",
            icon: "cpu",
          },
          {
            title: "Backend & integration",
            body: "Owns server logic, validation, persistence, email delivery, rate limiting, security headers and third-party integrations.",
            icon: "workflow",
          },
        ],
      },
      {
        kind: "checks",
        heading: "How to join the network",
        intro:
          "We work with a small number of independent designers and engineers on a project basis.",
        items: [
          "A portfolio of shipped work with an explanation of your specific contribution.",
          "Demonstrated judgement about accessibility and performance, not only visual style.",
          "Availability for a defined project window and willingness to use our review process.",
        ],
        note:
          "Write to clotabbd@gmail.com with a short note and two or three relevant projects. We reply to every application, even when there is no current opening.",
      },
    ],
    cta: {
      title: "Want to know who you would be working with?",
      body: "Ask on the first call. We will tell you exactly which people would be assigned to your project and what they have built.",
      label: "Start a conversation",
      href: "/contact",
    },
  },
];

export const aboutSlugs = aboutPages.map((page) => page.slug);

export function getAboutPage(slug: string): AboutPage | undefined {
  return aboutPages.find((page) => page.slug === slug);
}
