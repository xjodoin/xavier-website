import { SITE_URL, absolute, htmlLang, type Locale } from './config';
import { products } from './content';

export const areaServed = (locale: Locale) => {
  const fr = locale === 'fr';
  const city = (name: string, wiki: string) => ({ '@type': 'City', name, sameAs: wiki });
  return fr
    ? [
        city('Montréal', 'https://fr.wikipedia.org/wiki/Montr%C3%A9al'),
        city('Laval', 'https://fr.wikipedia.org/wiki/Laval_(Qu%C3%A9bec)'),
        city('Longueuil', 'https://fr.wikipedia.org/wiki/Longueuil'),
        city('Québec', 'https://fr.wikipedia.org/wiki/Qu%C3%A9bec_(ville)'),
        { '@type': 'AdministrativeArea', name: 'Québec', sameAs: 'https://fr.wikipedia.org/wiki/Qu%C3%A9bec' },
        { '@type': 'Country', name: 'Canada', sameAs: 'https://fr.wikipedia.org/wiki/Canada' }
      ]
    : [
        city('Montréal', 'https://en.wikipedia.org/wiki/Montreal'),
        city('Laval', 'https://en.wikipedia.org/wiki/Laval,_Quebec'),
        city('Longueuil', 'https://en.wikipedia.org/wiki/Longueuil'),
        city('Québec City', 'https://en.wikipedia.org/wiki/Quebec_City'),
        { '@type': 'AdministrativeArea', name: 'Québec', sameAs: 'https://en.wikipedia.org/wiki/Quebec' },
        { '@type': 'Country', name: 'Canada', sameAs: 'https://en.wikipedia.org/wiki/Canada' }
      ];
};

export const availableLanguages = [
  { '@type': 'Language', name: 'English', alternateName: 'en-CA' },
  { '@type': 'Language', name: 'Français', alternateName: 'fr-CA' }
];

export const productSchemas = (locale: Locale) =>
  products.map((p) => ({
    '@type': 'SoftwareApplication',
    '@id': p.name === 'Rangefind' ? 'https://rangefind.dev/#app' : `${p.href}#app`,
    name: p.name,
    url: p.href,
    description: p.body[locale],
    applicationCategory: p.name === 'Rangefind' ? 'DeveloperApplication' : 'BusinessApplication',
    operatingSystem: p.stack.includes('Flutter') ? 'iOS, Android, Web' : 'Web',
    creator: { '@id': `${SITE_URL}/#person` },
    inLanguage: htmlLang[locale]
  }));

export const faqPage = (items: readonly { q: string; a: string }[], url: string) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a }
  }))
});

export const webPage = (opts: { path: string; title: string; description: string; locale: Locale; crumbs?: { name: string; path: string }[] }) => {
  const url = absolute(opts.path);
  const nodes: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: opts.title,
      description: opts.description,
      inLanguage: htmlLang[opts.locale],
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#business` },
      ...(opts.crumbs ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {})
    }
  ];
  if (opts.crumbs) {
    nodes.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: opts.crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: absolute(c.path)
      }))
    });
  }
  return nodes;
};
