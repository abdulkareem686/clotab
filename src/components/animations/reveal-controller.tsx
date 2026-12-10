"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Single controller for every `[data-reveal]` element on the page.
 *
 * Two mechanisms run together on purpose:
 *  1. an IntersectionObserver for the normal, cheap path;
 *  2. a lightweight viewport check on scroll and on a short interval.
 *
 * The second exists because hydration timing and DOM replacement can leave
 * observed nodes detached, which would leave content permanently invisible.
 * With both mechanisms, anything inside the viewport is revealed within ~500ms.
 */
export function RevealController() {
  const pathname = usePathname();

  useEffect(() => {
    const pending = () =>
      Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)"));

    const reveal = (element: Element) => element.classList.add("is-revealed");

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      pending().forEach(reveal);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -5% 0px", threshold: 0.02 },
    );

    const attach = () => {
      for (const element of pending()) observer.observe(element);
    };
    attach();

    const checkViewport = () => {
      const height = window.innerHeight;
      for (const element of pending()) {
        const rect = element.getBoundingClientRect();
        if (rect.top < height + 60 && rect.bottom > -60) reveal(element);
      }
    };

    const onScroll = () => checkViewport();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const interval = window.setInterval(() => {
      attach();
      checkViewport();
    }, 500);

    // Stop the interval once the page has settled; scrolling keeps working.
    const stopInterval = window.setTimeout(() => window.clearInterval(interval), 8000);

    checkViewport();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearInterval(interval);
      window.clearTimeout(stopInterval);
    };
  }, [pathname]);

  return null;
}
