"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useId, useState } from "react";

import type { Faq } from "@/data/faqs";
import { cn } from "@/lib/utils";

export function Accordion({
  items,
  defaultOpen = 0,
  className,
  tone = "light",
}: {
  items: readonly Faq[];
  defaultOpen?: number | null;
  className?: string;
  tone?: "light" | "dark";
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const reduce = useReducedMotion();
  const baseId = useId();

  return (
    <div className={cn("divide-y", tone === "dark" ? "divide-white/10" : "divide-brand-black/10", className)}>
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className={cn(
                  "group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors",
                  tone === "dark" ? "text-brand-white" : "text-brand-black",
                )}
              >
                <span
                  className={cn(
                    "flex gap-4 text-[1.02rem] font-semibold leading-snug transition-colors",
                    tone === "dark" ? "group-hover:text-brand-green" : "group-hover:text-brand-deep-green",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-1 font-mono text-[0.7rem] font-medium",
                      tone === "dark" ? "text-brand-white/35" : "text-brand-gray/60",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                    isOpen
                      ? "border-brand-green bg-brand-green text-brand-black"
                      : tone === "dark"
                        ? "border-brand-white/20 text-brand-white/70"
                        : "border-brand-black/15 text-brand-black/60",
                  )}
                >
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className={cn(
                      "max-w-3xl pb-6 pl-0 text-[0.95rem] leading-relaxed sm:pl-10",
                      tone === "dark" ? "text-brand-white/60" : "text-brand-gray",
                    )}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
