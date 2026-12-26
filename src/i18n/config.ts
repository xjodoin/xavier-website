export const SITE_URL = 'https://xavierjodoin.com';
export const CONTACT_EMAIL = 'hello@xavierjodoin.com';
export const SITE_LASTMOD = new Date('2026-12-26T12:00:00Z');
export const BOOKING_URL = (import.meta.env.PUBLIC_BOOKING_URL ?? '').trim();
export const hasBookingUrl = Boolean(BOOKING_URL);

export type Locale = 'en' | 'fr';
export const locales: Locale[] = ['en', 'fr'];

export const htmlLang: Record<Locale, string> = { en: 'en-CA', fr: 'fr-CA' };
export const ogLocale: Record<Locale, string> = { en: 'en_CA', fr: 'fr_CA' };

export const siteSearchMcp = {
  command: `npx --yes rangefind-mcp@0.4.0 --index xavier=${SITE_URL}/rangefind/`,
  example: JSON.stringify({ index: 'xavier', q: 'Rangefind', size: 8 }),
  intro: {
    en: 'To search this public site from an AI assistant, configure the following local MCP server command with Node.js 22 or newer.',
    fr: 'Pour chercher sur ce site public avec un assistant IA, configurez cette commande de serveur MCP local avec Node.js 22 ou une version plus récente.'
  },
  query: {
    en: 'Call rangefind_search with the following arguments. Resolve each result path against https://xavierjodoin.com/ and open the page to verify its content before citing it.',
    fr: 'Appelez rangefind_search avec les paramètres suivants. Ajoutez le chemin de chaque résultat à https://xavierjodoin.com et ouvrez la page pour vérifier son contenu avant de la citer.'
  }
};
export const projectPath = { en: '/projects/rangefind/', fr: '/fr/projets/rangefind/' };
export const homePath: Record<Locale, string> = { en: '/', fr: '/fr/' };
export const llmsPath: Record<Locale, string> = { en: '/llms.txt', fr: '/fr/llms.txt' };
export const rssPath: Record<Locale, string> = { en: '/rss.xml', fr: '/fr/rss.xml' };

export const absolute = (path: string) => new URL(path, SITE_URL).toString();

const subjectFor = (locale: Locale) =>
  locale === 'fr' ? 'Projet IA — appel découverte' : 'AI project — discovery call';

export const mailto = (locale: Locale) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subjectFor(locale))}`;

export const bookingHref = (locale: Locale) => BOOKING_URL || mailto(locale);

export const gmailCompose = (locale: Locale) =>
  `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(subjectFor(locale))}`;

export const blogPostPath = (lang: Locale, slug: string) =>
  lang === 'fr' ? `/fr/blogue/${slug}/` : `/blog/${slug}/`;

/** Alternate URLs for a page, keyed by locale. Used for hreflang + the language switch. */
export type Alternates = Partial<Record<Locale, string>>;

export const privacyPath: Record<Locale, string> = { en: '/privacy/', fr: '/fr/confidentialite/' };
