import type { AccentKey } from "@/data/site";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePage {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: "Core web solutions" | "Specialized & lifecycle";
  tagline: string;
  description: string;
  accent: AccentKey;
  icon: string;
  problems: string[];
  features: { title: string; body: string }[];
  benefits: { title: string; body: string }[];
  process: { title: string; body: string }[];
  technologies: string[];
  faqs: ServiceFaq[];
  relatedProjects: string[];
  deliverables: string[];
}
