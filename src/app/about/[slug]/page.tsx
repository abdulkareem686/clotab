import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { aboutPages, getAboutPage } from "@/data/about";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { AboutBlocks, AboutVisual } from "@/components/sections/about-blocks";
import { AboutChapters, ChapterPager } from "@/components/sections/about-chapters";
import { CtaBand } from "@/components/sections/cta-band";

export function generateStaticParams() {
  return aboutPages.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const page = getAboutPage(slug);
    if (!page) return { title: "Page not found" };

    return buildMetadata({
      title: page.title,
      description: page.lead.slice(0, 300),
      path: `/about/${page.slug}`,
    });
  });
}

export default async function AboutDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getAboutPage(slug);
  if (!page) notFound();

  const pageIndex = aboutPages.findIndex((entry) => entry.slug === page.slug);
  const nextPage = pageIndex >= 0 ? aboutPages[pageIndex + 1] : undefined;

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.headline}
        lead={page.lead}
        accent={page.accent}
        variant={page.heroVariant}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: page.title },
        ]}
        meta={[
          { label: "Page", value: `${page.number} / 10` },
          { label: "Reading time", value: "4–6 minutes" },
          { label: "Updated", value: "2026" },
        ]}
        aside={
          <AboutVisual
            variant={page.heroVariant}
            accent={page.accent}
            number={page.number}
            label={page.title}
            next={
              nextPage
                ? { slug: nextPage.slug, number: nextPage.number, title: nextPage.title }
                : undefined
            }
          />
        }
      >
        <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
          {page.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-brand-black/8 bg-white/70 px-4 py-4 backdrop-blur-sm"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-2xl font-semibold tracking-tight">
                  {stat.value}
                </span>
                <span className="mt-1 block text-[0.75rem] leading-snug text-brand-gray">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <AboutChapters currentSlug={page.slug} />

      <AboutBlocks blocks={page.blocks} accent={page.accent} />

      <ChapterPager currentSlug={page.slug} />

      <CtaBand
        eyebrow={page.title}
        title={page.cta.title}
        body={page.cta.body}
        primary={{ label: page.cta.label, href: page.cta.href }}
        secondary={{ label: "Explore our work", href: "/work" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
              { name: page.title, path: `/about/${page.slug}` },
            ]),
          ),
        }}
      />
    </>
  );
}
