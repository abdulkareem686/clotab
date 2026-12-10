"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

import type { Project, ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectCard } from "@/components/cards/cards";

export function WorkGallery({
  projects,
  categories,
}: {
  projects: Project[];
  categories: readonly ProjectCategory[];
}) {
  const router = useRouter();
  const params = useSearchParams();

  const initial = params.get("category");
  const [active, setActive] = useState<string>(
    initial && categories.includes(initial as ProjectCategory) ? initial : "All",
  );

  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((project) => project.category === active)),
    [active, projects],
  );

  const select = (category: string) => {
    setActive(category);
    const next = new URLSearchParams(params.toString());
    if (category === "All") next.delete("category");
    else next.set("category", category);
    const query = next.toString();
    router.replace(query ? `/work?${query}` : "/work", { scroll: false });
  };

  const options = ["All", ...categories];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2 border-y border-brand-black/8 py-4"
      >
        {options.map((category) => {
          const selected = active === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => select(category)}
              className={cn(
                "rounded-full px-4 py-2 text-[0.8rem] font-medium transition-colors duration-200",
                selected
                  ? "bg-brand-black text-brand-white"
                  : "border border-brand-black/12 text-brand-gray hover:border-brand-black/30 hover:text-brand-black",
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <p
        className="mt-5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-brand-gray/70"
        aria-live="polite"
      >
        {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        {active !== "All" ? ` · ${active}` : ""}
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, index) => (
          <div
            key={`${project.slug}-${active}`}
            className="animate-fade-up"
            style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
          >
            <ProjectCard project={project} priority={index < 3} />
          </div>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 rounded-card border border-dashed border-brand-black/15 p-8 text-center text-[0.9rem] text-brand-gray">
          No projects in this category yet. Choose another category or view all work.
        </p>
      ) : null}
    </div>
  );
}
