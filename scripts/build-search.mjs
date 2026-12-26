import { load } from 'cheerio';
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { createNodeSearch } from 'rangefind/node';

const builder = 'node_modules/.rangefind/bin/rangefind-build';
if (!existsSync(builder)) execFileSync('npm', ['run', 'search:install'], { stdio: 'inherit' });

// Only index public, canonical HTML. Never include archived posts or script text.
const xml = load(readFileSync('dist/sitemap.xml'), { xml: true });
const docs = xml('loc').toArray().map(el => {
  const canonical = xml(el).text();
  const url = new URL(canonical).pathname;
  const $ = load(readFileSync(join('dist', url, 'index.html')));
  assert.equal($('link[rel=canonical]').attr('href'), canonical);
  assert.doesNotMatch($('meta[name=robots]').attr('content') ?? '', /noindex/i);
  assert.equal($('h1').length, 1, url);
  $('script, style, nav, aside, code, [data-search-ignore]').remove();
  const title = $('h1').text().trim();
  // Use the localized service or software name as a separate topic. Keep the H1 for display.
  const topic = $('h1').attr('data-search-topic') ?? '';
  const body = $('main').text().replace(/\s+/g, ' ').trim();
  return { id: url, title, url, body, topic };
}).sort((a, b) => a.url.localeCompare(b.url));

const temp = mkdtempSync(join(tmpdir(), 'xj-search-'));
try {
  const input = join(temp, 'pages.jsonl');
  const config = join(temp, 'config.json');
  writeFileSync(input, docs.map(doc => JSON.stringify(doc)).join('\n'));
  writeFileSync(config, JSON.stringify({
    display: ['title', 'url'],
    fields: [
      { name: 'title', weight: 4.5, b: 0.55, phrase: true },
      { name: 'topic', weight: 3, b: 0, phrase: true },
      { name: 'body', weight: 1, b: 0.75 }
    ]
  }));
  execFileSync(builder, ['--input', input, '--config', config, '--output', 'dist/rangefind'], { stdio: 'inherit' });
} finally {
  rmSync(temp, { recursive: true, force: true });
}
for (const [specifier, name] of [['rangefind', 'rangefind_wasm.mjs'], ['rangefind/rangefind_wasm.wasm', 'rangefind_wasm.wasm'], ['rangefind/osm','osm.mjs']]) {
  copyFileSync(fileURLToPath(import.meta.resolve(specifier)), join('dist/rangefind', name));
}

const engine = await createNodeSearch({ baseUrl: './dist/rangefind' });
try {
  assert.equal(engine.summary.total, docs.length);
  for (const [q, path] of [
    ['AI consultant Montreal', '/services/ai-consulting/'],
    ['AI consulting Montreal', '/services/ai-consulting/'],
    ['consultant IA Montréal', '/fr/services/consultation-ia/'],
    ['AI agents', '/services/ai-agents/'],
    ['agents IA', '/fr/services/agents-ia/'],
    ['Law 25', '/blog/quebec-law-25-generative-ai-smb/'],
    ['Loi 25', '/fr/blogue/loi-25-ia-generative-pme/']
  ]) {
    const { results } = await engine.search({ q, size: 1 });
    assert.equal(results[0]?.url, path, 'Unexpected first result for ' + q);
  }
  const { results } = await engine.search({ q: 'Rangefind', size: 2 });
  for (const path of ['/projects/rangefind/', '/fr/projets/rangefind/']) {
    assert(results.some(hit => hit.url === path), 'Missing search result ' + path);
  }
  console.log('Verified bilingual search across ' + docs.length + ' public pages');
} finally {
  engine.close();
}
