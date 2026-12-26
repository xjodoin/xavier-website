import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { projectPath, SITE_LASTMOD, absolute, blogPostPath, htmlLang, privacyPath, type Locale } from '../i18n/config';
import { services, servicePath } from '../i18n/content';

type Entry = { loc: string; alternates?: Partial<Record<Locale, string>>; lastmod?: Date; priority: number };

export const GET: APIRoute = async () => {
  const pairs: Partial<Record<Locale, string>>[] = [
    { en: '/', fr: '/fr/' },
    projectPath,
    ...services.map((s) => ({ en: servicePath(s, 'en'), fr: servicePath(s, 'fr') })),
    { en: privacyPath.en, fr: privacyPath.fr },
    { en: '/blog/', fr: '/fr/blogue/' },
    { en: '/cococolor/', fr: '/fr/cococouleur/' },
    { en: '/cococolor/privacy/', fr: '/fr/cococouleur/confidentialite/' },
    { en: '/cococolor/support/', fr: '/fr/cococouleur/soutien/' }
  ];

  const entries: Entry[] = [];
  for (const alt of pairs) {
    for (const path of Object.values(alt)) {
      entries.push({
        loc: path!,
        alternates: alt,
        lastmod: SITE_LASTMOD,
        priority: path === '/' || path === '/fr/' ? 1 : Object.values(privacyPath).includes(path!) ? 0.2 : path === '/blog/' || path === '/fr/blogue/' ? 0.6 : 0.9
      });
    }
  }

  const posts = (await getCollection('blog', (p) => !p.data.noindex)).sort(
    (a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime()
  );

  const byKey = new Map<string, Partial<Record<Locale, string>>>();
  for (const p of posts) {
    if (!p.data.translationKey) continue;
    const alt = byKey.get(p.data.translationKey) ?? {};
    alt[p.data.lang] = blogPostPath(p.data.lang, p.slug);
    byKey.set(p.data.translationKey, alt);
  }

  for (const p of posts) {
    const loc = blogPostPath(p.data.lang, p.slug);
    const alt = p.data.translationKey ? byKey.get(p.data.translationKey) : undefined;
    entries.push({
      loc,
      alternates: alt && alt.en && alt.fr ? alt : undefined,
      lastmod: p.data.updatedDate ?? p.data.publishDate,
      priority: 0.7
    });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries
  .map(
    (e) => `  <url>
    <loc>${absolute(e.loc)}</loc>${e.lastmod ? `\n    <lastmod>${e.lastmod.toISOString().slice(0, 10)}</lastmod>` : ''}
    <priority>${e.priority.toFixed(1)}</priority>${
      e.alternates
        ? Object.entries(e.alternates)
            .map(([l, p]) => `\n    <xhtml:link rel="alternate" hreflang="${htmlLang[l as Locale]}" href="${absolute(p!)}"/>`)
            .join('') + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(e.alternates.en!)}"/>`
        : ''
    }
  </url>`
  )
  .join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
