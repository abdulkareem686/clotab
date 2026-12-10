import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";

import { getProject, projects } from "@/data/projects";
import { getService } from "@/data/services";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { buildMetadata } from "@/lib/seo";
import { accentOf } from "@/lib/accents";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/cards/cards";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const project = getProject(slug);
    if (!project) return { title: "Project not found" };

    return buildMetadata({
      title: `${project.title} — Concept Project`,
      description: project.summary,
      path: `/work/${project.slug}`,
    });
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const tone = accentOf(project.accent);
  const others = projects.filter((item) => item.slug !== project.slug).slice(0, 3);
  const serviceLinks = project.services
    .map((serviceSlug) => getService(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));

  return (
    <>
      <PageHero
        eyebrow={`Concept project · ${project.category}`}
        title={project.title}
        lead={project.summary}
        accent={project.accent}
        variant="split"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Work", href: "/work" },
          { label: project.title },
        ]}
        meta={[
          { label: "Category", value: project.category },
          { label: "Services", value: `${project.services.length} applied` },
          { label: "Status", value: "Demonstration concept" },
        ]}
        aside={
          <div className="overflow-hidden rounded-card border border-brand-black/8 bg-white">
            <div className="relative aspect-[4/3]">
              <Image
                src={project.cover}
                alt={`${project.title} concept preview`}
                fill
                unoptimized
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        }
      />

      <section className="border-b border-brand-black/8 bg-brand-lavender/25">
        <div className="shell flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2.5 text-[0.84rem] text-brand-black/70">
            <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep-green" />
            {project.note}
          </p>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-[0.8rem] font-semibold text-brand-black"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            All work
          </Link>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell grid gap-10 lg:grid-cols-[0.55fr_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Overview</Eyebrow>
            <h2 className="mt-5 text-display-sm">What this concept explores.</h2>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-brand-gray">
              {project.intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {serviceLinks.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="rounded-full border border-brand-black/12 px-3 py-1.5 text-[0.74rem] font-medium text-brand-gray transition-colors hover:border-brand-black/30 hover:text-brand-black"
                >
                  {service.shortTitle}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-brand-gray">
                Challenge
              </h3>
              <ul className="mt-4 space-y-3">
                {project.challenge.map((item) => (
                  <li
                    key={item}
                    className="relative rounded-2xl border border-brand-black/8 bg-brand-white p-4 pl-5 text-[0.93rem] leading-relaxed text-brand-black/75"
                  >
                    <span
                      aria-hidden="true"
                      className={cn("absolute left-0 top-4 h-[calc(100%-2rem)] w-0.5 rounded-full", tone.bg)}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-brand-gray">
                Engineering solution
              </h3>
              <div className="mt-4 grid gap-3">
                {project.solution.map((item, index) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-brand-black/8 bg-white p-5"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[0.66rem] tracking-[0.14em] text-brand-gray/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h4 className="text-[1rem] font-semibold">{item.title}</h4>
                    </div>
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-brand-gray">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-brand-gray">
                Design intent
              </h3>
              <ul className="mt-4 space-y-2.5">
                {project.outcome.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.92rem] leading-relaxed text-brand-black/75">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-2xl border border-dashed border-brand-black/15 p-4 text-[0.8rem] leading-relaxed text-brand-gray">
                No verified performance metrics are published for this concept, because none exist.
                When real client work is approved, results will be documented with the client&apos;s
                consent — not estimated.
              </p>
            </div>

            <div>
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-brand-gray">
                Technologies
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-brand-black/10 bg-brand-white px-3 py-1.5 font-mono text-[0.72rem] text-brand-gray"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[0.76rem] text-brand-gray/70">
                Only technologies actually used in the concept build are listed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-brand-lavender/20">
        <div className="shell">
          <SectionHeading
            eyebrow="More work"
            title="Other concept projects."
            action={
              <Link href="/work" className="link-underline text-[0.84rem]">
                View all
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Concept project"
        title="Have a similar problem, but with real constraints?"
        body="Demonstration work shows approach, not fit. Tell us about your actual requirements and we will tell you what is realistic within your budget and timeline."
        secondary={{ label: "Explore services", href: "/services" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Work", path: "/work" },
              { name: project.title, path: `/work/${project.slug}` },
            ]),
          ),
        }}
      />
    </>
  );
}
