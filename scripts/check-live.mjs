// Browser check: axe-core (WCAG 2.2 AA tags), horizontal overflow, console errors, screenshots.
// Usage: node scripts/check-live.mjs [baseUrl]   (default: serves ./docs locally under /eu-accessibility-statement/)
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = '/eu-accessibility-statement';
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain' };

let base = process.argv[2];
let server;
if (!base) {
  server = createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (!p.startsWith(BASE)) { res.writeHead(404).end(); return; }
    p = p.slice(BASE.length) || '/';
    let f = join(ROOT, 'docs', p);
    if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
    if (!existsSync(f)) { res.writeHead(404).end('nf'); return; }
    res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream' }).end(readFileSync(f));
  }).listen(0);
  base = `http://localhost:${server.address().port}${BASE}`;
}
base = base.replace(/\/$/, '');

const pages = [''].concat(['nl', 'de', 'en'].flatMap((l) => ['', 'applies/', 'include/', 'sources/', 'accessibility/'].map((s) => `${l}/${s}`)));
const shotDir = join(ROOT, 'shots');
mkdirSync(shotDir, { recursive: true });
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
let failures = 0;

for (const [w, h] of [[1280, 900], [360, 740]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  for (const p of pages) {
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    const resp = await page.goto(`${base}/${p}`, { waitUntil: 'networkidle' });
    await page.addScriptTag({ content: axeSource });
    const res = await page.evaluate(() =>
      axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } }),
    );
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    const bad = res.violations;
    const status = resp.status();
    const ok = status === 200 && !bad.length && !overflow && !errors.length;
    if (!ok) failures++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${w}px /${p} http=${status} axe=${bad.length} overflow=${overflow} errors=${errors.length}`);
    for (const v of bad) console.log('   -', v.id, v.help, v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | '));
    for (const e of errors) console.log('   ! ', e);
    if (['', 'en/', 'nl/', 'de/', 'en/applies/'].includes(p)) {
      await page.screenshot({ path: join(shotDir, `${p.replace(/\//g, '_') || 'root'}-${w}.png`), fullPage: false });
    }
    await page.close();
  }
  await ctx.close();
}

// Behaviour: defaults are honest, publishing is gated, output is escaped
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] });
const page = await ctx.newPage();
await page.goto(`${base}/en/`);
const checks = [];
const t = (name, v) => { checks.push(v); if (!v) console.log('   x', name); };
t('no measure pre-ticked', (await page.locator('input[name="features"]:checked').count()) === 0);
t('no exemption pre-ticked', (await page.locator('input[name="exemptions"]:checked').count()) === 0);
t('default status unassessed', (await page.inputValue('#status-sel')) === 'unassessed');
t('issues hidden when unassessed', !(await page.locator('#issues-step').isVisible()));
t('copy blocked while empty', (await page.getAttribute('#copy-html', 'aria-disabled')) === 'true');
t('needs message shown', /business name/.test(await page.textContent('#needs')));
await page.fill('#org', 'Acme <Shoes> BV');
await page.fill('#url', 'https://acme.example');
await page.fill('#email', 'help@acme.example');
t('ready when filled', (await page.getAttribute('#copy-html', 'aria-disabled')) === 'false');
await page.selectOption('#status-sel', 'partial');
t('partial without issue blocks', (await page.getAttribute('#copy-html', 'aria-disabled')) === 'true');
t('issues step visible', await page.locator('#issues-step').isVisible());
await page.click('#add-issue');
await page.fill('[name="issueWhat"]', 'Size chart is an image');
await page.fill('[name="issueAlt"]', 'Call us');
t('partial with issue ok', (await page.getAttribute('#copy-html', 'aria-disabled')) === 'false');
await page.selectOption('#outLang', 'de');
const txt = await page.inputValue('#text-code');
const html = await page.inputValue('#html-code');
t('text', txt.includes('Acme <Shoes> BV') && txt.includes('ERKLÄRUNG ZUR BARRIEREFREIHEIT') && txt.includes('Size chart is an image'));
t('escaped', html.includes('Acme &lt;Shoes&gt; BV'));
t('no unverified measures claimed', !txt.includes('Maßnahmen umgesetzt'));
await page.click('#copy-html');
await page.locator('#next').waitFor({ state: 'visible', timeout: 3000 }).catch(() => {});
t('next step shown after copy', await page.locator('#next').isVisible());
await page.goto(`${base}/en/`);
await page.fill('#org', 'X');
t('placeholder highlighted', (await page.locator('#preview mark').count()) >= 1);
t('authority visible for other', await page.locator('#authority-fields').isVisible());
await page.selectOption('#country', 'NL');
t('authority hidden for NL', !(await page.locator('#authority-fields').isVisible()));
await page.check('input[name="h1"][value="yes"]');
await page.check('input[name="h2"][value="yes"]');
await page.check('input[name="h3"][value="yes"]');
t('hero quiz micro', /exempt/i.test(await page.textContent('#hq-result')));
await page.setViewportSize({ width: 360, height: 740 });
t('mobile bar visible', await page.locator('.mbar').isVisible());
console.log(checks.every(Boolean) ? 'ok   generator behaviour' : 'FAIL generator behaviour');
if (!checks.every(Boolean)) failures++;
await page.goto(`${base}/en/applies/`);
await page.check('input[name="q1"][value="yes"]');
await page.check('input[name="q2"][value="micro"]');
const verdict = await page.textContent('#quiz-result');
console.log(/exempt/i.test(verdict) ? 'ok   quiz' : `FAIL quiz: ${verdict}`);
if (!/exempt/i.test(verdict)) failures++;
await browser.close();
server?.close();
console.log(failures ? `${failures} FAILURE(S)` : 'ALL OK');
process.exit(failures ? 1 : 0);
