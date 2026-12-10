"use client";

import Link from "next/link";
import { useEffect } from "react";
import { RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface the error to the browser console; replace with Sentry.captureException
    // when a monitoring DSN is configured.
    console.error("[clotab] unhandled error:", error);
  }, [error]);

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-brand-radial" />
      <div className="shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#a35c00]">
            Error 500
          </p>
          <h1 className="mt-5 text-display-lg">Something failed on our side.</h1>
          <p className="mt-6 text-[1rem] leading-relaxed text-brand-gray">
            This page could not be rendered. The error has been logged. You can retry, return to the
            homepage, or contact us directly — the problem is ours, not yours.
          </p>
          {error.digest ? (
            <p className="mt-4 font-mono text-[0.7rem] text-brand-gray/60">
              Reference: {error.digest}
            </p>
          ) : null}

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-pill bg-brand-green px-6 text-[0.92rem] font-semibold text-brand-black"
            >
              <RotateCcw aria-hidden="true" className="h-4 w-4" />
              Try again
            </button>
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center rounded-pill border border-brand-black/15 px-6 text-[0.92rem] font-semibold"
            >
              Back to homepage
            </Link>
          </div>

          <p className="mt-8 text-[0.85rem] text-brand-gray">
            Still blocked? Email{" "}
            <a href="mailto:clotabbd@gmail.com" className="font-semibold text-brand-black underline">
              clotabbd@gmail.com
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
