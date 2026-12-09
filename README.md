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
