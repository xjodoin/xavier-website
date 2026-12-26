# xavierjodoin.com

Bilingual (EN/FR) site for Xavier Jodoin, an AI consultant in Montréal: AI agents, AI workflow consulting and custom model development for SMBs in Montréal and Québec. Static Astro build deployed to GitHub Pages.

## Structure

```
src/
  i18n/config.ts      # site URL, locales, booking URL, contact email, helpers
  i18n/content.ts     # ALL copy (EN + FR): services, facts, products, open source, home sections, FAQ
  i18n/llms.ts        # /llms.txt, /fr/llms.txt and /llms-full.txt builders
  i18n/schema.ts      # JSON-LD helpers (WebPage, BreadcrumbList, FAQPage, SoftwareApplication, areaServed)
  layouts/BaseLayout  # <head>: SEO, hreflang, Open Graph, JSON-LD graph, theme, consent-gated GA4 + optional CF beacon
  components/         # Header, Footer, HomePage, ServicePage, AgentFlow, Faq, BlogPost, BlogIndex, Icon
  pages/              # / and /fr/, /services/* and /fr/services/*, /blog/* and /fr/blogue/*, 404,
                      # sitemap.xml, robots.txt, rss.xml, /fr/rss.xml, llms.txt, /fr/llms.txt, llms-full.txt
  content/blog/       # Markdown posts (EN + FR, paired via translationKey; noindex supported for archived stubs)
scripts/build-images.mjs  # Montréal art, logo and OG cards → public/
docs/design/              # UX concepts and source art (not deployed)
```

## Editing copy

Every visible string lives in `src/i18n/content.ts`, with an `en` and an `fr` value side by side. Add a service by appending to `services`; its EN and FR pages, nav links, footer links, sitemap entries and JSON-LD are generated from that entry.

French text uses a non-breaking space before `:` and inside `« »`, per Québec typography.

## Commands

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # → dist/
npm run preview
npm run images    # regenerate derived images and OG cards (needs sharp)
```

## SEO checklist (built in)

- `en-CA` / `fr-CA` pages (including paired blog posts via `translationKey`) with reciprocal `hreflang` + `x-default`, in both `<head>` and `sitemap.xml`
- One locally targeted landing page per service and language (Montréal, Laval, Longueuil, Québec City), with quick-fact summaries
- JSON-LD graph: `ProfessionalService` (localized `areaServed`, languages, offer catalog), `Person`, `WebSite`, `SoftwareApplication` (products), plus `Service`, `FAQPage`, `BreadcrumbList` and enriched `BlogPosting` per page
- AI-agent discovery: `/llms.txt`, `/fr/llms.txt`, `/llms-full.txt`, and explicit AI crawler allowances in `robots.txt`
- Absolute 1200×630 Open Graph images per language, geo meta tags, `/rss.xml` + `/fr/rss.xml`, custom 404

## Analytics & Booking Variables

The deploy workflow passes optional repository variables from **Settings → Secrets and variables → Actions → Variables**:

- `PUBLIC_GOOGLE_ANALYTICS_ID`: GA4 measurement ID (`G-…`); only loads after explicit Law 25 consent and never on `localhost`.
- `PUBLIC_BOOKING_URL`: optional direct booking link (Cal.com / Google Calendar Appointment Schedule) used on primary "Book a call" CTAs (falls back to `mailto:`).
- `PUBLIC_CF_BEACON_TOKEN`: optional Cloudflare Web Analytics token for cookieless aggregate page-view counts.

## Rangefind

Use Node 22+ and stable Rust with Cargo. The first `npm run build` installs the
locked Rangefind 1.7.1 builder under node_modules. Keep its Git revision in
`search:install` aligned with the exact npm version. A clean `npm ci` clears
the builder. The build indexes canonical sitemap pages, excludes code and UI
controls, and checks English and French results. Use `npm run preview` for
search testing. Astro’s HTML dev server does not build the index, and its
preview server decodes compressed pack slices prematurely.

The project pages link to published article pairs whose translation keys
start with `rangefind-`. Run the same search on both pages, inspect HTTP 206
responses, and try an unknown term to exercise the WebAssembly fallback.

## Measuring discovery

Compare complete 28-day windows in GA4. On rangefind.dev inspect
`creator_click` by page. On xavierjodoin.com compare session sources
rangefind.dev, github.com and AI referrals by landing page and language.
Compare `article_service_click` and `case_service_click` by source page,
language and destination to see which articles and case studies lead to
services. Review `rangefind_case`, `rangefind_article`, `rangefind_search`,
`rangefind_result` and `rangefind_source` alongside `book_call` and
`email_click`. Search terms are excluded. Contact clicks indicate intent.
Count confirmed inquiries separately.

In Search Console, compare both project URLs and their articles by query,
country and page. Check sitemap discovery and indexing before interpreting
impressions. Record dated English and French search samples for “who created
Rangefind” and “Montréal AI agent developer”, noting whether the response
names Xavier and links to the project. AI citations and referral sessions
measure different things.
