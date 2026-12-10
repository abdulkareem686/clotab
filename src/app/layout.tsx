import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";

import { mainNav, siteConfig } from "@/data/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/json-ld";
import { SiteHeader } from "@/components/navigation/site-header";
import { SiteFooter } from "@/components/footer/site-footer";
import { ChatWidget } from "@/components/chat/chat-widget";
import { ConsentBanner } from "@/components/layout/consent-banner";
import { RevealController } from "@/components/animations/reveal-controller";

import "./globals.css";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
});

const body = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Clotab — International Web Development Agency",
    template: "%s | Clotab",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "web development agency",
    "website development company",
    "Next.js development",
    "e-commerce development",
    "custom web applications",
    "responsive website design",
    "corporate website development",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    url: siteConfig.url,
    title: "Clotab — International Web Development Agency",
    description: siteConfig.description,
    locale: "en_GB",
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "Clotab — international web development agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clotab — International Web Development Agency",
    description: siteConfig.description,
    images: ["/brand/og-image.png"],
  },
  icons: {
    icon: [{ url: "/icons/clotab-192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/icons/clotab-180.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#F8F9FF",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const analyticsDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = [organizationJsonLd(), websiteJsonLd()];

  // `suppressHydrationWarning` is required because the inline script below adds a
  // `js` class to <html> before React hydrates, so the DOM className is one token
  // longer than the server-rendered prop. That difference is intentional: the class
  // gates the scroll-reveal styles so no-JS visitors still see all content.
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Set before first paint so scroll-reveal styles apply without a flash.
            The 8s timeout is a last-resort net: if hydration never completes,
            content still becomes visible rather than staying hidden forever. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');window.setTimeout(function(){document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach(function(el){el.classList.add('is-revealed');});},8000);",
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col bg-brand-white">
        <SiteHeader />

        <main id="main" className="flex-1">
          {children}
        </main>

        <SiteFooter />
        <ChatWidget />
        <ConsentBanner enabled={Boolean(analyticsDomain)} />
        <RevealController />

        <Script
          id="clotab-structured-data"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        {analyticsDomain ? (
          <Script
            id="clotab-analytics"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function () {
                  var KEY = 'clotab-consent-v1';
                  function load() {
                    if (document.getElementById('plausible-script')) return;
                    var s = document.createElement('script');
                    s.id = 'plausible-script';
                    s.defer = true;
                    s.dataset.domain = ${JSON.stringify(analyticsDomain)};
                    s.src = 'https://plausible.io/js/script.js';
                    document.head.appendChild(s);
                  }
                  try {
                    if (window.localStorage.getItem(KEY) === 'granted') load();
                  } catch (e) {}
                  window.addEventListener('clotab:consent', function (event) {
                    if (event.detail === 'granted') load();
                  });
                })();
              `,
            }}
          />
        ) : null}

        <nav aria-hidden="true" className="sr-only">
          <ul>
            {mainNav.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </body>
    </html>
  );
}
