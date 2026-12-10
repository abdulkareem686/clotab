import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * Sticky in-page navigation for a service page. Mirrors the product-style chapter
 * bar used across the About section so long pages stay navigable.
 */
export function ServiceNav({ hasWork }: { hasWork: boolean }) {
  const items = [
    { label: "Overview", href: "#overview" },
    { label: "Problems", href: "#problems" },
    { label: "Capabilities", href: "#capabilities" },
    { label: "Method", href: "#method" },
    { label: "Outcomes", href: "#outcomes" },
    ...(hasWork ? [{ label: "Related work", href: "#related-work" }] : []),
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <nav
      aria-label="On this service"
      className="sticky top-[76px] z-30 border-b border-brand-black/8 bg-brand-white/90 shadow-[0_16px_40px_-34px_rgba(3,3,3,0.55)] backdrop-blur-xl lg:top-[88px]"
    >
      <div className="shell no-scrollbar flex items-center gap-2 overflow-x-auto py-3 [mask-image:linear-gradient(to_right,#000_93%,transparent)]">
        <span className="hidden shrink-0 pr-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-brand-gray/60 sm:inline">
          On this page
        </span>
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "shrink-0 rounded-full border border-brand-black/10 bg-white/60 px-3.5 py-1.5 text-[0.76rem] font-medium text-brand-gray",
              "transition-colors duration-200 hover:border-brand-black/30 hover:text-brand-black",
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
