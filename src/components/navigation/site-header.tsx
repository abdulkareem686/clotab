"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Mail, Menu, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { mainNav, siteConfig, type NavChild, type NavLink } from "@/data/site";
import { accentOf } from "@/lib/accents";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function MegaItem({
  item,
  onNavigate,
  compact = false,
}: {
  item: NavChild;
  onNavigate: () => void;
  compact?: boolean;
}) {
  const accent = accentOf(item.accent);
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className="group flex items-start gap-3 rounded-2xl p-3 transition-colors duration-200 hover:bg-brand-white focus-visible:bg-brand-white"
    >
      <span
        aria-hidden="true"
        className={cn(
          "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-150",
          accent.dot,
        )}
      />
      <span className="min-w-0">
        <span className="block text-[0.9rem] font-semibold leading-snug text-brand-black">
          {item.title}
        </span>
        {compact ? null : (
          <span className="mt-1 block text-[0.8rem] leading-relaxed text-brand-gray">
            {item.description}
          </span>
        )}
      </span>
      <ArrowRight
        aria-hidden="true"
        className="ml-auto mt-1 h-3.5 w-3.5 shrink-0 -translate-x-1 text-brand-black/0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-brand-black/50"
      />
    </Link>
  );
}

function DesktopDropdown({
  link,
  open,
  onOpen,
  onClose,
  variant,
}: {
  link: NavLink;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  variant: "about" | "services";
}) {
  const children = link.children ?? [];
  const pathname = usePathname();
  const active = isActive(pathname, link.href);

  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <Link
        href={link.href}
        aria-expanded={open}
        aria-haspopup="true"
        onFocus={onOpen}
        className={cn(
          "relative flex items-center gap-1 rounded-md px-3 py-2 text-[0.9rem] font-medium transition-colors duration-200",
          active || open ? "text-brand-black" : "text-brand-black/70 hover:text-brand-black",
        )}
      >
        {link.title}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-300",
            open ? "rotate-180" : "rotate-0",
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-3 -bottom-0.5 h-px origin-left bg-brand-black transition-transform duration-300",
            active ? "scale-x-100" : "scale-x-0",
          )}
        />
      </Link>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3",
              variant === "services" ? "w-[820px]" : "w-[680px]",
            )}
          >
            <div
              className="overflow-hidden rounded-card border border-brand-black/8 bg-white shadow-lift"
              onMouseLeave={onClose}
            >
              <div className="flex items-center justify-between border-b border-brand-black/8 bg-brand-white/60 px-6 py-4">
                <div>
                  <p className="text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-brand-gray">
                    {variant === "about" ? "About Clotab" : "Web development services"}
                  </p>
                  <p className="mt-1 text-[0.82rem] text-brand-gray/80">{link.description}</p>
                </div>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="link-underline text-[0.82rem]"
                >
                  View all
                </Link>
              </div>
              <div
                className={cn(
                  "grid gap-1 p-4",
                  variant === "services" ? "grid-cols-3" : "grid-cols-2",
                )}
              >
                {children.map((item) => (
                  <MegaItem
                    key={item.href}
                    item={item}
                    onNavigate={onClose}
                    compact={variant === "services"}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function MobileSection({
  link,
  pathname,
  onNavigate,
}: {
  link: NavLink;
  pathname: string;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(isActive(pathname, link.href));

  if (!link.children) {
    return (
      <Link
        href={link.href}
        onClick={onNavigate}
        className={cn(
          "flex items-center justify-between border-b border-brand-black/8 py-4 text-lg font-medium",
          isActive(pathname, link.href) ? "text-brand-black" : "text-brand-black/75",
        )}
      >
        {link.title}
        <ArrowRight aria-hidden="true" className="h-4 w-4 text-brand-black/30" />
      </Link>
    );
  }

  return (
    <div className="border-b border-brand-black/8">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((value) => !value)}
        className="flex w-full items-center justify-between py-4 text-left text-lg font-medium text-brand-black/80"
      >
        {link.title}
        <ChevronDown
          aria-hidden="true"
          className={cn("h-5 w-5 text-brand-black/40 transition-transform", expanded && "rotate-180")}
        />
      </button>
      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-1 pb-4 pl-1">
              <Link
                href={link.href}
                onClick={onNavigate}
                className="rounded-xl px-3 py-2 text-[0.85rem] font-semibold uppercase tracking-[0.12em] text-brand-deep-green"
              >
                All {link.title}
              </Link>
              {link.children.map((item) => (
                <MegaItem key={item.href} item={item} onNavigate={onNavigate} />
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!openMenu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openMenu]);

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  };

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-[background-color,box-shadow,border-color] duration-300",
        scrolled
          ? "border-b border-brand-black/8 bg-brand-white/85 shadow-[0_10px_30px_-24px_rgba(3,3,3,0.4)] backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-brand-black focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-white"
      >
        Skip to content
      </a>

      <div className="shell flex h-[76px] items-center justify-between gap-6 lg:h-[88px]">
        <Logo priority className="h-12 w-auto sm:h-14" />

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {mainNav.map((link) =>
            link.children ? (
              <div
                key={link.href}
                onMouseEnter={() => {
                  cancelClose();
                  setOpenMenu(link.title);
                }}
                onMouseLeave={scheduleClose}
              >
                <DesktopDropdown
                  link={link}
                  open={openMenu === link.title}
                  onOpen={() => {
                    cancelClose();
                    setOpenMenu(link.title);
                  }}
                  onClose={scheduleClose}
                  variant={link.title === "Services" ? "services" : "about"}
                />
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-md px-3 py-2 text-[0.9rem] font-medium transition-colors duration-200",
                  isActive(pathname, link.href)
                    ? "text-brand-black"
                    : "text-brand-black/70 hover:text-brand-black",
                )}
              >
                {link.title}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-px origin-left bg-brand-black transition-transform duration-300",
                    isActive(pathname, link.href) ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${siteConfig.email}`}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-[0.82rem] font-medium text-brand-gray transition-colors hover:text-brand-black xl:flex"
          >
            <Mail aria-hidden="true" className="h-4 w-4" />
            {siteConfig.email}
          </a>
          <Button href="/contact" size="sm" className="hidden sm:inline-flex" withArrow>
            Let&apos;s Talk
          </Button>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-black/12 bg-white/70 text-brand-black transition-colors hover:bg-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto bg-brand-white lg:hidden"
          >
            <div className="shell flex min-h-full flex-col pb-10 pt-2">
              <nav aria-label="Mobile" className="flex-1">
                {mainNav.map((link) => (
                  <MobileSection
                    key={link.href}
                    link={link}
                    pathname={pathname}
                    onNavigate={() => setMobileOpen(false)}
                  />
                ))}
              </nav>

              <div className="mt-8 space-y-3">
                <Button href="/contact" size="lg" className="w-full" withArrow>
                  Let&apos;s Talk
                </Button>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={siteConfig.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-pill border border-brand-black/12 px-4 py-3 text-sm font-semibold text-brand-black"
                  >
                    <MessageCircle aria-hidden="true" className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center justify-center gap-2 rounded-pill border border-brand-black/12 px-4 py-3 text-sm font-semibold text-brand-black"
                  >
                    <Mail aria-hidden="true" className="h-4 w-4" />
                    Email
                  </a>
                </div>
                <p className="text-center text-xs text-brand-gray">{siteConfig.whatsapp.display}</p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

