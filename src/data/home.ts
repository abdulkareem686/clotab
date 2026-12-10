export const homeContent = {
  hero: {
    eyebrow: "International web development agency",
    headline: ["Building Digital", "Experiences That", "Move Businesses", "Forward."],
    support:
      "Clotab transforms ideas into powerful digital experiences through innovative website design, strategic development, and modern technology.",
    primaryCta: { label: "Start a Project", href: "/contact" },
    secondaryCta: { label: "Explore Our Work", href: "/work" },
  },
  intro: {
    eyebrow: "01 — Company",
    title: "A web development company built for the standards of 2026, not 2016.",
    paragraphs: [
      "Clotab is an international website development company. We work with organisations that have outgrown the template era — businesses whose website is now the first place a customer, investor or partner forms an opinion about them.",
      "Our work combines editorial design, careful engineering and honest content. Every site is built around the specific way a business sells, explains and supports what it does, rather than around a theme someone else designed for a different company.",
      "We keep the studio deliberately focused. Twelve web development disciplines, one senior team, and a process that turns an ambitious brief into a fast, accessible, maintainable product.",
    ],
    marks: ["Editorial design", "Performance engineering", "Accessible by default", "Content you can own"],
  },
  about: {
    eyebrow: "02 — About Clotab",
    title: "We solve the gap between how a business sees itself and how its website presents it.",
    paragraphs: [
      "Most businesses do not have a design problem. They have a translation problem: the quality of their work, the clarity of their thinking and the care in their operations are not visible in the experience a visitor receives online. That gap is expensive. It lengthens sales cycles, invites price comparisons and quietly loses the enquiries that never arrive.",
      "Clotab exists to close it. We start with the business rather than the moodboard — what is sold, to whom, at what margin, with which objections — and only then design the structure that makes those answers obvious. The visual system follows the content, which is why our sites keep working when copy changes and why they age better than trend-led designs.",
      "That approach also shapes the engineering. A page that looks considered but loads slowly is not finished. Accessibility, performance and semantic structure are part of the design from the first component, not a remediation project after launch.",
    ],
    stats: [
      { value: "12", label: "Specialist web services" },
      { value: "07", label: "Stage delivery process" },
      { value: "100%", label: "Client-owned code" },
      { value: "AA", label: "Accessibility target" },
    ],
    link: { label: "More about Clotab", href: "/about/our-story" },
  },
  why: {
    eyebrow: "04 — Why Choose Clotab",
    title: "Eight reasons our work outlasts the launch.",
    items: [
      {
        title: "Quality-driven development",
        body: "Strict types, reviewed components and a verification checklist before every release. Quality is enforced by process, not by optimism.",
        icon: "badge",
      },
      {
        title: "Modern, maintained technology",
        body: "Next.js, React and TypeScript in strict mode — a stack with a long support horizon and a large pool of developers who can extend it.",
        icon: "cpu",
      },
      {
        title: "Responsive to the last pixel",
        body: "Designed at 320 pixels first, verified across breakpoints and real devices, with zero horizontal overflow tolerated.",
        icon: "layers",
      },
      {
        title: "User-focused experiences",
        body: "Interfaces built around the decisions visitors actually make, including the empty, loading and error states most sites ignore.",
        icon: "users",
      },
      {
        title: "Performance engineering",
        body: "Static rendering, image optimisation and a deliberate JavaScript budget so pages stay quick on ordinary phones and networks.",
        icon: "gauge",
      },
      {
        title: "Reliable communication",
        body: "One named contact, weekly written updates and problems raised when they appear rather than after the deadline passes.",
        icon: "handshake",
      },
      {
        title: "Creative problem-solving",
        body: "Original composition and interaction in service of clarity — never spectacle that competes with the message.",
        icon: "lightbulb",
      },
      {
        title: "Professional delivery",
        body: "Documented handover, trained editors, monitoring and a support window so launch day is the beginning, not the end.",
        icon: "rocket",
      },
    ],
  },
  process: {
    eyebrow: "05 — Development Process",
    title: "Seven stages. No stage skipped.",
    intro:
      "Every project follows the same sequence, because the sequence is what prevents expensive surprises. Each stage ends with something you can review and approve.",
    stages: [
      {
        phase: "01",
        title: "Discovery",
        body: "Stakeholder interviews, analytics review, content audit and a written brief with acceptance criteria.",
      },
      {
        phase: "02",
        title: "Planning",
        body: "Sitemap, page-level content plan, technical architecture and a phased schedule with named owners.",
      },
      {
        phase: "03",
        title: "UI/UX Design",
        body: "Wireframes, then a complete visual system for the key templates, reviewed on mobile first.",
      },
      {
        phase: "04",
        title: "Development",
        body: "Component build, page assembly, real content entry, integration and accessibility implementation.",
      },
      {
        phase: "05",
        title: "Testing",
        body: "Device, browser, keyboard and screen-reader passes; form failure paths; performance and link audits.",
      },
      {
        phase: "06",
        title: "Launch",
        body: "Production build, redirects, analytics with consent, monitoring and a documented rollback.",
      },
      {
        phase: "07",
        title: "Maintenance",
        body: "Updates, backups, uptime monitoring and a monthly improvement cycle based on real usage.",
      },
    ],
  },
  clients: {
    eyebrow: "10 — Our Clients",
    title: "Client logos, published with permission — or not at all.",
    body: "We do not display invented client names or stock logos. This section fills with real partners as each one approves publication, which is why it currently shows reserved slots rather than a wall of borrowed credibility.",
  },
  finalCta: {
    title: "Have an Idea? Let's Build Something Exceptional.",
    body: "Tell us what the site needs to achieve. We will tell you honestly what it will take, what it will cost and whether we are the right team to build it.",
    primary: { label: "Start Your Project", href: "/contact" },
    secondary: { label: "Explore Our Work", href: "/work" },
  },
} as const;
