import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "eyebrow",
        tone === "dark" ? "text-brand-white/60" : "text-brand-gray",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-brand-green shadow-[0_0_0_3px_rgba(6,254,36,0.18)]"
      />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  action,
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "center" && "items-center text-center",
        action && "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div
        className={cn(
          "max-w-3xl",
          align === "center" && "mx-auto flex flex-col items-center",
        )}
      >
        {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
        <Tag
          className={cn(
            "mt-4 text-display-md",
            tone === "dark" ? "text-brand-white" : "text-brand-black",
          )}
        >
          {title}
        </Tag>
        {intro ? (
          <p
            className={cn(
              "mt-5 max-w-2xl text-[1.02rem] leading-relaxed pretty",
              tone === "dark" ? "text-brand-white/65" : "text-brand-gray",
            )}
          >
            {intro}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
