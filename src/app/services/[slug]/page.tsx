import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MessageCircle } from "lucide-react";

import { services, getService } from "@/data/services";
import { getProjectsByService } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { accentOf } from "@/lib/accents";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/json-ld";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { ServiceNav } from "@/components/sections/service-nav";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { FeatureCard, ProjectCard } from "@/components/cards/cards";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const service = getService(slug);
    if (!service) return { title: "Service not found" };

    return buildMetadata({
      title: service.title,
      description: service.tagline,
      path: `/services/${service.slug}`,
      keywords: [service.title, service.category, "web development"],
    });
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const tone = accentOf(service.accent);
  const related = getProjectsByService(service.slug).slice(0, 3);
  const siblings = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`Service ${service.number} · ${service.category}`}
        title={service.title}
        lead={service.tagline}
        accent={service.accent}
        variant="split"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
        meta={[
          { label: "Category", value: service.category },
          { label: "Typical delivery", value: "6–12 weeks" },
          { label: "Stack", value: service.technologies.slice(0, 3).join(" · ") },
        ]}
        aside={
          <div className="rounded-card border border-brand-black/8 bg-white/80 p-6 backdrop-blur-sm">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-brand-gray">
              What you receive
            </p>
            <ul className="mt-4 space-y-2.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[0.86rem] leading-relaxed text-brand-black/75">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep-green" />
                  {item}
                </li>
              ))}
            </ul>
            <Button href="/contact" size="sm" className="mt-6 w-full" withArrow>
              Request a quote
            </Button>
          </div>
        }
      />

      <ServiceNav hasWork={related.length > 0} />

      <section id="overview" className="section scroll-mt-32 bg-white">
        <div className="shell grid gap-10 lg:grid-cols-[0.55fr_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Overview</Eyebrow>
            <h2 className="mt-5 text-display-sm">What this service actually involves.</h2>
            <span aria-hidden="true" className={cn("mt-6 block h-1 w-16 rounded-full", tone.bg)} />
          </div>
          <div className="space-y-6">
            <p className="max-w-2xl text-[1.05rem] leading-relaxed text-brand-black/80">
              {service.description}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-brand-black/8 bg-brand-white px-4 py-3 font-mono text-[0.74rem] text-brand-gray"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="problems" className="section scroll-mt-32 bg-brand-lavender/20">
        <div className="shell grid gap-10 lg:grid-cols-[0.6fr_1fr] lg:gap-16">
          <div>
            <Eyebrow>Business problems</Eyebrow>
            <h2 className="mt-5 text-display-sm">If any of this sounds familiar, we should talk.</h2>
            <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-brand-gray">
              These are the patterns we see most often in this kind of project. We diagnose which
              ones actually apply before proposing work.
            </p>
          </div>
          <ul className="grid gap-3">
            {service.problems.map((problem, index) => (
              <li
                key={problem}
                className="flex items-start gap-4 rounded-2xl border border-brand-black/8 bg-white p-4"
              >
                <span className="font-mono text-[0.68rem] tracking-[0.14em] text-brand-gray/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[0.92rem] leading-relaxed text-brand-black/75">{problem}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="capabilities" className="section scroll-mt-32 bg-brand-white">
        <div className="shell">
          <SectionHeading
            eyebrow="Capabilities"
            title="What we build, specifically."
            intro="Each capability is implemented as part of the build rather than sold as an add-on."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.04}>
                <FeatureCard
                  icon={service.icon}
                  title={feature.title}
                  body={feature.body}
                  accentKey={service.accent}
                  index={String(index + 1).padStart(2, "0")}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="method" className="on-dark relative scroll-mt-32 overflow-hidden bg-brand-black py-20 text-brand-white sm:py-24">
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-gradient-to-br blur-[120px]",
            tone.gradient,
          )}
        />
        <div className="shell relative grid gap-10 lg:grid-cols-[0.7fr_1fr] lg:gap-16">
          <div>
            <Eyebrow tone="dark">Methodology</Eyebrow>
            <h2 className="mt-5 text-display-sm">How this service is delivered.</h2>
            <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-brand-white/55">
              The same seven-stage process applies, with the emphasis adjusted for this discipline.
            </p>
            <Link
              href="/about/our-process"
              className="mt-6 inline-flex items-center gap-2 text-[0.84rem] font-semibold text-brand-white"
            >
              Read the full process
              <ArrowRight aria-hidden="true" className="h-4 w-4 text-brand-green" />
            </Link>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-card border border-brand-white/10 bg-brand-white/10 sm:grid-cols-2">
            {service.process.map((step, index) => (
              <li key={step.title} className="bg-brand-black p-6">
                <span className="font-mono text-[0.66rem] tracking-[0.18em] text-brand-green">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-[1rem] font-semibold">{step.title}</h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-brand-white/50">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="outcomes" className="section scroll-mt-32 bg-white">
        <div className="shell">
          <SectionHeading
            eyebrow="Outcomes"
            title="What this service changes for the business."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-card border border-brand-black/8 bg-brand-white p-5"
              >
                <h3 className="text-[0.98rem] font-semibold">{benefit.title}</h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-brand-gray">{benefit.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4 rounded-card border border-brand-black/8 bg-brand-lavender/30 p-6">
            <MessageCircle aria-hidden="true" className="h-5 w-5 text-brand-deep-green" />
            <p className="text-[0.9rem] text-brand-black/75">
              Prefer to talk it through? Message us on WhatsApp at {siteConfig.whatsapp.display} or
              send a short brief.
            </p>
            <div className="ml-auto flex gap-2">
              <Button href="/contact" size="sm" withArrow>
                Start a project
              </Button>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section id="related-work" className="section scroll-mt-32 bg-brand-lavender/20">
          <div className="shell">
            <SectionHeading
              eyebrow="Related work"
              title="Demonstration projects in this discipline."
              intro="Concept builds that show the approach. They are labelled as concepts everywhere they appear."
              action={
                <Button href="/work" variant="outline" withArrow>
                  All work
                </Button>
              }
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section id="faq" className="section scroll-mt-32 bg-brand-white">
        <div className="shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <Eyebrow>Service FAQ</Eyebrow>
            <h2 className="mt-5 text-display-md">Specific questions, specific answers.</h2>
            <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-brand-gray">
              Still unclear on something? Ask directly — we answer in writing before any engagement.
            </p>
          </div>
          <Accordion items={service.faqs} />
        </div>
      </section>

      <section className="section border-t border-brand-black/8 bg-white py-16">
        <div className="shell">
          <Eyebrow>Related services</Eyebrow>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {siblings.map((sibling) => (
              <Link
                key={sibling.slug}
                href={`/services/${sibling.slug}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-brand-black/8 bg-brand-white p-4 transition-colors hover:border-brand-black/20"
              >
                <span className="text-[0.9rem] font-semibold">{sibling.shortTitle}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-brand-black/25 transition-transform group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={service.shortTitle}
        title={`Ready to talk about ${service.shortTitle.toLowerCase()}?`}
        body="Send a short brief describing what the site needs to achieve. You will receive a written response with scope, approach and an indication of cost — not a sales call."
        secondary={{ label: "See the process", href: "/about/our-process" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            serviceJsonLd({
              name: service.title,
              description: service.tagline,
              url: `${siteConfig.url}/services/${service.slug}`,
            }),
            faqJsonLd(service.faqs),
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: service.shortTitle, path: `/services/${service.slug}` },
            ]),
          ]),
        }}
      />
    </>
  );
}
