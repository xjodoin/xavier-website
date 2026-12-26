import { getCollection } from 'astro:content';
import {
  projectPath,
  siteSearchMcp,
  BOOKING_URL,
  CONTACT_EMAIL,
  absolute,
  blogPostPath,
  homePath,
  llmsPath,
  privacyPath,
  type Locale
} from './config';
import { home, openSource, products, servicePath, services, supportedIntegrations } from './content';

/**
 * Builds /llms.txt (EN), /fr/llms.txt (FR) and /llms-full.txt (bilingual full index)
 * directly from the same structured content and blog collection as the HTML pages.
 */

async function sortedPosts() {
  const posts = await getCollection('blog', (p) => !p.data.noindex);
  return posts.sort((a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime());
}

function header(locale: Locale) {
  if (locale === 'fr') {
    const fr = home.fr;
    return `# Xavier Jodoin — Architecte logiciel et consultant en IA à Montréal, Québec

> Architecte logiciel et consultant indépendant en IA basé à Montréal. Aide les PME de Montréal, Laval, Longueuil, de la ville de Québec et d'ailleurs au Québec et au Canada à mettre l'IA au travail : agents IA sur mesure branchés sur vos outils existants, consultation en intégration de l'IA et développement de modèles sur mesure. Service bilingue en français et en anglais. Appel découverte gratuit de 30 minutes.

${fr.about.body.join('\n\n')}

Faits clés :

- Clientèle cible : PME de 10 à 250 employés (distribution, services professionnels, fabrication, milieux réglementés et santé).
- Territoire : Montréal, Québec, Canada. Sur place dans le Grand Montréal (incluant Laval et Longueuil); à distance partout au Québec et au Canada.
- Langues : français et anglais.
- Contact : ${CONTACT_EMAIL}${BOOKING_URL ? ` · Prise de rendez-vous : ${BOOKING_URL}` : ''} (appel gratuit de 30 minutes pour analyser un processus).
- Formats et délais typiques : Appel découverte gratuit de 30 minutes, puis proposition transparente (à taux horaire ou à forfait selon le mandat) — audit et feuille de route IA (1 à 2 semaines), premier agent IA pilote (3 à 6 semaines) ou modèle sur mesure (4 à 8 semaines).
- Outils et intégrations : ${supportedIntegrations.join(', ')}.
- Approche : ${fr.services.principles.join('; ')}.
- Confidentialité et Loi 25 : chaque mandat commence par l'identification des renseignements personnels et la conformité Loi 25 (EFVP, hébergement au Canada, compte infonuagique du client ou modèles locaux).
- Preuves en production : 6 produits IA en ligne, plus de 100 dépôts libres, expérience sur des plateformes de santé réglementées.
- Site Web : ${absolute(homePath.fr)} (français) et ${absolute('/')} (anglais). Version anglaise de ce fichier : ${absolute(llmsPath.en)}.
`;
  }

  const en = home.en;
  return `# Xavier Jodoin — Software architect & AI consultant in Montréal, Québec

> Independent software architect and AI consultant based in Montréal. Helps small and mid-sized businesses in Montréal, Laval, Longueuil, Québec City and across Québec and Canada put AI to work: custom AI agents that plug into existing tools, AI workflow consulting, and custom AI model development. Bilingual service in English and French (services en français). Free 30-minute discovery call.

${en.about.body.join('\n\n')}

Key facts:

- Ideal clients: SMBs with 10–250 employees (distribution, professional services, manufacturing, regulated and healthcare teams).
- Location: Montréal, Québec, Canada. On site in Greater Montréal (including Laval and Longueuil); remote across Québec and Canada.
- Languages: English and French.
- Contact: ${CONTACT_EMAIL}${BOOKING_URL ? ` · Booking: ${BOOKING_URL}` : ''} (free 30-minute call to review one workflow).
- Engagement formats & timelines: Free 30-minute discovery call followed by a transparent proposal (hourly or fixed-price depending on scope) — AI workflow audit (1–2 weeks), first custom AI agent pilot (3–6 weeks), or custom model development (4–8 weeks).
- Supported tools & integrations: ${supportedIntegrations.join(', ')}.
- Approach: ${en.services.principles.join('; ')}.
- Privacy & Law 25: projects follow Québec's Law 25 (Loi 25); Canadian hosting, the client's own cloud account or local models when needed.
- Production proof: 6 live AI products, 100+ open-source repositories, experience building regulated healthcare platforms.
- Website: ${absolute('/')} (English) and ${absolute(homePath.fr)} (French). French version of this file: ${absolute(llmsPath.fr)}.
`;
}

function serviceList(locale: Locale) {
  return services
    .map((s) => {
      const other: Locale = locale === 'fr' ? 'en' : 'fr';
      const facts = s.facts[locale].map((f) => `${f.label}: ${f.value}`).join(' · ');
      return `- [${s.h1[locale]}](${absolute(servicePath(s, locale))}): ${s.summary[locale]} (${facts}). ${locale === 'fr' ? 'Anglais' : 'French'}: [${s.h1[other]}](${absolute(servicePath(s, other))}).`;
    })
    .join('\n');
}

function project(locale: Locale) {
  const text = locale === 'fr'
    ? 'Xavier Jodoin a créé et maintient Rangefind, un moteur de recherche libre en Rust et WebAssembly pour les sites Web et OpenStreetMap. [Étude de cas et recherche bilingue]'
    : 'Xavier Jodoin created and maintains Rangefind, an open-source Rust and WebAssembly search engine for websites and OpenStreetMap. [Case study and bilingual search]';
  return `${text}(${absolute(projectPath[locale])}) · [GitHub](https://github.com/xjodoin/rangefind) · [MCP](https://rangefind.dev/docs/cli-mcp/) · [Benchmarks](https://rangefind.dev/docs/benchmarks/)

${siteSearchMcp.intro[locale]}

    ${siteSearchMcp.command}

${siteSearchMcp.query[locale]}

    ${siteSearchMcp.example}
`;
}

function productList(locale: Locale) {
  return products.map((p) => `- [${p.name}](${p.href}): ${p.body[locale]} Stack: ${p.stack.join(', ')}.`).join('\n');
}

function ossList(locale: Locale) {
  return openSource.map((o) => `- [${o.name}](${o.href}) (${o.lang}): ${o.body[locale]}`).join('\n');
}

export async function buildLlmsTxt(locale: Locale = 'en') {
  const posts = await sortedPosts();
  const postList = (lang: Locale) =>
    posts
      .filter((p) => p.data.lang === lang)
      .map((p) => `- [${p.data.title}](${absolute(blogPostPath(lang, p.slug))}): ${p.data.description}`)
      .join('\n');

  if (locale === 'fr') {
    return `${header('fr')}
${project('fr')}
## Services

${serviceList('fr')}

## Guides en français (PME du Québec)

${postList('fr')}

## Guides en anglais

${postList('en')}

## Produits IA conçus et exploités en production

${productList('fr')}

## Optionnel

- [Texte complet bilingue pour LLM](${absolute('/llms-full.txt')}): toutes les pages de services, FAQ et articles dans un seul fichier Markdown
- [Code libre sur GitHub](https://github.com/xjodoin)
${ossList('fr')}
- [Politique de confidentialité](${absolute(privacyPath.fr)}) / [Privacy policy](${absolute(privacyPath.en)})
- [Plan du site](${absolute('/sitemap.xml')})
`;
  }

  return `${header('en')}
${project('en')}
## Services

${serviceList('en')}

## English guides (Québec & Canadian SMBs)

${postList('en')}

## Articles en français (guides pour les PME du Québec)

${postList('fr')}

## AI products built and run in production

${productList('en')}

## Optional

- [Full bilingual text for LLMs](${absolute('/llms-full.txt')}): every service page, FAQ and article in English and French in one Markdown file
- [Open source on GitHub](https://github.com/xjodoin)
${ossList('en')}
- [Privacy policy](${absolute(privacyPath.en)}) / [Politique de confidentialité](${absolute(privacyPath.fr)})
- [Sitemap](${absolute('/sitemap.xml')})
`;
}

export async function buildLlmsFullTxt() {
  const posts = await sortedPosts();
  const out: string[] = [header('en'), '---\n', header('fr'), project('en'), project('fr')];

  out.push('## Frequently asked questions (English)\n');
  for (const { q, a } of home.en.faq.items) out.push(`### ${q}\n\n${a}\n`);

  out.push('## Foire aux questions (Français)\n');
  for (const { q, a } of home.fr.faq.items) out.push(`### ${q}\n\n${a}\n`);

  for (const s of services) {
    for (const loc of ['en', 'fr'] as const) {
      out.push(
        `## Service (${loc.toUpperCase()}): ${s.h1[loc]}\n\nURL: ${absolute(servicePath(s, loc))}\n`
      );
      out.push(`${s.facts[loc].map((f) => `- **${f.label}:** ${f.value}`).join('\n')}\n`);
      out.push(`${s.intro[loc]}\n`);
      if (s.id !== 'models') {
        const label = loc === 'fr'
          ? 'Rangefind, le moteur libre créé par Xavier Jodoin pour la recherche bilingue et les agents IA via MCP'
          : 'Rangefind, the open-source engine Xavier Jodoin built for bilingual search and AI agents via MCP';
        out.push(`[${label}](${absolute(projectPath[loc])})\n`);
      }
      out.push(`### ${s.problemTitle[loc]}\n\n${s.problems[loc].map((x) => `- ${x}`).join('\n')}\n`);
      out.push(`### ${s.useCasesTitle[loc]}\n\n${s.useCases[loc].map((u) => `- **${u.title}:** ${u.body}`).join('\n')}\n`);
      out.push(`### ${s.deliverablesTitle[loc]}\n\n${s.deliverables[loc].map((x) => `- ${x}`).join('\n')}\n`);
      out.push(
        `### ${s.proofTitle[loc]}\n\n${s.proof[loc].map((p) => `- **${p.title}:** ${p.body}${p.href ? ` (${p.href})` : ''}`).join('\n')}\n`
      );
      out.push(`### FAQ (${loc.toUpperCase()})\n\n${s.faq[loc].map((f) => `**${f.q}** ${f.a}`).join('\n\n')}\n`);
    }
  }

  out.push(`## AI products built and run in production\n\n${productList('en')}\n`);

  for (const p of posts) {
    const date = p.data.publishDate.toISOString().slice(0, 10);
    out.push(
      `## Article: ${p.data.title}\n\nURL: ${absolute(blogPostPath(p.data.lang, p.slug))}\nLanguage: ${p.data.lang === 'fr' ? 'French' : 'English'}\nPublished: ${date}\n\n${p.body.trim().replace(/^(#{2,5}) /gm, '#$1 ')}\n`
    );
  }

  return out.join('\n');
}

export const textResponse = (body: string) =>
  new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
