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
  const body = $('main').text().replace(/\s+/g, ' ').trim();
  return { id: url, title, url, body };
}).sort((a, b) => a.url.localeCompare(b.url));

const temp = mkdtempSync(join(tmpdir(), 'xj-search-'));
try {
  const input = join(temp, 'pages.jsonl');
  const config = join(temp, 'config.json');
  writeFileSync(input, docs.map(doc => JSON.stringify(doc)).join('\n'));
  writeFileSync(config, JSON.stringify({ display: ['title', 'url'] }));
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
  const { results } = await engine.search({ q: 'Rangefind', size: 10 });
  for (const path of ['/projects/rangefind/', '/fr/projets/rangefind/']) {
    assert(results.some(hit => hit.url === path), 'Missing search result ' + path);
  }
  console.log('Verified bilingual search across ' + docs.length + ' public pages');
} finally {
  engine.close();
}
