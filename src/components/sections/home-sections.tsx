import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";

import { homeContent } from "@/data/home";
import { generalFaqs } from "@/data/faqs";
import { reviews } from "@/data/reviews";
import { services } from "@/data/services";
import { featuredProjects, projectCategories, projects } from "@/data/projects";
import { accentOf } from "@/lib/accents";
import { cn } from "@/lib/utils";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { iconFor } from "@/components/ui/icon";
import { Reveal } from "@/components/animations/reveal";
import { ProjectCard, ReviewCard, ServiceCard } from "@/components/cards/cards";

export function CompanyIntro() {
  const { intro } = homeContent;

  return (
    <section id="company" className="section relative overflow-hidden bg-white">
      <div className="shell grid gap-12 lg:grid-cols-[0.42fr_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{intro.eyebrow}</Eyebrow>
          <div className="mt-6 hidden h-px w-full bg-brand-black/10 lg:block" />
          <ul className="mt-6 hidden space-y-2.5 lg:block">
            {intro.marks.map((mark) => (
              <li key={mark} className="flex items-center gap-2.5 text-[0.82rem] text-brand-gray">
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand-green" />
                {mark}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Reveal>
            <h2 className="max-w-3xl text-display-md text-brand-black">{intro.title}</h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 sm:gap-x-10">
            {intro.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 0.06}>
                <p
                  className={cn(
                    "text-[0.98rem] leading-relaxed text-brand-gray",
                    index === 0 && "sm:col-span-2 sm:text-[1.08rem] sm:text-brand-black/75",
                  )}
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutClotab() {
  const { about } = homeContent;

  return (
    <section className="section relative overflow-hidden bg-brand-lavender/25">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-[480px] w-[480px] rounded-full bg-white/50 blur-[110px]"
      />
      <div className="shell relative grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
        <div>
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <h2 className="mt-5 max-w-2xl text-display-md">{about.title}</h2>
          <div className="mt-8 space-y-5">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-2xl text-[0.98rem] leading-relaxed text-brand-gray">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-9">
            <Link
              href={about.link.href}
              className="group inline-flex items-center gap-2 text-[0.9rem] font-semibold text-brand-black"
            >
              {about.link.label}
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-black/15 transition-colors group-hover:border-brand-black/40">
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>

        <Reveal direction="left">
          <div className="rounded-card border border-brand-black/8 bg-white/80 p-6 backdrop-blur-sm sm:p-8">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-brand-gray">
                Clotab at a glance
              </p>
              <Layers aria-hidden="true" className="h-4 w-4 text-brand-deep-green" />
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-4">
              {about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-brand-black/8 bg-brand-white px-4 py-5"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-3xl font-semibold tracking-tight text-brand-black">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-[0.75rem] leading-snug text-brand-gray">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 border-t border-brand-black/8 pt-5 text-[0.78rem] leading-relaxed text-brand-gray">
              Figures describe how Clotab works, not client results. We do not publish invented
              project metrics.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ServicesOverview() {
  const [lead, ...rest] = services.slice(0, 7);
  const leadTone = accentOf(lead?.accent);
  const LeadIcon = iconFor(lead?.icon ?? "globe");

  return (
    <section className="section relative overflow-hidden bg-brand-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-lines opacity-30 [mask-image:radial-gradient(60%_50%_at_50%_0%,#000,transparent)]" />
      </div>
      <div className="shell">
        <SectionHeading
          eyebrow="03 — Services"
          title="Twelve ways we build for the web."
          intro="Every engagement is scoped around one discipline, then supported by the others. These are the six most requested — the directory holds all twelve."
          action={
            <Button href="/services" variant="outline" withArrow>
              All services
            </Button>
          }
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {lead ? (
            <Reveal className="lg:col-span-2">
              <Link
                href={`/services/${lead.slug}`}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-card border border-brand-black/10 bg-brand-black p-7 text-brand-white transition-[transform,box-shadow] duration-300 ease-brand hover:-translate-y-1 hover:shadow-lift sm:p-8"
              >
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  <div className={cn("absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gradient-to-br blur-[100px]", leadTone.gradient)} />
                  <div className="absolute inset-0 grid-lines opacity-[0.07]" />
                </div>

                <div className="relative flex items-start justify-between gap-6">
                  <div className="max-w-md">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-brand-white/65">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                      Most requested
                    </span>
                    <h3 className="mt-5 text-[1.65rem] font-semibold leading-tight sm:text-[2rem]">
                      {lead.shortTitle}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-brand-white/60">
                      {lead.tagline}
                    </p>
                  </div>
                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-brand-green">
                    <LeadIcon aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                </div>

                <div className="relative mt-8">
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {lead.features.slice(0, 4).map((feature) => (
                      <li key={feature.title} className="flex items-start gap-2 text-[0.82rem] text-brand-white/60">
                        <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-green" />
                        {feature.title}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.84rem] font-semibold">
                    Explore this service
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-green text-brand-black transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ) : null}

          {rest.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.04} className="h-full">
              <ServiceCard service={service} index={index + 1} />
            </Reveal>
          ))}

          <Reveal delay={0.2} className="h-full">
            <Link
              href="/services"
              className="group flex h-full flex-col justify-between rounded-card border border-brand-green/40 bg-brand-green/10 p-6 transition-[border-color,background-color,transform] duration-300 ease-brand hover:-translate-y-1 hover:border-brand-green/70 hover:bg-brand-green/15"
            >
              <div>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-brand-deep-green">
                  Directory
                </span>
                <p className="mt-3 text-[1.05rem] font-semibold leading-snug text-brand-black">
                  All twelve services, with scope, method and FAQs.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-[0.82rem] font-semibold text-brand-black">
                Browse the directory
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-black text-brand-white transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function WhyChoose() {
  const { why } = homeContent;

  return (
    <section className="section relative overflow-hidden bg-white">
      <div className="shell grid gap-12 lg:grid-cols-[0.42fr_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{why.eyebrow}</Eyebrow>
          <h2 className="mt-5 text-display-md text-brand-black">{why.title}</h2>
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-brand-gray">
            No single advantage wins a project. It is the combination — and the fact that each one is
            verified before launch rather than promised in a proposal.
          </p>

          <div className="mt-8 rounded-card border border-brand-black/8 bg-brand-white p-5">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-brand-gray">
              Standards applied to every build
            </p>
            <div className="mt-3 flex items-end gap-3">
              <span className="font-display text-4xl font-semibold tracking-tight">08</span>
              <span className="pb-1 text-[0.78rem] leading-tight text-brand-gray">
                verified before
                <br />
                launch
              </span>
            </div>
            <div className="mt-4 flex gap-1" aria-hidden="true">
              {why.items.map((item) => (
                <span key={item.title} className="h-1 flex-1 rounded-full bg-brand-green/60" />
              ))}
            </div>
          </div>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {why.items.map((item, index) => {
            const Icon = iconFor(item.icon);
            const tone = accentOf(
              index % 4 === 0 ? "green" : index % 4 === 1 ? "violet" : index % 4 === 2 ? "cyan" : "orange",
            );
            return (
              <Reveal key={item.title} delay={Math.min(index, 6) * 0.03} className="h-full">
                <li className="group flex h-full flex-col rounded-2xl border border-brand-black/8 bg-white p-5 transition-[border-color,box-shadow,transform] duration-300 ease-brand hover:-translate-y-0.5 hover:border-brand-black/15 hover:shadow-soft">
                  <div className="flex items-center justify-between">
                    <span className={cn("inline-flex h-9 w-9 items-center justify-center rounded-xl ring-1 ring-inset", tone.soft, tone.text, tone.border)}>
                      <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.9} />
                    </span>
                    <span className="font-mono text-[0.6rem] tracking-[0.16em] text-brand-gray/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[0.98rem] font-semibold leading-snug">{item.title}</h3>
                  <p className="mt-1.5 text-[0.85rem] leading-relaxed text-brand-gray">{item.body}</p>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function ProcessTimeline() {
  const { process } = homeContent;

  return (
    <section className="section relative overflow-hidden bg-brand-black text-brand-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid-lines opacity-[0.07]" />
        <div className="absolute -left-24 top-24 h-[380px] w-[380px] rounded-full bg-brand-green/12 blur-[130px]" />
      </div>
      <div className="shell relative">
        <SectionHeading
          eyebrow={process.eyebrow}
          title={process.title}
          intro={process.intro}
          tone="dark"
          action={
            <Button
              href="/about/our-process"
              variant="outline"
              className="border-brand-white/20 text-brand-white hover:border-brand-white/45 hover:bg-white/5 hover:text-brand-white"
              withArrow
            >
              Detailed process
            </Button>
          }
        />

        {/* Mobile: snap carousel with the native scrollbar hidden. Desktop: a real
            seven-column grid, so no horizontal scroll is needed at all. */}
        <ol className="no-scrollbar mt-14 -mx-5 flex list-none snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0 xl:grid-cols-7">
          {process.stages.map((stage, index) => (
            <li
              key={stage.phase}
              className="group relative flex w-[230px] shrink-0 snap-start flex-col rounded-2xl border border-brand-white/10 bg-white/[0.03] p-5 transition-[border-color,background-color] duration-300 hover:border-brand-white/25 hover:bg-white/[0.06] sm:w-[250px] lg:w-auto lg:min-w-0"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.66rem] tracking-[0.18em] text-brand-green">
                  {stage.phase}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-brand-white/20 transition-colors duration-300 group-hover:bg-brand-green" />
              </div>
              <h3 className="mt-4 text-[1rem] font-semibold leading-snug">{stage.title}</h3>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-brand-white/50">{stage.body}</p>
              <span aria-hidden="true" className="mt-auto flex gap-1 pt-4">
                {process.stages.map((_, dotIndex) => (
                  <span
                    key={dotIndex}
                    className={cn(
                      "h-0.5 flex-1 rounded-full transition-colors duration-300",
                      dotIndex <= index ? "bg-brand-green/70" : "bg-white/10",
                    )}
                  />
                ))}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-brand-white/40 lg:hidden">
          Swipe through the stages →
        </p>
      </div>
    </section>
  );
}

export function FeaturedProjects() {
  const [lead, ...rest] = featuredProjects;

  return (
    <section className="section bg-brand-white">
      <div className="shell">
        <SectionHeading
          eyebrow="06 — Selected work"
          title="Demonstration builds that show the method."
          intro="No client engagement is presented as ours until it is approved for publication. These concept projects document how we approach real problems — and they are labelled as concepts everywhere they appear."
          action={
            <Button href="/work" variant="outline" withArrow>
              View all work
            </Button>
          }
        />

        <div className="mt-12 space-y-5">
          {lead ? (
            <Reveal>
              <Link
                href={`/work/${lead.slug}`}
                className="group grid overflow-hidden rounded-card border border-brand-black/8 bg-white transition-shadow duration-300 hover:shadow-lift lg:grid-cols-[1.12fr_1fr]"
              >
                <div className="relative flex items-center bg-brand-lavender/25 p-4 sm:p-6">
                  <div className="w-full overflow-hidden rounded-2xl border border-brand-black/10 bg-white shadow-[0_24px_60px_-45px_rgba(3,3,3,0.6)]">
                    <div className="flex items-center gap-1.5 border-b border-brand-black/8 bg-brand-white/80 px-3 py-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-pink/70" />
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-orange/70" />
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                      <span className="ml-2 truncate font-mono text-[0.55rem] text-brand-gray/70">
                        clotab.work/{lead.slug}
                      </span>
                    </div>
                    <div className="relative aspect-[16/11] overflow-hidden">
                      <Image
                        src={lead.cover}
                        alt={`${lead.title} concept project preview`}
                        fill
                        unoptimized
                        loading="eager"
                        priority
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover transition-transform duration-700 ease-brand group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-brand-black/85 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-brand-white backdrop-blur">
                        Concept
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center p-6 sm:p-8">
                  <div className="flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-brand-gray">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-violet" />
                    {lead.category}
                    <span className="text-brand-gray/40">·</span>
                    {lead.technologies.length} technologies
                  </div>
                  <h3 className="mt-3 text-[1.5rem] font-semibold leading-tight sm:text-[1.75rem]">
                    {lead.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[0.94rem] leading-relaxed text-brand-gray">
                    {lead.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {lead.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-brand-black/10 px-2.5 py-1 text-[0.7rem] font-medium text-brand-gray"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.84rem] font-semibold">
                    Read the case study
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ) : null}

          <div className="grid gap-5 sm:grid-cols-2">
            {rest.map((project, index) => (
              <Reveal key={project.slug} delay={0.08 * index} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PortfolioPreview() {
  const picks = [projects[3], projects[4], projects[5], projects[7], projects[8]].filter(Boolean);

  return (
    <section className="section relative overflow-hidden bg-brand-lavender/20">
      <div className="shell">
        <SectionHeading
          eyebrow="07 — Portfolio"
          title="Different categories. Different compositions."
          intro="Business sites, stores, portfolios and landing pages each demand their own rhythm. Filtering starts on the work page."
        />

        <div className="mt-10 flex flex-wrap gap-2">
          {projectCategories.map((category) => (
            <Link
              key={category}
              href={`/work?category=${encodeURIComponent(category)}`}
              className="rounded-full border border-brand-black/12 bg-white/70 px-4 py-2 text-[0.78rem] font-medium text-brand-gray transition-colors hover:border-brand-black/30 hover:text-brand-black"
            >
              {category}
            </Link>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {picks.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={index * 0.05}
              className={cn(index === 0 && "col-span-2 row-span-2", "h-full")}
            >
              <Link
                href={`/work/${project.slug}`}
                className="group relative block h-full overflow-hidden rounded-[22px] border border-brand-black/8 bg-white"
              >
                <div
                  className={cn(
                    "relative overflow-hidden",
                    index === 0 ? "aspect-square" : "aspect-[4/3]",
                  )}
                >
                  <Image
                    src={project.cover}
                    alt={`${project.title} concept project preview`}
                    fill
                    unoptimized
                    loading="eager"
                    sizes={index === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                    className="object-cover transition-transform duration-700 ease-brand group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-brand-black/80 px-2 py-0.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-brand-white backdrop-blur">
                    Concept
                  </span>
                  <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-brand-black/70 via-brand-black/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 text-[0.78rem] font-semibold text-brand-white">
                      View project
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 p-4">
                  <div>
                    <p className="text-[0.86rem] font-semibold leading-tight">{project.title}</p>
                    <p className="mt-0.5 text-[0.7rem] text-brand-gray">{project.category}</p>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-brand-black/25 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-black"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section className="section bg-brand-white">
      <div className="shell">
        <SectionHeading
          eyebrow="08 — Client Reviews"
          title="Feedback we can attribute, or nothing at all."
          intro="Every card below is labelled sample content for layout preview. Approved client testimonials will replace them before launch — we do not present invented endorsements as real."
          action={
            <Button href="/reviews" variant="outline" withArrow>
              Read reviews
            </Button>
          }
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-4">
          <Reveal className="lg:col-span-2">
            <figure className="flex h-full flex-col justify-between rounded-card border border-brand-black/8 bg-brand-black p-7 text-brand-white">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-[3rem] leading-none text-brand-green">“</span>
                  <span className="rounded-full border border-dashed border-white/25 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/60">
                    Sample
                  </span>
                </div>
                <blockquote className="mt-2 text-[1.05rem] leading-relaxed text-brand-white/80">
                  {reviews[0]?.quote}
                </blockquote>
              </div>
              <figcaption className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div>
                  <p className="text-[0.9rem] font-semibold">{reviews[0]?.author}</p>
                  <p className="mt-0.5 text-[0.78rem] text-brand-white/50">
                    {reviews[0]?.role} · {reviews[0]?.company}
                  </p>
                </div>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-brand-white/40">
                  {reviews[0]?.category}
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {reviews.slice(1, 3).map((review, index) => (
            <Reveal key={review.id} delay={index * 0.05}>
              <ReviewCard review={review} />
            </Reveal>
          ))}

          <Reveal className="lg:col-span-4" delay={0.1}>
            <div className="flex flex-col gap-4 rounded-card border border-brand-green/30 bg-brand-green/10 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[0.88rem] font-semibold text-brand-black">
                Four rules govern everything published on this page.
              </p>
              <ul className="flex flex-wrap gap-2">
                {[
                  "Written consent",
                  "Named attribution",
                  "No altered meaning",
                  "No fake endorsements",
                ].map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-brand-black/12 bg-white/70 px-3 py-1 text-[0.72rem] font-medium text-brand-black/75"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ClientsSection() {
  const { clients } = homeContent;

  return (
    <section className="section bg-white">
      <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <Eyebrow>{clients.eyebrow}</Eyebrow>
          <h2 className="mt-5 text-display-sm">{clients.title}</h2>
          <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-brand-gray">{clients.body}</p>
          <Link href="/contact" className="link-underline mt-7 text-[0.86rem]">
            Work with us
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="flex aspect-[16/9] items-center justify-center rounded-2xl border border-dashed border-brand-black/12 bg-brand-white/60"
            >
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-brand-gray/50">
                Logo slot {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="section bg-brand-lavender/20">
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>09 — FAQ</Eyebrow>
          <h2 className="mt-5 text-display-md">Questions worth answering properly.</h2>
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-brand-gray">
            The answers below are the ones we give in first conversations. If yours is not here, ask
            directly — we answer every genuine question in writing.
          </p>
          <Button href="/contact" variant="outline" className="mt-7" withArrow>
            Ask a question
          </Button>
        </div>

        <Accordion items={generalFaqs} />
      </div>
    </section>
  );
}

export function ClientLogosMarquee() {
  const items = [
    "Business websites",
    "E-commerce",
    "Portfolios",
    "Landing pages",
    "Web applications",
    "Corporate platforms",
  ];

  return (
    <div className="border-y border-brand-black/8 bg-white py-4">
      <div className="mask-fade-x flex overflow-hidden">
        <div className="flex animate-marquee gap-10 pr-10">
          {[...items, ...items].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="inline-flex items-center gap-3 whitespace-nowrap font-mono text-[0.7rem] uppercase tracking-[0.18em] text-brand-gray/70"
            >
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand-green" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
