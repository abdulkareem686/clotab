import { Mail, MessageCircle } from "lucide-react";

import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";

export function CtaBand({
  title,
  body,
  primary = { label: "Start Your Project", href: "/contact" },
  secondary,
  eyebrow = "Next step",
}: {
  title: string;
  body: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  eyebrow?: string;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-brand-black py-20 text-brand-white sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-brand-green/12 blur-[130px]" />
        <div className="absolute right-0 top-0 h-[320px] w-[320px] rounded-full bg-accent-violet/12 blur-[120px]" />
        <div className="absolute inset-0 grid-lines opacity-[0.06]" />
      </div>

      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>
            <Reveal>
              <h2 className="mt-5 max-w-3xl text-display-md">{title}</h2>
            </Reveal>
            <p className="mt-6 max-w-2xl text-[1rem] leading-relaxed text-brand-white/60">{body}</p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={primary.href} size="lg" withArrow>
                {primary.label}
              </Button>
              {secondary ? (
                <Button
                  href={secondary.href}
                  size="lg"
                  variant="outline"
                  className="border-brand-white/20 text-brand-white hover:border-brand-white/45 hover:bg-white/5 hover:text-brand-white"
                  withArrow
                >
                  {secondary.label}
                </Button>
              ) : null}
            </div>
          </div>

          <div className="rounded-card border border-brand-white/10 bg-white/[0.03] p-6 backdrop-blur-sm">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-brand-white/40">
              Direct contact
            </p>
            <ul className="mt-4 space-y-4">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group flex items-center gap-3 text-[0.95rem] text-brand-white/80 transition-colors hover:text-brand-green"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-brand-green">
                    <Mail aria-hidden="true" className="h-4 w-4" />
                  </span>
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-[0.95rem] text-brand-white/80 transition-colors hover:text-brand-green"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-brand-green">
                    <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  </span>
                  WhatsApp {siteConfig.whatsapp.display}
                </a>
              </li>
            </ul>
            <p className="mt-5 border-t border-brand-white/10 pt-4 text-[0.75rem] leading-relaxed text-brand-white/40">
              We reply to every genuine inquiry, usually within one business day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
