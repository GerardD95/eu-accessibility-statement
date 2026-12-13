import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { LANGS, defaults, renderHtml, renderText, validate } from '../src/statement.js';
import { ownModel } from '../src/content.js';
import { INDEXNOW_KEY } from '../build.mjs';

test('generator renders all languages in html and text', () => {
  for (const l of LANGS) {
    const m = { ...defaults(), org: 'Acme BV', contact: 'a@b.nl' };
    assert.ok(renderHtml(m, l).includes('Acme BV'), l);
    assert.ok(renderText(m, l).includes('Acme BV'), l);
  }
});

test('html output escapes user input', () => {
  const html = renderHtml({ ...defaults(), org: '<script>alert(1)</script>' }, 'en');
  assert.ok(!html.includes('<script>'));
  assert.ok(html.includes('&lt;script&gt;'));
});

test('own statement renders for every language', () => {
  for (const l of LANGS) assert.ok(renderText(ownModel(l), l).length > 200);
});

const ROOT = new URL('..', import.meta.url).pathname;
test('built site has every page with lang, title, h1, main, skip link, JSON-LD, hreflang', () => {
  const files = ['en', 'nl', 'de'].flatMap((l) => ['', 'applies/', 'include/', 'sources/', 'accessibility/'].map((s) => `docs/${l}/${s}index.html`));
  for (const f of files) {
    const h = readFileSync(join(ROOT, f), 'utf8');
    assert.match(h, /<html lang="(en|nl|de)"/, f);
    assert.match(h, /<title>[^<]+<\/title>/, f);
    assert.equal((h.match(/<h1[ >]/g) || []).length, 1, f + ' h1');
    assert.match(h, /<main id="main"/, f);
    assert.match(h, /href="#main"/, f);
    assert.match(h, /hreflang="x-default"/, f);
    for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
    assert.match(h, /application\/ld\+json/, f);
  }
});

test('sitemap, robots and IndexNow key are consistent', () => {
  const sm = readFileSync(join(ROOT, 'docs/sitemap.xml'), 'utf8');
  const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(urls.length >= 15);
  for (const u of urls) {
    const path = new URL(u).pathname.replace('/eu-accessibility-statement', '');
    assert.ok(existsSync(join(ROOT, 'docs', path, path.endsWith('/') ? 'index.html' : '')), u);
  }
  assert.match(readFileSync(join(ROOT, 'docs/robots.txt'), 'utf8'), /Sitemap:/);
  assert.equal(readFileSync(join(ROOT, `docs/${INDEXNOW_KEY}.txt`), 'utf8').trim(), INDEXNOW_KEY);
});

test('defaults claim nothing and are honest', () => {
  const d = defaults();
  assert.deepEqual(d.features, []);
  assert.deepEqual(d.exemptions, []);
  assert.equal(d.status, 'unassessed');
  for (const l of LANGS) assert.ok(!renderText(d, l).includes('- '), l);
});

test('validate requires identity, contact and issues for partial status', () => {
  assert.deepEqual(validate(defaults()).missing, ['org', 'url', 'email']);
  const base = { ...defaults(), org: 'A', url: 'https://a.nl', email: 'a@a.nl' };
  assert.equal(validate(base).ok, true);
  assert.equal(validate({ ...base, status: 'partial' }).issuesNeeded, true);
  assert.equal(validate({ ...base, status: 'partial', issues: [{ what: 'x' }] }).ok, true);
});

test('NL and DE statements name their own authority only', () => {
  assert.ok(renderText({ ...defaults(), country: 'NL' }, 'de').includes('ACM'));
  assert.ok(renderText({ ...defaults(), country: 'DE' }, 'nl').includes('MLBF'));
  assert.ok(!renderText({ ...defaults(), country: 'DE' }, 'de').includes('ACM'));
});
