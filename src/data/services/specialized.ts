import type { ServicePage } from "./types";

/** Specialized & lifecycle web solutions — services seven to twelve. */
export const specializedServices: ServicePage[] = [
  {
    slug: "educational-website-development",
    number: "07",
    title: "Educational Website Development",
    shortTitle: "Educational Websites",
    category: "Specialized & lifecycle",
    tagline: "Clear information for students, parents and institutions.",
    description:
      "Education websites serve several audiences with different questions at the same time: prospective students, parents, faculty, alumni and regulators. We build structures that answer each of them without turning the site into a directory. Course catalogues stay structured and filterable, admissions journeys are short and unambiguous, and institution pages carry the accreditation and policy detail that families look for before they apply.",
    accent: "cyan",
    icon: "users",
    problems: [
      "Course and programme information is buried in PDFs that are out of date.",
      "Admissions steps are unclear, so families email questions the site should answer.",
      "Multiple campuses or faculties publish inconsistent details.",
      "Accessibility failures exclude students who rely on assistive technology.",
    ],
    features: [
      {
        title: "Course and programme catalogue",
        body: "Structured records for level, duration, fees, entry requirements and intakes, with filters that stay accurate as offerings change.",
      },
      {
        title: "Admissions journey",
        body: "A step-by-step application path with timelines, document checklists and status explanations in plain language.",
      },
      {
        title: "Institution and faculty pages",
        body: "Consistent templates for departments, staff, facilities and accreditation, each editable by the responsible team.",
      },
      {
        title: "Events and news",
        body: "Dated content with archiving rules so past events do not clutter current information.",
      },
      {
        title: "Accessible learning content",
        body: "Captioned media, readable structures and keyboard-accessible interactions that meet WCAG 2.1 AA.",
      },
      {
        title: "Enquiry routing",
        body: "Course-specific enquiries sent to the right department with the context already attached.",
      },
    ],
    benefits: [
      {
        title: "Fewer repetitive enquiries",
        body: "Structured, current answers reduce the admissions inbox to genuine conversations.",
      },
      {
        title: "Wider reach",
        body: "Accessible, fast pages work for applicants on modest devices and slow connections.",
      },
      {
        title: "Easier updates",
        body: "Course records are edited as data, so changes propagate to listings, detail pages and search results at once.",
      },
      {
        title: "Stronger recruitment",
        body: "Clear programme detail and a short application path help prospective students commit sooner.",
      },
    ],
    process: [
      {
        title: "Programme audit",
        body: "We inventory every course, requirement and policy, identify gaps and agree ownership for each field.",
      },
      {
        title: "Structure and user testing",
        body: "Catalogue filters and admission steps are designed and tested with students and parents where possible.",
      },
      {
        title: "Build and migrate",
        body: "Content is migrated into structured records, with redirects for retired programme pages.",
      },
      {
        title: "Training and review",
        body: "Faculty and admissions teams are trained, and an accessibility review is completed before launch.",
      },
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Vercel"],
    deliverables: [
      "Programme and course content model",
      "Filterable catalogue and detail templates",
      "Admissions journey pages",
      "Accessibility conformance notes",
      "Editor training for faculty teams",
    ],
    faqs: [
      {
        question: "Can we import our existing course data?",
        answer:
          "Usually yes. We map your current spreadsheets or database export into the content model and clean inconsistencies during migration, with a review pass by your academic team.",
      },
      {
        question: "Do you support multiple campuses?",
        answer:
          "Yes. Locations are modelled as their own records and referenced by programmes, so each campus can present its own facilities without duplicating content.",
      },
      {
        question: "How accessible does the site need to be?",
        answer:
          "We build to WCAG 2.1 AA as a baseline, including keyboard operation, focus visibility, contrast and semantic structure. We can provide a conformance summary for procurement.",
      },
    ],
    relatedProjects: ["scholar-academy", "meridian-consulting"],
  },
  {
    slug: "personal-website-development",
    number: "08",
    title: "Personal Website Development",
    shortTitle: "Personal Websites",
    category: "Specialized & lifecycle",
    tagline: "A personal brand that reads as distinctly yours.",
    description:
      "A personal website is an argument about judgement. For consultants, founders, speakers, writers and independent professionals, it is the only place where the whole picture — work, point of view and availability — is presented without a platform's layout decisions. We build sites that carry a strong editorial voice, load quickly, and represent you accurately for years rather than for one launch.",
    accent: "violet",
    icon: "pen",
    problems: [
      "Social profiles flatten your work into someone else's template.",
      "The current site is a theme that no longer reflects your positioning.",
      "Writing and talks are scattered across platforms with no home.",
      "Enquiries arrive without context, wasting time on unqualified leads.",
    ],
    features: [
      {
        title: "Positioning statement",
        body: "A clear first screen that tells a visitor who you are, what you do and who you do it for, without a paragraph of self-description.",
      },
      {
        title: "Selected work",
        body: "A short, deliberate portfolio with context for each piece rather than an unedited archive.",
      },
      {
        title: "Writing and talks",
        body: "An owned home for articles, essays and speaking engagements, with structured metadata for search and sharing.",
      },
      {
        title: "Editorial design",
        body: "A typographic system built for long reading, with comfortable measure and deliberate pacing.",
      },
      {
        title: "Enquiry qualification",
        body: "A short form that asks what the project is, when it starts and what budget range applies.",
      },
      {
        title: "Simple ownership",
        body: "Content in plain files or a minimal CMS, so publishing a new article takes minutes without technical help.",
      },
    ],
    benefits: [
      {
        title: "Accurate positioning",
        body: "The site says what you want to be known for, rather than what an algorithm rewards.",
      },
      {
        title: "Better enquiries",
        body: "Qualification fields filter out mismatched requests before they reach your inbox.",
      },
      {
        title: "Longevity",
        body: "A simple, well-built site remains current long after social platforms change their rules.",
      },
      {
        title: "Owned audience",
        body: "Readers subscribe and return on your terms, not through an intermediary.",
      },
    ],
    process: [
      {
        title: "Positioning conversation",
        body: "We clarify your audience, the work you want more of and the impression the site must create.",
      },
      {
        title: "Content and voice",
        body: "Page structure and copy are drafted together to keep the writing consistent with the design.",
      },
      {
        title: "Design and build",
        body: "A focused set of pages is designed with a typographic system suited to reading and browsing work.",
      },
      {
        title: "Publish and maintain",
        body: "The site is deployed to your own domain with a simple publishing workflow and a short guide.",
      },
    ],
    technologies: ["Next.js", "TypeScript", "MDX", "Tailwind CSS", "Framer Motion", "Vercel"],
    deliverables: [
      "Positioning and page outline",
      "Editorial design system",
      "Work, writing and contact pages",
      "Simple publishing workflow",
      "Domain and deployment setup",
    ],
    faqs: [
      {
        question: "Do I need a CMS?",
        answer:
          "Only if you publish frequently. For occasional updates, content stored as structured files and edited in your code editor is simpler and more durable. We will recommend the lighter option.",
      },
      {
        question: "Can I migrate my existing articles?",
        answer:
          "Yes. We import posts, preserve publication dates and map old URLs to new ones so existing links and search rankings continue to work.",
      },
      {
        question: "How much writing do you do?",
        answer:
          "We draft page copy from your brief and edit it with you. Long-form articles remain yours; we provide structure and editorial feedback.",
      },
    ],
    relatedProjects: ["studio-fable", "lumen-photography"],
  },
  {
    slug: "website-redesign-modernization",
    number: "09",
    title: "Website Redesign & Modernization",
    shortTitle: "Redesign & Modernization",
    category: "Specialized & lifecycle",
    tagline: "Rebuild the foundation without losing what already works.",
    description:
      "Redesigns fail when they are treated as a visual refresh. The real work is deciding what to keep: the pages that earn traffic, the content that answers questions, the URLs that carry authority. We audit before we design, migrate carefully, and rebuild on a modern stack so the new site performs better than the old one on day one — not six months of fixes later.",
    accent: "orange",
    icon: "workflow",
    problems: [
      "The existing site is slow, insecure and difficult to update.",
      "Traffic dropped after a previous redesign and never recovered.",
      "Plugins and themes are out of date and block new features.",
      "Nobody can explain which pages actually matter commercially.",
    ],
    features: [
      {
        title: "Pre-redesign audit",
        body: "Analytics, search demand, backlinks, content quality and conversion paths reviewed before decisions are made.",
      },
      {
        title: "Content triage",
        body: "Every URL classified as keep, rewrite, merge, archive or redirect, with owners assigned.",
      },
      {
        title: "SEO-safe migration",
        body: "URL mapping, redirects, canonical handling, metadata preservation and post-launch monitoring.",
      },
      {
        title: "Modern architecture",
        body: "A rebuild on a maintained stack with static rendering, typed content and a component system.",
      },
      {
        title: "Design evolution",
        body: "Brand elements that work are retained; the information architecture and interaction are rebuilt around current needs.",
      },
      {
        title: "Measured outcome",
        body: "Baseline metrics captured before the change so improvement is demonstrable rather than asserted.",
      },
    ],
    benefits: [
      {
        title: "Protection of equity",
        body: "Careful redirects and content preservation keep hard-won rankings and inbound links intact.",
      },
      {
        title: "Immediate performance gain",
        body: "Modern rendering, optimised media and lean scripts typically produce a large improvement in load times.",
      },
      {
        title: "Reduced technical risk",
        body: "Outdated dependencies and vulnerable plugins are replaced rather than patched indefinitely.",
      },
      {
        title: "A maintainable future",
        body: "Your team gains a documented system to build on, instead of another legacy site to work around.",
      },
    ],
    process: [
      {
        title: "Audit and baseline",
        body: "We measure current performance, accessibility, SEO and conversion, and record it as the comparison point.",
      },
      {
        title: "Content and structure",
        body: "The sitemap is rebuilt from evidence, and every existing URL receives a disposition and target.",
      },
      {
        title: "Design and build",
        body: "The new system is designed and built in parallel with migration scripts and redirect mapping.",
      },
      {
        title: "Cutover and monitoring",
        body: "Launch is scheduled for low-traffic periods with rollback ready, then monitored daily for the first weeks.",
      },
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Cloudflare", "Vercel"],
    deliverables: [
      "Audit report with baseline metrics",
      "URL inventory and redirect map",
      "Rebuilt design and content system",
      "Migration scripts and QA checklist",
      "Post-launch monitoring report",
    ],
    faqs: [
      {
        question: "Will we lose search rankings?",
        answer:
          "Not if the migration is done properly. Rankings typically depend on the pages that earn links and answer queries; we preserve those URLs or redirect them at a one-to-one level and monitor closely after launch.",
      },
      {
        question: "Can you keep parts of the current site?",
        answer:
          "Yes. We often keep successful content, imagery and brand assets while replacing the architecture and the underlying code. The audit tells us which parts are load-bearing.",
      },
      {
        question: "How long does a redesign take?",
        answer:
          "It depends on content volume. A twenty-page corporate site typically takes eight to twelve weeks; a large catalogue with hundreds of URLs can take considerably longer, which is why the audit comes first.",
      },
    ],
    relatedProjects: ["northfield-capital", "harbor-outfitters"],
  },
  {
    slug: "website-maintenance-support",
    number: "10",
    title: "Website Maintenance & Support",
    shortTitle: "Maintenance & Support",
    category: "Specialized & lifecycle",
    tagline: "Continuous care, not emergency repairs.",
    description:
      "A website is software, and software needs attention. Maintenance covers the unglamorous work that keeps a site trustworthy: dependency updates, security patching, backups that are actually restorable, uptime and error monitoring, and a steady rhythm of small improvements based on real usage. Our plans are monthly and transparent, with a record of everything that changed and why.",
    accent: "green",
    icon: "shield",
    problems: [
      "Nobody knows if the backups work until they are needed.",
      "Minor issues accumulate because there is no scheduled time to fix them.",
      "Updates are applied blindly, occasionally breaking the site.",
      "There is no record of what changed, so problems cannot be traced.",
    ],
    features: [
      {
        title: "Proactive updates",
        body: "Dependencies and framework versions reviewed and applied on a schedule, tested in staging before production.",
      },
      {
        title: "Security monitoring",
        body: "Vulnerability alerts, header verification and prompt patching, with a documented response procedure.",
      },
      {
        title: "Backups and restore drills",
        body: "Automated backups plus a periodic restore test, because an untested backup is only a hope.",
      },
      {
        title: "Uptime and error tracking",
        body: "Availability monitoring and runtime error reporting, with alert thresholds that avoid noise.",
      },
      {
        title: "Content and feature support",
        body: "A monthly allowance for small content changes, new sections and fixes that do not justify a separate project.",
      },
      {
        title: "Performance review",
        body: "Periodic Lighthouse and Core Web Vitals checks, with recommendations ranked by impact.",
      },
    ],
    benefits: [
      {
        title: "Fewer surprises",
        body: "Scheduled work catches problems while they are small and cheap to resolve.",
      },
      {
        title: "Confidence in recovery",
        body: "Tested backups mean an incident is an inconvenience, not a catastrophe.",
      },
      {
        title: "Continuous improvement",
        body: "Small, regular enhancements keep the site aligned with the business instead of falling two years behind.",
      },
      {
        title: "Clear accountability",
        body: "A written monthly record of changes, incidents and recommendations.",
      },
    ],
    process: [
      {
        title: "Health assessment",
        body: "We review the current stack, dependencies, hosting, backups and monitoring before taking responsibility.",
      },
      {
        title: "Stabilise",
        body: "Immediate risks — exposed secrets, outdated packages, missing backups — are resolved first.",
      },
      {
        title: "Establish routine",
        body: "Update windows, monitoring alerts, backup verification and a monthly improvement queue are put in place.",
      },
      {
        title: "Report",
        body: "Each month you receive a short report: what changed, what was fixed, what is recommended next.",
      },
    ],
    technologies: ["Next.js", "Sentry", "UptimeRobot", "GitHub Actions", "Cloudflare", "Vercel"],
    deliverables: [
      "Health assessment and risk list",
      "Monitoring and alert configuration",
      "Backup and restore procedure",
      "Monthly maintenance report",
      "Prioritised improvement backlog",
    ],
    faqs: [
      {
        question: "Can you maintain a site you did not build?",
        answer:
          "Often, yes — after a paid assessment. If the codebase is unsafe or unmaintainable we will say so, and propose either a stabilisation plan or a rebuild rather than charging for work that cannot hold.",
      },
      {
        question: "What is included in the monthly allowance?",
        answer:
          "Updates, monitoring, backups and a set number of support hours for content and small changes. Larger features are quoted separately so you always know what you are paying for.",
      },
      {
        question: "Do you offer emergency support?",
        answer:
          "Yes, for sites on a maintenance plan. Response targets are defined in the agreement, with out-of-hours handling available for business-critical incidents.",
      },
    ],
    relatedProjects: ["harbor-outfitters", "cobalt-dashboard"],
  },
  {
    slug: "web-application-development",
    number: "11",
    title: "Web Application Development",
    shortTitle: "Web Applications",
    category: "Specialized & lifecycle",
    tagline: "Product interfaces that hold up under real use.",
    description:
      "Web applications are judged by different criteria from marketing sites: they have to be correct, fast under real data volumes, and forgiving when something fails. We build dashboards, portals, booking systems and internal tools with typed data boundaries, explicit loading and error states, and permissions modelled properly. The interface is designed around the tasks people repeat every day, not around a screenshot.",
    accent: "pink",
    icon: "cpu",
    problems: [
      "Critical workflows run on spreadsheets and manual coordination.",
      "Existing tools are slow, unclear or missing the states that matter.",
      "Data lives in several systems that disagree with each other.",
      "Permissions are ambiguous, so people see things they should not.",
    ],
    features: [
      {
        title: "Workflow design",
        body: "Task analysis and interface design for the repeated operations that determine whether a tool is adopted.",
      },
      {
        title: "Typed data boundaries",
        body: "Schemas and validation on every server boundary so the application cannot be corrupted by unexpected input.",
      },
      {
        title: "Roles and permissions",
        body: "Access modelled explicitly by role, ownership and scope, enforced on the server rather than hidden in the UI.",
      },
      {
        title: "State handling",
        body: "Empty, loading, partial, error and permission-denied states designed deliberately, so the product feels finished.",
      },
      {
        title: "Reporting and export",
        body: "Filterable views and scheduled exports that answer the questions the team actually asks.",
      },
      {
        title: "Observability",
        body: "Structured logging, error tracking and audit trails for the operations that carry business risk.",
      },
    ],
    benefits: [
      {
        title: "Less manual work",
        body: "Automating a repeated workflow removes both the effort and the errors that accompany it.",
      },
      {
        title: "Trustworthy data",
        body: "One system of record with validated inputs means decisions are based on numbers that agree.",
      },
      {
        title: "Adoption",
        body: "Interfaces built around real tasks are used; interfaces built around features are abandoned.",
      },
      {
        title: "Scalable foundation",
        body: "Typed, documented architecture supports new modules without destabilising existing ones.",
      },
    ],
    process: [
      {
        title: "Process mapping",
        body: "We observe and document how work is done today, including the exceptions that no specification mentions.",
      },
      {
        title: "Prototype and validate",
        body: "A clickable prototype of the core screens is reviewed with the people who will use it daily.",
      },
      {
        title: "Build in slices",
        body: "Features ship in working vertical slices, each with its own states, tests and review.",
      },
      {
        title: "Rollout and train",
        body: "Data migration, staged rollout and training are planned so adoption is not left to chance.",
      },
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Zod", "Playwright"],
    deliverables: [
      "Workflow documentation and data model",
      "Interactive prototype of core screens",
      "Application with roles and permissions",
      "Migration plan for existing data",
      "Monitoring and audit logging",
    ],
    faqs: [
      {
        question: "Can you integrate with our existing systems?",
        answer:
          "Yes, through documented APIs or, where none exist, a controlled connector. Integrations are isolated behind adapters so a future replacement does not require rewriting the application.",
      },
      {
        question: "How do you handle sensitive data?",
        answer:
          "Least-privilege access, server-side authorisation checks, encrypted transport, minimised storage and audit logging. We document what is stored and why so it can pass a privacy review.",
      },
      {
        question: "Do you build mobile apps too?",
        answer:
          "No. We focus on responsive web applications. Where a store-presence app is genuinely needed, we would design the web application so a mobile client can reuse the same API.",
      },
    ],
    relatedProjects: ["cobalt-dashboard", "vector-launch"],
  },
  {
    slug: "responsive-website-development",
    number: "12",
    title: "Responsive Website Development",
    shortTitle: "Responsive Development",
    category: "Specialized & lifecycle",
    tagline: "One codebase, coherent on every screen.",
    description:
      "Responsive design is not a checklist of breakpoints. It is the discipline of making one interface remain clear when the viewport, the input method and the network all change. We build layouts with fluid type and spacing, adaptive grids, touch-appropriate targets and content that reflows rather than breaks — then test on real devices, not just in a resized browser window.",
    accent: "deep-green",
    icon: "gauge",
    problems: [
      "Layouts break at intermediate widths, not just at standard breakpoints.",
      "Text is unreadably small on phones and too wide on large monitors.",
      "Tap targets are too close together, causing mis-taps.",
      "Horizontal scrolling appears because one element overflows.",
    ],
    features: [
      {
        title: "Fluid layout systems",
        body: "Clamp-based type scales and grid definitions that adapt continuously rather than jumping between fixed sizes.",
      },
      {
        title: "Breakpoint testing",
        body: "Verification at 320, 360, 390, 414, 768, 1024, 1280, 1440 and 1920 pixels, plus landscape and zoomed states.",
      },
      {
        title: "Touch-first interaction",
        body: "Targets of at least 44 by 44 pixels, adequate spacing, and gesture alternatives for hover-only behaviour.",
      },
      {
        title: "Fluid media",
        body: "Art-directed images and aspect-ratio containers that avoid layout shift and cropping surprises.",
      },
      {
        title: "Overflow control",
        body: "Every container audited for horizontal overflow, including long words, tables and code blocks.",
      },
      {
        title: "Performance on mobile",
        body: "Reduced payloads and deferred non-critical work so responsiveness includes speed, not only layout.",
      },
    ],
    benefits: [
      {
        title: "Consistent experience",
        body: "Visitors get an equivalent, usable experience regardless of the device they arrive on.",
      },
      {
        title: "Better mobile conversion",
        body: "Comfortable targets and readable text remove the friction that causes mobile abandonment.",
      },
      {
        title: "One system to maintain",
        body: "A single codebase with shared components reduces duplication and the bugs that follow it.",
      },
      {
        title: "Search visibility",
        body: "Mobile-first indexing rewards pages that are genuinely usable on small screens.",
      },
    ],
    process: [
      {
        title: "Content-first layout",
        body: "We design mobile layouts first, because constraints reveal what the content hierarchy must be.",
      },
      {
        title: "Build the system",
        body: "Fluid tokens and components are implemented so responsiveness is structural rather than patched per page.",
      },
      {
        title: "Device testing",
        body: "Real-device checks on iOS and Android, plus browser testing across engines and zoom levels.",
      },
      {
        title: "Verify and document",
        body: "Overflow, tap targets and contrast are audited, and the system is documented for future pages.",
      },
    ],
    technologies: ["Tailwind CSS", "Next.js", "CSS Container Queries", "Playwright", "Lighthouse", "Chrome DevTools"],
    deliverables: [
      "Fluid type and spacing scale",
      "Responsive component library",
      "Device and breakpoint test record",
      "Overflow and tap-target audit",
      "Usage guidance for future pages",
    ],
    faqs: [
      {
        question: "Is responsive design the same as a mobile version?",
        answer:
          "No. A separate mobile site duplicates content and maintenance. Responsive design adapts one codebase to every screen, which is why it stays consistent and cheaper to run.",
      },
      {
        question: "Do you test on real devices?",
        answer:
          "Yes, on representative iOS and Android hardware in portrait and landscape, in addition to browser emulation and automated viewport checks.",
      },
      {
        question: "Can you make an existing site responsive?",
        answer:
          "Often, yes — but if the original CSS is fragile, rebuilding the frontend is usually more reliable and less expensive over time. We assess before recommending.",
      },
    ],
    relatedProjects: ["scholar-academy", "studio-fable"],
  },
];
