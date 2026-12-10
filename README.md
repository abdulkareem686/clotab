# Clotab — International Web Development Agency

A complete, production-oriented marketing website for **Clotab**, built to the specification in
`Clotab Master Development Prompt (Updated Edition)`.

Thirty-nine content routes: a twelve-section homepage, ten About pages, a services directory with
twelve dedicated service pages, a filterable portfolio with nine case studies, reviews, a validated
contact pipeline, legal pages, and branded 404/500 experiences — plus sitemap, robots, manifest and
the contact API.

---

## Status — read this before launch

Everything in the specification that can be built without client-supplied material **is built and
verified**. A small number of items can only be completed by Clotab, and each is *visibly labelled in
the interface* rather than filled with invented content:

| Item | Current state | Where to change it |
| --- | --- | --- |
| Client testimonials | Six entries render with a visible **Sample** badge | `src/data/reviews.ts` → set real quotes and `sample: false` |
| Portfolio projects | Nine **concept projects**, each labelled "Concept" on the card and page | `src/data/projects.ts` → replace with verified case studies, set `liveUrl` |
| Client logos | Six clearly marked "Logo slot" tiles, no invented brands | `src/components/sections/home-sections.tsx` (`ClientsSection`) |
| Team profiles | Role descriptions only — no invented names or photos | `src/app/about/meet-our-team` content in `src/data/about.ts` |
| Social URLs | Rendered as non-links marked "soon" | `siteConfig.socials` in `src/data/site.ts` |
| Governing law | `[JURISDICTION]` placeholder in Terms | `src/app/terms-and-conditions/page.tsx` |
| Email / database delivery | Requires `RESEND_API_KEY` and/or `DATABASE_URL` | `.env.example` → `.env.local` |

The production build, strict type check and link audit all pass. Playwright smoke tests are included;
installing the browser binary is the only step they need.

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router, React 19) |
| Language | TypeScript, `strict: true` |
| Styling | Tailwind CSS 3.4 with a custom brand token layer |
| Motion | Framer Motion (+ `prefers-reduced-motion` handling everywhere) |
| 3D | Three.js, dynamically imported, WebGL fallback |
| Icons | Lucide |
| Validation | Zod (shared between client form and server route) |
| Data | Typed content modules + optional PostgreSQL (`postgres`) |
| Email | Resend REST API (no SDK dependency) |

---

## Quick start

```bash
npm install
cp .env.example .env.local     # optional: the site runs without any secrets
npm run dev                    # http://localhost:3000
```

Node 20.9+ is required (developed on Node 24).

### Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (all 31 routes statically generated) |
| `npm start` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` in strict mode |
| `npm run lint` | Next.js lint |
| `npm run qa:links` | Static audit of every internal link against real routes and data |
| `npm run qa:e2e` | Playwright smoke suite (run `npx playwright install chromium` first) |

---

## Project structure

```
src/
├── app/
│   ├── page.tsx                    # Homepage — 12 sections
│   ├── about/page.tsx              # About hub
│   ├── about/[slug]/page.tsx       # Ten About pages (static params)
│   ├── services/page.tsx           # Service directory
│   ├── services/[slug]/page.tsx    # Twelve service pages
│   ├── work/page.tsx               # Filterable portfolio
│   ├── work/[slug]/page.tsx        # Nine concept case studies
│   ├── reviews/page.tsx
│   ├── contact/page.tsx
│   ├── privacy-policy/page.tsx
│   ├── terms-and-conditions/page.tsx
│   ├── api/contact/route.ts        # Validated, rate-limited inquiry endpoint
│   ├── not-found.tsx  error.tsx  global-error.tsx
│   ├── sitemap.ts  robots.ts  manifest.ts  icon.png
│   └── layout.tsx  globals.css
├── components/
│   ├── navigation/     # Sticky header, mega dropdowns, mobile drawer
│   ├── footer/         # Exactly five sections + copyright strip
│   ├── hero/           # Editorial hero + Three.js scene
│   ├── sections/       # Homepage and About content sections
│   ├── cards/          # Service, project, review, feature cards, gallery
│   ├── forms/          # Contact form with field-level errors
│   ├── chat/           # Brand-green floating chat + WhatsApp handoff
│   ├── animations/     # Reveal / stagger wrappers
│   ├── layout/         # Page hero, legal layout, consent banner
│   └── ui/             # Button, accordion, logo, headings, icons
├── data/               # All editable content (site, about, services, projects, reviews, faqs, home)
└── lib/                # validation, rate-limit, inquiries, email, seo, json-ld, accents, utils
```

```
public/brand/   clotab-logo.png, clotab-logo-on-dark.png, og-image.png, source JPEG
public/covers/  Nine generated SVG cover illustrations
public/icons/   App icons
db/schema.sql   Contact inquiry table
tests/          Playwright smoke suite
scripts/        check-links.mjs
```

---

## Brand system

Tokens live in `tailwind.config.ts` and are used everywhere; no ad-hoc hex values in components.

| Token | Hex | Usage |
| --- | --- | --- |
| `brand-green` | `#06FE24` | Primary CTAs, accents, active states |
| `brand-black` | `#030303` | Headings, dark sections, footer |
| `brand-lavender` | `#D4D6F5` | Section backgrounds, decorative surfaces |
| `brand-white` | `#F8F9FF` | Page and card backgrounds |
| `brand-gray` | `#6B6C80` | Secondary text and metadata |
| `brand-deep-green` | `#0A8F1C` | Green text on light surfaces (AA contrast) |
| `accent-violet` | `#7C3AED` | Category indicators |
| `accent-cyan` | `#00D4FF` | Technical accents |
| `accent-orange` | `#FF9F1C` | Category markers |
| `accent-pink` | `#FF3D9A` | Creative markers |

Typography: **Plus Jakarta Sans** for display, **Inter** for body, both loaded through
`next/font/google` with `display: swap` and CSS variable binding (no layout shift).

### Logo rules

`public/brand/clotab-logo-source.jpg` is the supplied official artwork and is never edited.

Derivatives are generated from it mechanically — shapes untouched:

- `clotab-logo.png` — background removed, transparent, for light surfaces.
- `clotab-logo-on-dark.png` — same artwork with the dark wordmark recoloured to near-white for the
  black footer. The green swoosh and all letterforms are unchanged.
- `src/app/icon.png`, `public/icons/*` — the official "C" mark on a black tile for favicons.

The logo is always rendered from these image files. It is never recreated with text, CSS or SVG
letterforms, and its proportions are preserved by fixed aspect-ratio `next/image` usage.

---

## Editing content

All copy lives in typed modules under `src/data/`; components contain no content.

- `site.ts` — brand details, contact channels, navigation, footer links, social URLs.
- `home.ts` — homepage section copy (hero, intro, about, why-choose, process, clients, final CTA).
- `about.ts` — ten About pages as structured blocks (`prose`, `pillars`, `steps`, `checks`,
  `timeline`, `quote`). Add a page by adding an object; the route, sitemap entry and hub card appear
  automatically.
- `services/core.ts`, `services/specialized.ts` — twelve service pages with problems, features,
  benefits, process, technologies and FAQs.
- `projects.ts` — portfolio entries, categories and case-study structure.
- `reviews.ts` — testimonials with an explicit `sample` flag.
- `faqs.ts` — general FAQ list used on home, services and contact.

Because these are typed, a missing field is a build error rather than a broken page.

### Home page composition

The homepage is assembled in `src/components/sections/home-sections.tsx` and deliberately mixes
compositions rather than repeating one card grid:

- **Hero** — CSS entrance animation, server-rendered 3D composition, floating interface previews.
- **Services** — a bento: one dark "most requested" card spanning two columns with feature bullets,
  six service tiles, and a green directory tile that closes the grid exactly.
- **Why choose** — sticky editorial column with an "08 standards" panel beside an eight-item
  two-column list.
- **Process** — a snap-scrolling horizontal stage carousel; each card carries its own progress rail.
- **Selected work** — a full-width showcase split into a browser-framed preview and an editorial
  content column, with two supporting project cards beneath.
- **Portfolio** — an asymmetric gallery with hover overlays, followed by the reviews bento (one dark
  pull-quote card, two review cards, and a green policy strip).

### About section design

The ten About pages use a product-interface language rather than a document layout:

- `src/app/about/page.tsx` — a bento index: one featured "start here" chapter card spanning a 2×2
  cell, nine chapter tiles, and a green next-step tile that completes the grid on every breakpoint.
- `src/components/sections/about-chapters.tsx` — a sticky chapter switcher (pinned under the header,
  horizontally scrollable on small screens) and the previous/next pager before the closing CTA.
- `src/components/sections/about-blocks.tsx` — the block renderer. Each block type has its own
  composition: framed prose with a sticky module label, capability cards in a three-column grid
  (the final card widens when a row would otherwise be orphaned), a numbered step timeline, a
  "verified at delivery" checklist panel, a snap-scrolling stage timeline, and a dark pull-quote.
- `AboutVisual` — the hero's app-window card: browser chrome, chapter progress bar, metadata and a
  link to the next chapter.

Adding a chapter to `about.ts` requires no layout work: the index tile, switcher entry, sitemap
entry, pager links and hero card all derive from the array order.

---

## Contact pipeline

```
Browser form (Zod, inline errors)
   → POST /api/contact
       → rate limit (sliding window, per IP)
       → honeypot check (hidden `companyWebsite` field)
       → server-side Zod validation + control-character sanitisation
       → persist  (PostgreSQL if DATABASE_URL, else .data/inquiries.jsonl)
       → email    (Resend REST, if RESEND_API_KEY)
       → webhook  (optional CONTACT_WEBHOOK_URL)
   → 200 only when at least one channel accepted the inquiry
```

Design decisions worth knowing:

- A submission **never** reports success unless it was stored, emailed or forwarded. If every channel
  fails the API returns `502` and the form states that nothing was submitted.
- Raw IP addresses are never stored — only a salted SHA-256 hash, used for abuse investigation.
- The honeypot returns a neutral 200 to bots without creating a record.
- Rate limiting is in-process; for multi-instance serverless deployments, replace `src/lib/rate-limit.ts`
  with a Redis-backed store (the interface is one function).

### Database (optional)

```bash
psql "$DATABASE_URL" -f db/schema.sql
```

Then set `DATABASE_URL` in `.env.local`. Without it, inquiries append to `.data/inquiries.jsonl`
(git-ignored), which is appropriate for a single-instance or self-hosted deployment.

### Email (optional)

Create a Resend key, verify your sending domain, and set `RESEND_API_KEY`, `CONTACT_INBOX` and
`CONTACT_FROM`. Any SMTP or API provider can be substituted by editing `src/lib/email.ts`.

---

## Security

`next.config.ts` sets, for every route:

- Content-Security-Policy (self-only sources, `frame-ancestors 'none'`, `object-src 'none'`)
- Strict-Transport-Security (2 years, includeSubDomains, preload)
- X-Frame-Options `DENY`, X-Content-Type-Options `nosniff`
- Referrer-Policy `strict-origin-when-cross-origin`
- Permissions-Policy (camera, microphone, geolocation disabled)
- Cross-Origin-Opener-Policy `same-origin`

`script-src` includes `'unsafe-inline'` because Next.js injects inline bootstrap script while all
pages are statically generated. **Upgrade path:** add a middleware that generates a per-request
nonce, set `script-src 'nonce-…' 'strict-dynamic'`, and accept dynamic rendering for the affected
routes.

Secrets are read only in server code (`route.ts`, `lib/*.ts`). No secret is prefixed `NEXT_PUBLIC_`
except the analytics domain and Turnstile site key, which are public by design.

---

## Accessibility (WCAG 2.1 AA target)

- Semantic landmarks, one `h1` per page, ordered headings, skip link to `#main`.
- Visible focus rings on light and dark surfaces; `:focus-visible` never removed.
- Dropdowns are buttons with `aria-expanded`/`aria-haspopup`, closable with Escape.
- Accordion uses `aria-expanded` + `aria-controls` with labelled regions.
- Form fields have associated labels, `aria-invalid`, `aria-describedby` error text and a live region
  for submission status.
- Touch targets ≥ 44×44 px; no page scrolls horizontally at 320 px.
- All motion is disabled or reduced under `prefers-reduced-motion`.
- Green on white uses Deep Green `#0A8F1C`; text on Brand Green is always black.

---

## Performance & SEO

- All content routes are statically generated; only `/api/contact` is dynamic.
- Images: `next/image` with AVIF/WebP, explicit dimensions, `priority` only on the first visible
  image; SVG covers are served unoptimised by design.
- Three.js is dynamically imported on the client only, with a CSS fallback if WebGL is unavailable.
- Unique title/description, canonical URLs, Open Graph + Twitter cards, `sitemap.xml`, `robots.txt`,
  PWA manifest, and JSON-LD for Organization, WebSite, Service, FAQPage and BreadcrumbList.
- Fonts are self-hosted at build time by `next/font`, eliminating render-blocking Google requests.

---

## Deployment

### Vercel (recommended)

1. Push the repository to GitHub and import it in Vercel.
2. Add environment variables from `.env.example` (`NEXT_PUBLIC_SITE_URL` is required for canonical
   URLs and the sitemap).
3. Deploy. Build command `npm run build`, output handled automatically.

### Docker

```bash
docker build -t clotab .
docker run -p 3000:3000 --env-file .env.local clotab
```

The provided `Dockerfile` uses a multi-stage build on `node:22-alpine`.

### Self-hosted checklist

- Terminate TLS at a proxy (Caddy, Nginx, Cloudflare) and keep HSTS enabled.
- Ensure the process can write `.data/` if you are not using PostgreSQL.
- Run `npm run build && npm start`, or `next start` behind the proxy.
- Point uptime monitoring at `/` and `/api/contact` (a `GET` returns 405 by design — monitor it as a
  liveness signal, not an availability endpoint).

---

## Testing & QA

```bash
npm run typecheck     # passes (strict)
npm run build         # passes — 47 generated pages, 39 content routes
npm run qa:links      # every internal link resolves
npm run qa:e2e        # after: npx playwright install chromium
```

### Verified in this build

| Check | Result |
| --- | --- |
| `tsc --noEmit` (strict) | No errors |
| `next build` | 47 pages generated, no warnings |
| Browser QA at 1440px and 390px | 0px horizontal overflow on home, about, services, work, reviews, contact |
| Browser console / page errors | None on any checked route |
| Lazy imagery | All covers and logos load on scroll; no broken images |
| Internal links | All resolve to a real route or asset |

The Playwright suite covers: every route rendering without console errors, desktop dropdowns, the
mobile drawer, portfolio filtering, FAQ accordions, contact validation (including the guarantee that
an invalid submission never shows a success state), the chat drawer, the 404 page, and horizontal
overflow at 320 px.

### Motion strategy

Scroll reveals are CSS transitions driven by a single `IntersectionObserver` controller, with a
scroll/resize fallback and a last-resort timeout. The hidden state only applies when `html.js` is
present (set before first paint), so with JavaScript disabled every section renders fully visible.
The homepage hero deliberately uses a CSS entrance animation instead of a reveal wrapper, so the
headline paints with the server response rather than after hydration.

The hero's three-dimensional composition is server-rendered as a static orbit/rings graphic, and
Three.js mounts over it on the client only when WebGL is available. Visitors on devices without
WebGL therefore see a finished composition rather than an empty column.

### If you see "Cannot find module './611.js'" or blank chunk errors

`next dev`, `next build` and `next start` all write to the same `.next` directory. Running two of them
at once — or building while `npm run dev` is open — replaces the webpack chunks underneath the
running server, which produces errors such as `Cannot find module './897.js'`,
`vendor-chunks/next.js` or `Cannot read properties of undefined (reading '/_app')`.

Fix, every time:

```bash
# stop every running Next process first (dev server, preview server)
npm run clean      # deletes .next
npm run dev        # rebuilds from scratch
```

Never keep `npm start` running while developing; use one at a time. `npm run dev:clean` does the clean
and start in a single step.

---

## Known limitations (deliberate)

- The floating chat has **no live agent backend**. It says so in the panel and hands the typed message
  to WhatsApp with the text pre-filled. This is honest by design; replace `ChatWidget`'s `send` method
  when a real support channel exists.
- Analytics is off until configured; the consent banner only appears when
  `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` is set.
- Sitemap and canonical URLs use `NEXT_PUBLIC_SITE_URL`; until that is set to the real domain, they
  point at `https://clotab.com`.
- Legal pages are thorough drafts for counsel review, not legal advice.

---

© Clotab. All rights reserved.
