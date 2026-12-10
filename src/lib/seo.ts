import type { Metadata } from "next";

import { siteConfig } from "@/data/site";

export interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
}

const defaultImage = "/brand/og-image.png";

/**
 * Build consistent metadata for every route: title template, description,
 * canonical URL, Open Graph and Twitter cards.
 */
export function buildMetadata({
  title,
  description,
  path,
  image = defaultImage,
  noIndex = false,
  keywords,
}: PageMetaInput): Metadata {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      url,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: `${siteConfig.name} — ${title}` }],
      locale: "en_GB",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
