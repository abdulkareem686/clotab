export type AccentKey = "violet" | "cyan" | "orange" | "pink" | "green" | "deep-green";

export interface NavChild {
  title: string;
  href: string;
  description: string;
  accent?: AccentKey;
}

export interface NavLink {
  title: string;
  href: string;
  children?: NavChild[];
  description?: string;
}

export const siteConfig = {
  name: "Clotab",
  legalName: "Clotab",
  tagline: "International web development agency",
  description:
    "Clotab is an international website development company building fast, accessible and distinctive digital experiences — from business websites and e-commerce platforms to custom web applications.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://clotab.com").replace(/\/+$/, ""),
  email: "clotabbd@gmail.com",
  whatsapp: {
    display: "+880 19312-15130",
    e164: "8801931215130",
    href: "https://wa.me/8801931215130",
  },
  /**
   * Social profiles are only rendered as links when a verified URL is supplied.
   * Inventing handles would create dead links, so unfinished entries render as
   * plain, clearly-labelled text instead. Add the official URLs in this array.
   */
  socials: [
    { label: "Facebook", href: null as string | null },
    { label: "Instagram", href: null as string | null },
    { label: "LinkedIn", href: null as string | null },
    { label: "YouTube", href: null as string | null },
  ],
} as const;

export const aboutNav: NavChild[] = [
  {
    title: "Our Story",
    href: "/about/our-story",
    description: "Why Clotab exists and the standard we hold ourselves to.",
    accent: "green",
  },
  {
    title: "Our Mission",
    href: "/about/our-mission",
    description: "The commitment behind every project we take on.",
    accent: "deep-green",
  },
  {
    title: "Our Vision",
    href: "/about/our-vision",
    description: "Where we believe digital experiences are heading.",
    accent: "cyan",
  },
  {
    title: "Our Values",
    href: "/about/our-values",
    description: "Seven principles that shape decisions and delivery.",
    accent: "violet",
  },
  {
    title: "Our Goals",
    href: "/about/our-goals",
    description: "The measurable standards we design our work against.",
    accent: "orange",
  },
  {
    title: "Why Choose Us",
    href: "/about/why-choose-us",
    description: "What a Clotab engagement gives you that templates cannot.",
    accent: "pink",
  },
  {
    title: "Our Expertise",
    href: "/about/our-expertise",
    description: "Design, engineering and performance under one roof.",
    accent: "green",
  },
  {
    title: "Our Approach",
    href: "/about/our-approach",
    description: "How complex requirements become clear digital products.",
    accent: "cyan",
  },
  {
    title: "Our Process",
    href: "/about/our-process",
    description: "The full lifecycle, from first conversation to ongoing support.",
    accent: "violet",
  },
  {
    title: "Meet Our Team",
    href: "/about/meet-our-team",
    description: "The disciplines behind the work — and how to join them.",
    accent: "orange",
  },
];

export const servicesNav: NavChild[] = [
  {
    title: "Business Website Development",
    href: "/services/business-website-development",
    description: "Credible corporate sites that earn trust and generate enquiries.",
    accent: "green",
  },
  {
    title: "E-commerce Website Development",
    href: "/services/ecommerce-website-development",
    description: "Storefronts engineered to convert and scale.",
    accent: "orange",
  },
  {
    title: "Portfolio Website Development",
    href: "/services/portfolio-website-development",
    description: "Editorial showcases for studios, creatives and consultants.",
    accent: "violet",
  },
  {
    title: "Landing Page Development",
    href: "/services/landing-page-development",
    description: "Focused, fast pages built around a single conversion.",
    accent: "pink",
  },
  {
    title: "Custom Website Development",
    href: "/services/custom-website-development",
    description: "Bespoke builds shaped around your operating model.",
    accent: "cyan",
  },
  {
    title: "Corporate Website Development",
    href: "/services/corporate-website-development",
    description: "Multi-team, multi-market corporate platforms.",
    accent: "deep-green",
  },
  {
    title: "Educational Website Development",
    href: "/services/educational-website-development",
    description: "Learning platforms, admissions and course catalogues.",
    accent: "cyan",
  },
  {
    title: "Personal Website Development",
    href: "/services/personal-website-development",
    description: "Personal brands and founder sites with real presence.",
    accent: "violet",
  },
  {
    title: "Website Redesign & Modernization",
    href: "/services/website-redesign-modernization",
    description: "Rebuild legacy sites without losing rankings or traffic.",
    accent: "orange",
  },
  {
    title: "Website Maintenance & Support",
    href: "/services/website-maintenance-support",
    description: "Proactive care, monitoring and continuous improvement.",
    accent: "green",
  },
  {
    title: "Web Application Development",
    href: "/services/web-application-development",
    description: "Dashboards, portals and bespoke product interfaces.",
    accent: "pink",
  },
  {
    title: "Responsive Website Development",
    href: "/services/responsive-website-development",
    description: "One codebase, flawless across every screen.",
    accent: "deep-green",
  },
];

export const mainNav: NavLink[] = [
  { title: "Home", href: "/" },
  {
    title: "About Us",
    href: "/about",
    description: "Ten pages on how Clotab thinks and works.",
    children: aboutNav,
  },
  {
    title: "Services",
    href: "/services",
    description: "Twelve specialist web development disciplines.",
    children: servicesNav,
  },
  { title: "Work", href: "/work" },
  { title: "Client Reviews", href: "/reviews" },
  { title: "Contact Us", href: "/contact" },
];

export const footerQuickLinks = [
  { title: "Home", href: "/" },
  { title: "About Us", href: "/about" },
  { title: "Our Services", href: "/services" },
  { title: "Work", href: "/work" },
  { title: "Client Reviews", href: "/reviews" },
  { title: "Contact Us", href: "/contact" },
];

export const footerAboutLinks = [
  { title: "Our Story", href: "/about/our-story" },
  { title: "Our Mission", href: "/about/our-mission" },
  { title: "Our Vision", href: "/about/our-vision" },
  { title: "Our Values", href: "/about/our-values" },
  { title: "Our Team", href: "/about/meet-our-team" },
];

export const footerServiceLinks = [
  { title: "Business Website Development", href: "/services/business-website-development" },
  { title: "E-commerce Website Development", href: "/services/ecommerce-website-development" },
  { title: "Portfolio Website Development", href: "/services/portfolio-website-development" },
  { title: "Landing Page Development", href: "/services/landing-page-development" },
  { title: "Custom Website Development", href: "/services/custom-website-development" },
];
