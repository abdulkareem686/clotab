import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";

import {
  footerAboutLinks,
  footerQuickLinks,
  footerServiceLinks,
  siteConfig,
} from "@/data/site";
import { Logo } from "@/components/ui/logo";

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-brand-white/40">
      {children}
    </h2>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 text-[0.9rem] text-brand-white/70 transition-colors duration-200 hover:text-brand-green"
    >
      {children}
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="on-dark noise-overlay relative overflow-hidden bg-brand-black text-brand-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-brand-green/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[360px] w-[360px] rounded-full bg-accent-violet/10 blur-[120px]"
      />

      <div className="shell relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr] lg:gap-8">
          {/* Section 1 — Company information */}
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-[0.92rem] leading-relaxed text-brand-white/60">
              Clotab is an international web development agency building fast, accessible and
              distinctive digital experiences for businesses that have outgrown templates.
            </p>
            <p className="mt-4 max-w-xs text-[0.82rem] leading-relaxed text-brand-white/35">
              Strategy, design, engineering and long-term care — delivered by one senior team.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand-white/15 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-green shadow-[0_0_0_3px_rgba(6,254,36,0.2)]" />
              <span className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-brand-white/60">
                Available for new projects
              </span>
            </div>
          </div>

          {/* Section 2 — Quick links */}
          <nav aria-label="Quick links">
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="mt-5 space-y-3">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.title}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Section 3 — About Clotab */}
          <nav aria-label="About Clotab">
            <FooterHeading>About Clotab</FooterHeading>
            <ul className="mt-5 space-y-3">
              {footerAboutLinks.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.title}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Section 4 — Our services */}
          <nav aria-label="Our services">
            <FooterHeading>Our Services</FooterHeading>
            <ul className="mt-5 space-y-3">
              {footerServiceLinks.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.title}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Section 5 — Contact information */}
          <div>
            <FooterHeading>Contact Information</FooterHeading>
            <ul className="mt-5 space-y-4 text-[0.9rem]">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 text-brand-white/75 transition-colors hover:text-brand-green"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-green" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-brand-white/75 transition-colors hover:text-brand-green"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-green" />
                  WhatsApp {siteConfig.whatsapp.display}
                </a>
              </li>
            </ul>

            <div className="mt-6">
              <FooterHeading>Follow</FooterHeading>
              <ul className="mt-4 flex flex-wrap gap-2">
                {siteConfig.socials.map((social) =>
                  social.href ? (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-brand-white/15 px-3 py-1.5 text-[0.78rem] text-brand-white/70 transition-colors hover:border-brand-green/40 hover:text-brand-green"
                      >
                        {social.label}
                        <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                      </a>
                    </li>
                  ) : (
                    <li key={social.label}>
                      <span
                        title="Official profile URL pending — add it in src/data/site.ts"
                        className="inline-flex cursor-default items-center gap-1 rounded-full border border-dashed border-brand-white/15 px-3 py-1.5 text-[0.78rem] text-brand-white/35"
                      >
                        {social.label}
                        <span className="text-[0.6rem] uppercase tracking-wider">soon</span>
                      </span>
                    </li>
                  ),
                )}
              </ul>
              <p className="mt-3 text-[0.72rem] leading-relaxed text-brand-white/30">
                Profiles link out once official URLs are supplied. We do not invent social handles.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Separate copyright strip */}
      <div className="relative border-t border-brand-white/10">
        <div className="shell flex flex-col items-start justify-between gap-4 py-6 text-[0.8rem] text-brand-white/45 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex items-center gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-brand-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="transition-colors hover:text-brand-white">
              Terms &amp; Conditions
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
