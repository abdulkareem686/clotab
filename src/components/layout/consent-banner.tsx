"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Consent banner. Only rendered when an analytics provider is configured, so the
 * site never asks for permission it does not need. Until a choice is stored, no
 * analytics script is injected (see the root layout).
 */
export function ConsentBanner({ enabled }: { enabled: boolean }) {
  const [visible, setVisible] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    try {
      if (window.localStorage.getItem("clotab-consent-v1") === null) setVisible(true);
    } catch {
      // Storage unavailable — do not block the page.
    }
  }, [enabled]);

  if (!enabled || !visible) return null;

  const decide = (value: "granted" | "denied") => {
    setSaving(true);
    try {
      window.localStorage.setItem("clotab-consent-v1", value);
      window.dispatchEvent(new CustomEvent("clotab:consent", { detail: value }));
    } catch {
      // Ignore storage failures; the banner still dismisses.
    }
    setVisible(false);
    setSaving(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie and analytics consent"
      aria-live="polite"
      className="fixed inset-x-4 bottom-24 z-[70] mx-auto max-w-2xl rounded-card border border-brand-black/10 bg-white/95 p-5 shadow-lift backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-auto sm:mx-0"
    >
      <p className="text-[0.88rem] font-semibold text-brand-black">
        Analytics are optional — and currently off.
      </p>
      <p className="mt-2 text-[0.8rem] leading-relaxed text-brand-gray">
        We would like to enable privacy-friendly analytics to understand which pages are useful.
        Nothing is loaded until you choose. Read the{" "}
        <Link href="/privacy-policy" className="font-medium text-brand-black underline">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={saving}
          onClick={() => decide("granted")}
          className="rounded-pill bg-brand-black px-4 py-2 text-[0.8rem] font-semibold text-brand-white"
        >
          Allow analytics
        </button>
        <button
          type="button"
          disabled={saving}
          onClick={() => decide("denied")}
          className="rounded-pill border border-brand-black/15 px-4 py-2 text-[0.8rem] font-semibold text-brand-black"
        >
          Continue without
        </button>
      </div>
    </div>
  );
}
