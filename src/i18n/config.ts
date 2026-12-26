export const SITE_URL = 'https://xavierjodoin.com';
export const CONTACT_EMAIL = 'hello@xavierjodoin.com';
export const SITE_LASTMOD = new Date('2026-12-26T12:00:00Z');
export const BOOKING_URL = (import.meta.env.PUBLIC_BOOKING_URL ?? '').trim();
export const hasBookingUrl = Boolean(BOOKING_URL);

export type Locale = 'en' | 'fr';
export const locales: Locale[] = ['en', 'fr'];

export const htmlLang: Record<Locale, string> = { en: 'en-CA', fr: 'fr-CA' };
export const ogLocale: Record<Locale, string> = { en: 'en_CA', fr: 'fr_CA' };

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
