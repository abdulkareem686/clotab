import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Quote } from "lucide-react";

import type { ServicePage } from "@/data/services";
import type { Project } from "@/data/projects";
import type { Review } from "@/data/reviews";
import { accentOf } from "@/lib/accents";
import { cn } from "@/lib/utils";
import { iconFor } from "@/components/ui/icon";

export function ServiceCard({
  service,
  index,
  variant = "default",
}: {
  service: ServicePage;
  index?: number;
  variant?: "default" | "compact";
}) {
  const accent = accentOf(service.accent);
  const Icon = iconFor(service.icon);

  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-card border border-brand-black/8 bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 ease-brand hover:-translate-y-1.5 hover:border-brand-black/15 hover:shadow-lift sm:p-7",
        variant === "compact" && "p-5 sm:p-6",
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 -top-24 h-40 bg-gradient-to-b opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100",
          accent.gradient,
        )}
      />
      <div className="relative flex items-start justify-between gap-4">
        <span
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105",
            accent.soft,
            accent.text,
          )}
        >
          <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
        </span>
        {typeof index === "number" ? (
          <span className="font-mono text-[0.7rem] tracking-[0.16em] text-brand-gray/50">
            {String(index + 1).padStart(2, "0")}
          </span>
        ) : null}
      </div>

      <h3 className="relative mt-5 text-[1.12rem] font-semibold leading-snug text-brand-black">
        {service.shortTitle}
      </h3>
      <p className="relative mt-2.5 text-[0.9rem] leading-relaxed text-brand-gray">
        {service.tagline}
      </p>

      {variant === "default" ? (
        <span className="relative mt-6 inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-brand-black">
          Explore service
          <ArrowRight
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      ) : null}
    </Link>
  );
}

export function ProjectCard({
  project,
  priority = false,
  className,
}: {
  project: Project;
  priority?: boolean;
  className?: string;
}) {
  const accent = accentOf(project.accent);

  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-card border border-brand-black/8 bg-white transition-[transform,box-shadow] duration-300 ease-brand hover:-translate-y-1.5 hover:shadow-lift",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-lavender/40">
        <Image
          src={project.cover}
          alt={`${project.title} — ${project.category} project preview`}
          fill
          unoptimized
          loading="eager"
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-brand group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-brand-black/85 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-brand-white backdrop-blur">
          Concept
        </span>
        <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-brand-black/70 via-brand-black/5 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="inline-flex items-center gap-2 text-[0.78rem] font-semibold text-brand-white">
            View case study
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", accent.dot)} />
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-brand-gray">
            {project.category}
          </span>
        </div>
        <h3 className="mt-3 flex items-start justify-between gap-3 text-[1.15rem] font-semibold leading-snug">
          <span>{project.title}</span>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 h-4 w-4 shrink-0 text-brand-black/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-black"
          />
        </h3>
        <p className="mt-2 text-[0.9rem] leading-relaxed text-brand-gray">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5 pt-1">
          {project.technologies.slice(0, 3).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-brand-black/10 px-2.5 py-1 text-[0.7rem] font-medium text-brand-gray"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}

export function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex h-full flex-col rounded-card border border-brand-black/8 bg-white p-7">
      <div className="flex items-center justify-between">
        <Quote aria-hidden="true" className="h-6 w-6 text-brand-green" strokeWidth={2} />
        {review.sample ? (
          <span className="rounded-full border border-dashed border-brand-black/20 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-brand-gray">
            Sample
          </span>
        ) : null}
      </div>
      <blockquote className="mt-5 flex-1 text-[0.98rem] leading-relaxed text-brand-black/80">
        “{review.quote}”
      </blockquote>
      <figcaption className="mt-6 border-t border-brand-black/8 pt-5">
        <p className="text-[0.92rem] font-semibold text-brand-black">{review.author}</p>
        <p className="mt-0.5 text-[0.82rem] text-brand-gray">
          {review.role} · {review.company}
        </p>
        <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-brand-gray/70">
          {review.category}
        </p>
      </figcaption>
    </figure>
  );
}

export function FeatureCard({
  icon,
  title,
  body,
  accentKey = "green",
  index,
}: {
  icon: string;
  title: string;
  body: string;
  accentKey?: Project["accent"];
  index?: string;
}) {
  const Icon = iconFor(icon);
  const accent = accentOf(accentKey);

  return (
    <div className="group relative flex h-full flex-col rounded-card border border-brand-black/8 bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-brand-black/15 hover:shadow-soft">
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-xl",
            accent.soft,
            accent.text,
          )}
        >
          <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
        </span>
        {index ? (
          <span className="font-mono text-[0.68rem] tracking-[0.16em] text-brand-gray/50">{index}</span>
        ) : null}
      </div>
      <h3 className="mt-4 text-[1rem] font-semibold leading-snug">{title}</h3>
      <p className="mt-2 text-[0.88rem] leading-relaxed text-brand-gray">{body}</p>
    </div>
  );
}

export function StatBlock({
  value,
  label,
  tone = "light",
}: {
  value: string;
  label: string;
  tone?: "light" | "dark";
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-4",
        tone === "dark" ? "border-white/10 bg-white/[0.03]" : "border-brand-black/10 bg-white",
      )}
    >
      <p
        className={cn(
          "font-display text-3xl font-semibold tracking-tight",
          tone === "dark" ? "text-brand-white" : "text-brand-black",
        )}
      >
        {value}
      </p>
      <p
        className={cn(
          "mt-1 text-[0.75rem] leading-snug",
          tone === "dark" ? "text-brand-white/50" : "text-brand-gray",
        )}
      >
        {label}
      </p>
    </div>
  );
}
