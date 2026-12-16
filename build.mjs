// Static site build: node build.mjs  (BASE and SITE env vars make it portable, e.g. BASE="" SITE=https://example.com)
import { mkdirSync, writeFileSync, copyFileSync, rmSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, FEATURES, EXEMPTIONS, renderHtml } from './src/statement.js';
import { UI, PAGES, CHECKED, ownModel } from './src/content.js';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, process.env.OUT || 'docs');
export const BASE = (process.env.BASE ?? '/eu-accessibility-statement').replace(/\/$/, '');
export const SITE = (process.env.SITE ?? 'https://gerardd95.github.io').replace(/\/$/, '');
export const INDEXNOW_KEY = '7460742b1ea4c0f18c94b217ff5e8187';
const ORIGIN = SITE + BASE;
const REPO = 'https://github.com/GerardD95/eu-accessibility-statement';
// Paid kit box: only rendered when config/payment.json has enabled=true and an https checkout URL. The generator stays free.
const PAY = JSON.parse(readFileSync(join(ROOT, 'config/payment.json'), 'utf8'));
const KIT = {
  en: { h: 'Make your statement true, and keep it true', p: 'The statement is free. To find out what to write under “known problems”, the EAA Accessibility Kit gives you a self-check of all 50 WCAG 2.1 A/AA criteria in plain words, an issue plan that fills the statement, and Word templates for complaints, the disproportionate-burden assessment and new content.', langs: 'Excel, Google Sheets or LibreOffice. Dutch, German and English versions in one download.', cta: 'Get the kit', note: 'One-off payment through Gumroad. Not legal advice, not an audit.' },
  nl: { h: 'Maak uw verklaring waar, en houd haar waar', p: 'De verklaring is gratis. Wilt u weten wat u bij “bekende problemen” zet? De EAA Accessibility Kit geeft u een zelfcontrole van alle 50 WCAG 2.1 A/AA-criteria in gewone taal, een plan voor problemen dat de verklaring vult, en Word-sjablonen voor klachten, de beoordeling van onevenredige last en nieuwe content.', langs: 'Excel, Google Sheets of LibreOffice. Nederlandse, Duitse en Engelse versie in één download.', cta: 'Bekijk de kit', note: 'Eenmalige betaling via Gumroad. Geen juridisch advies, geen audit.' },
  de: { h: 'Machen Sie Ihre Erklärung wahr – und halten Sie sie aktuell', p: 'Die Erklärung ist kostenlos. Was unter „bekannte Probleme“ gehört, finden Sie mit dem EAA Accessibility Kit heraus: Selbstprüfung aller 50 WCAG-2.1-Kriterien (A/AA) in verständlichen Worten, ein Maßnahmenplan, der die Erklärung füllt, und Word-Vorlagen für Beschwerden, die Beurteilung der unverhältnismäßigen Belastung und neue Inhalte.', langs: 'Excel, Google Sheets oder LibreOffice. Deutsche, niederländische und englische Fassung in einem Download.', cta: 'Zum Kit', note: 'Einmalzahlung über Gumroad. Keine Rechtsberatung, kein Audit.' },
};
function kitBox(lang) {
  if (!PAY.enabled || !/^https:\/\//.test(PAY.checkoutUrl || '')) return '';
  const k = KIT[lang];
  return `<aside class="kit" aria-labelledby="kit-h-${lang}">
<h2 id="kit-h-${lang}">${esc(k.h)}</h2>
<p>${esc(k.p)}</p>
<p class="kit-meta">${esc(k.langs)}</p>
<p><a class="button" href="${esc(PAY.checkoutUrl)}" rel="noopener">${esc(k.cta)} · ${esc(PAY.price)}</a></p>
<p class="kit-meta">${esc(k.note)}</p>
</aside>`;
}

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const PAGE_KEYS = ['home', 'applies', 'include', 'sources', 'a11y'];
const SLUG = { home: '', applies: 'applies/', include: 'include/', sources: 'sources/', a11y: 'accessibility/' };
const path = (lang, key) => `${BASE}/${lang}/${SLUG[key]}`;
const url = (lang, key) => `${SITE}${path(lang, key)}`;
export const allPages = () => [
  { loc: `${ORIGIN}/`, lang: null, key: 'root' },
  ...LANGS.flatMap((l) => PAGE_KEYS.map((k) => ({ loc: url(l, k), lang: l, key: k }))),
];

const QUIZ = {
  en: {
    none: 'Not covered as far as we can tell: the law applies to services for consumers. Selling only to businesses or only publishing information is outside it. You can still publish a statement.',
    micro: 'Probably exempt for services: micro-enterprises are excluded from the accessibility duty for services. Confirm your headcount and figures against the definition below.',
    covered: 'Probably covered. You should have your accessibility information published, and your service should meet the standard.',
  },
  nl: {
    none: 'Voor zover wij kunnen zien niet van toepassing: de wet geldt voor diensten aan consumenten. Alleen aan bedrijven verkopen of alleen informatie geven valt erbuiten. U kunt toch een verklaring publiceren.',
    micro: 'Waarschijnlijk uitgezonderd voor diensten: micro-ondernemingen zijn uitgezonderd van de toegankelijkheidsplicht voor diensten. Controleer uw aantal medewerkers en cijfers aan de definitie hieronder.',
    covered: 'Waarschijnlijk wel van toepassing. U hoort uw toegankelijkheidsinformatie te publiceren en uw dienst hoort aan de norm te voldoen.',
  },
  de: {
    none: 'Soweit erkennbar nicht erfasst: Das Gesetz gilt für Dienstleistungen für Verbraucher. Reiner Verkauf an Unternehmen oder reine Information liegt außerhalb. Eine Erklärung können Sie trotzdem veröffentlichen.',
    micro: 'Voraussichtlich für Dienstleistungen ausgenommen: Kleinstunternehmen sind von der Barrierefreiheitspflicht für Dienstleistungen ausgenommen. Prüfen Sie Beschäftigtenzahl und Zahlen anhand der Definition unten.',
    covered: 'Voraussichtlich erfasst. Sie sollten Ihre Barrierefreiheitsinformationen veröffentlichen, und Ihre Dienstleistung sollte den Standard erfüllen.',
  },
};

function head({ lang, key, title, desc, ld }) {
  const alts = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l, key)}">`).join('\n');
  const canonical = url(lang, key);
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
${alts}
<link rel="alternate" hreflang="x-default" href="${ORIGIN}/">
<meta name="theme-color" content="#ffffff">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="${{ en: 'en_GB', nl: 'nl_NL', de: 'de_DE' }[lang]}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="${BASE}/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${BASE}/assets/style.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>`;
}

function header(lang, key) {
  const ui = UI[lang];
  const nav = PAGE_KEYS.map(
    (k) =>
      `<li><a href="${path(lang, k)}"${k === key ? ' aria-current="page"' : ''}>${esc(k === 'home' ? ui.nav.home : ui.nav[k])}</a></li>`,
  ).join('');
  const langs = LANGS.map(
    (l) =>
      `<a href="${path(l, key)}" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="true"' : ''} aria-label="${l.toUpperCase()}, ${esc(PAGES[l].langName)}">${l.toUpperCase()}</a>`,
  ).join('');
  return `<body>
<a class="skip" href="#main">${esc(ui.skip)}</a>
<header class="mast"><div class="wrap">
<a class="brand" href="${path(lang, 'home')}">${esc(ui.short)}<span aria-hidden="true"> ·</span> <span>EU</span></a>
<nav class="langs" aria-label="${esc(ui.langLabel)}">${langs}</nav>
<nav class="menu" aria-label="${lang === 'nl' ? 'Hoofdmenu' : lang === 'de' ? 'Hauptmenü' : 'Main'}"><ul>${nav}</ul></nav>
</div></header>`;
}

function footer(lang) {
  const ui = UI[lang];
  return `<footer><div class="wrap">
<p>${esc(ui.footer.by)} <a href="${REPO}" rel="noopener">${esc(ui.footer.repo)}</a></p>
<p>${esc(ui.footer.notAdvice)}</p>
<p><a href="${path(lang, 'sources')}">${esc(ui.nav.sources)}</a> · <a href="${path(lang, 'a11y')}">${esc(ui.nav.a11y)}</a></p>
</div></footer>
<script src="${BASE}/assets/count.js" data-key="eu-accessibility-statement" defer></script>
</body>
</html>
`;
}

const breadcrumb = (lang, key, name) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: UI[lang].short, item: url(lang, 'home') },
    ...(key === 'home' ? [] : [{ '@type': 'ListItem', position: 2, name, item: url(lang, key) }]),
  ],
});

function field(id, label, input, hint = '') {
  return `<div class="field"><label for="${id}">${esc(label)}${hint ? `<span class="hint">${esc(hint)}</span>` : ''}</label>${input}</div>`;
}
const opts = (obj, sel) =>
  Object.entries(obj)
    .map(([v, l]) => `<option value="${v}"${v === sel ? ' selected' : ''}>${esc(l)}</option>`)
    .join('');
const checks = (name, labels, keys, on) =>
  keys
    .map(
      (k) =>
        `<label class="check"><input type="checkbox" name="${name}" value="${k}"${on.includes(k) ? ' checked' : ''}> <span>${esc(labels[k])}</span></label>`,
    )
    .join('');

function homeBody(lang) {
  const ui = UI[lang];
  const f = ui.f;
  const defCountry = lang === 'nl' ? 'NL' : lang === 'de' ? 'DE' : 'other';
  const x = ui.x;
  const hq = x.hq;
  const radio = (name, v, label) => `<label class="choice"><input type="radio" name="${name}" value="${v}"> <span>${esc(label)}</span></label>`;
  const langNames = { nl: 'Nederlands', de: 'Deutsch', en: 'English' };
  return `<main id="main" class="wrap">
<div class="hero">
<h1>${esc(ui.h1)}</h1>
<p class="lead">${esc(ui.lead)}</p>
<div class="hero-actions"><a class="button" href="#gen-start">${lang === 'nl' ? 'Begin' : lang === 'de' ? 'Los geht’s' : 'Start'}</a>
<a href="${path(lang, 'applies')}">${esc(ui.checkApplies)}</a></div>
<p class="privacy">${esc(ui.privacy)}</p>
<p class="privacy">${esc(ui.notAdvice)}</p>
<section class="hq" id="hq" hidden aria-labelledby="hq-h" data-none="${esc(QUIZ[lang].none)}" data-micro="${esc(QUIZ[lang].micro)}" data-covered="${esc(QUIZ[lang].covered)}">
<h2 id="hq-h">${esc(hq.h)}</h2>
<fieldset><legend>1. ${esc(hq.q1)}</legend>${radio('h1', 'yes', hq.q1y)}${radio('h1', 'no', hq.q1n)}</fieldset>
<fieldset><legend>2. ${esc(hq.q2)}</legend>${radio('h2', 'yes', hq.y)}${radio('h2', 'no', hq.n)}</fieldset>
<fieldset><legend>3. ${esc(hq.q3)}</legend>${radio('h3', 'yes', hq.y)}${radio('h3', 'no', hq.n)}</fieldset>
<div id="hq-result" class="verdict" role="status" aria-live="polite"></div>
<p class="hint">${esc(hq.src)} <a href="${path(lang, 'applies')}">${esc(hq.more)}</a></p>
</section>
</div>
<div class="workspace" id="gen-start">
<form id="gen" novalidate aria-label="${esc(ui.short)}" data-copied="${esc(ui.out.copied)}" data-failed="${esc(ui.out.failed)}" data-needs="${esc(x.needs)}" data-ready="${esc(x.ready)}" data-labels="${esc(JSON.stringify(x.labels))}">
<noscript><p class="answer">${lang === 'nl' ? 'Deze generator heeft JavaScript nodig. Er wordt niets naar een server gestuurd.' : lang === 'de' ? 'Dieser Generator braucht JavaScript. Es wird nichts an einen Server gesendet.' : 'This generator needs JavaScript. Nothing is sent to a server.'}</p></noscript>
<fieldset class="step"><legend>${esc(ui.steps.org)}</legend>
${field('org', f.org, '<input type="text" id="org" name="org" autocomplete="organization">')}
${field('url', f.url, '<input type="url" id="url" name="url" inputmode="url" autocomplete="url" placeholder="https://">', f.urlHint)}
${field('outLang', f.outLang, `<select id="outLang" name="outLang">${opts(langNames, lang)}</select>`)}
</fieldset>
<fieldset class="step"><legend>${esc(ui.steps.service)}</legend>
${field('service', f.service, `<select id="service" name="service">${opts(f.services, 'webshop')}</select>`)}
${field('serviceDesc', f.serviceDesc, '<textarea id="serviceDesc" name="serviceDesc"></textarea>', f.serviceDescHint)}
</fieldset>
<fieldset class="step"><legend>${esc(ui.steps.status)}</legend>
${field('status', f.status, `<select id="status-sel" name="status">${opts(f.statuses, 'unassessed')}</select>`, f.statusHint).replace('for="status"', 'for="status-sel"')}
${field('standard', f.standard, `<select id="standard" name="standard">${opts(f.standards, 'wcag21')}</select>`)}
${field('method', f.method, `<select id="method" name="method">${opts(f.methods, 'self')}</select>`)}
${field('assessedDate', f.assessedDate, '<input type="date" id="assessedDate" name="assessedDate">')}
</fieldset>
<fieldset class="step"><legend>${esc(ui.steps.measures)}</legend>
<p class="hint">${esc(x.measuresHint)}</p>
<div class="cols">${checks('features', f.features, FEATURES, [])}</div>
</fieldset>
<fieldset class="step" id="issues-step" hidden><legend>${esc(ui.steps.issues)}</legend>
<p class="hint">${esc(f.issuesHint)}</p>
<div id="issues"></div>
<button type="button" class="secondary" id="add-issue">${esc(f.addIssue)}</button>
<template id="issue-tpl"><div class="issue">
<div class="field"><label data-for="iw">${esc(f.issueWhat)}</label><input type="text" data-id="iw" name="issueWhat"></div>
<div class="field"><label data-for="ia">${esc(f.issueAlt)}</label><input type="text" data-id="ia" name="issueAlt"></div>
<button type="button" class="link" data-remove>${esc(f.removeIssue)}</button></div></template>
</fieldset>
<details class="adv"><summary>${esc(x.adv)}</summary>
<fieldset class="step"><legend>${esc(ui.steps.exempt)}</legend>
<div class="cols wide">${checks('exemptions', f.exemptions, EXEMPTIONS, [])}</div>
${field('burden', f.burden, '<textarea id="burden" name="burden"></textarea>', f.burdenHint)}
</fieldset></details>
<fieldset class="step"><legend>${esc(ui.steps.contact)}</legend>
${field('email', f.email, '<input type="email" id="email" name="email" autocomplete="email">')}
${field('phone', f.phone, '<input type="tel" id="phone" name="phone" autocomplete="tel">')}
${field('address', f.address, '<textarea id="address" name="address" autocomplete="street-address"></textarea>')}
${field('responseDays', f.responseDays, '<input type="number" id="responseDays" name="responseDays" min="1" max="90" value="10" inputmode="numeric">')}
<label class="check"><input type="checkbox" name="oral"> <span>${esc(f.oral)}</span></label>
</fieldset>
<fieldset class="step"><legend>${esc(ui.steps.country)}</legend>
${field('country', f.country, `<select id="country" name="country">${opts(f.countries, defCountry)}</select>`, x.countryHint)}
<div id="authority-fields"${defCountry === 'other' ? '' : ' hidden'}>
${field('authorityName', f.authorityName, '<input type="text" id="authorityName" name="authorityName">', f.authorityHint)}
${field('authorityUrl', f.authorityUrl, '<input type="url" id="authorityUrl" name="authorityUrl" inputmode="url" placeholder="https://">')}
</div>
${field('date', f.date, '<input type="date" id="date" name="date">')}
</fieldset>
</form>
<section class="out" aria-labelledby="out-h">
<h2 id="out-h">${esc(ui.out.title)}</h2>
<p class="needs" id="needs" role="status"></p>
<div class="bar">
<button type="button" id="copy-html">${esc(ui.out.copyHtml)}</button>
<button type="button" id="copy-text" class="secondary">${esc(ui.out.copyText)}</button>
<button type="button" id="dl-html" class="secondary">${esc(ui.out.dlHtml)}</button>
<button type="button" id="dl-text" class="secondary">${esc(ui.out.dlText)}</button>
</div>
<p id="status" role="status"></p>
<div id="next" class="next" hidden><h3>${esc(x.nextTitle)}</h3><p>${esc(x.nextText)}</p><pre><code>${esc(x.snippet)}</code></pre><button type="button" class="secondary" id="ics" data-title="${esc(x.icsTitle)}">${esc(x.review)}</button></div>
<div class="sheet"><span class="stamp">${esc(ui.stamp)}</span><div id="preview" role="region" aria-label="${esc(ui.out.preview)}" tabindex="0"></div></div>
<p><a href="#gen-start" class="back">${esc(x.form)}</a></p>
<details><summary>${esc(ui.out.htmlCode)}</summary><label class="label" for="html-code">${esc(ui.out.htmlCode)}</label><textarea id="html-code" class="code" readonly></textarea></details>
<details><summary>${esc(ui.out.textCode)}</summary><label class="label" for="text-code">${esc(ui.out.textCode)}</label><textarea id="text-code" class="code" readonly></textarea></details>
<div class="checklist"><h3>${esc(ui.out.checklist)}</h3><p>${esc(ui.out.placeEx)}</p><ul>${ui.out.checks.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>
</section>
</div>
${kitBox(lang)}
<div class="mbar"><a class="button" href="#out-h">${esc(x.view)}</a><span id="needs-m" aria-hidden="true"></span></div>
</main>
<script type="module" src="${BASE}/assets/app.js"></script>`;
}

function write(rel, content) {
  const file = join(OUT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

export function build() {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(join(OUT, 'assets'), { recursive: true });
  copyFileSync(join(ROOT, 'assets/style.css'), join(OUT, 'assets/style.css'));
  copyFileSync(join(ROOT, 'assets/app.js'), join(OUT, 'assets/app.js'));
  copyFileSync(join(ROOT, 'src/statement.js'), join(OUT, 'assets/statement.js'));
  copyFileSync(join(ROOT, 'assets/root.js'), join(OUT, 'assets/root.js'));
  copyFileSync(join(ROOT, 'assets/favicon.svg'), join(OUT, 'assets/favicon.svg'));
  copyFileSync(join(ROOT, 'assets/count.js'), join(OUT, 'assets/count.js'));

  for (const lang of LANGS) {
    const ui = UI[lang];
    const P = PAGES[lang];
    // home
    {
      const key = 'home';
      const ld = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            name: ui.name,
            url: url(lang, key),
            description: ui.metaDesc,
            inLanguage: lang,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Any (web browser)',
            browserRequirements: 'Requires JavaScript',
            isAccessibleForFree: true,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
            availableLanguage: ['nl', 'de', 'en'],
          },
          breadcrumb(lang, key, ui.short),
        ],
      };
      write(`${lang}/index.html`, head({ lang, key, title: `${ui.name} | EU`, desc: ui.metaDesc, ld }) + '\n' + header(lang, key) + '\n' + homeBody(lang) + '\n' + footer(lang));
    }
    // guides
    for (const key of ['applies', 'include', 'sources']) {
      const p = P[key];
      const body = p.body(CHECKED);
      const quiz =
        key === 'applies'
          ? body.replace(
              '<div id="quiz" class="quiz" hidden>',
              `<div id="quiz" class="quiz" hidden data-none="${esc(QUIZ[lang].none)}" data-micro="${esc(QUIZ[lang].micro)}" data-covered="${esc(QUIZ[lang].covered)}">`,
            )
          : body;
      const ld = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Article',
            headline: p.h1,
            description: p.desc,
            inLanguage: lang,
            url: url(lang, key),
            dateModified: CHECKED,
            author: { '@type': 'Person', name: 'GerardD95', url: 'https://github.com/GerardD95' },
            isAccessibleForFree: true,
          },
          breadcrumb(lang, key, p.h1),
        ],
      };
      const html =
        head({ lang, key, title: `${p.title} | ${ui.short}`, desc: p.desc, ld }) +
        '\n' + header(lang, key) +
        `\n<main id="main" class="wrap"><div class="prose"><h1>${esc(p.h1)}</h1>\n${quiz}${key === 'sources' ? '' : kitBox(lang)}</div></main>` +
        (key === 'applies' ? `\n<script type="module" src="${BASE}/assets/app.js"></script>` : '') +
        '\n' + footer(lang);
      write(`${lang}/${SLUG[key]}index.html`, html);
    }
    // own accessibility statement
    {
      const key = 'a11y';
      const own = renderHtml(ownModel(lang), lang, { level: 1 });
      const ld = {
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'WebPage', name: P.a11yTitle, description: P.a11yDesc, inLanguage: lang, url: url(lang, key), dateModified: CHECKED },
          breadcrumb(lang, key, P.a11yTitle),
        ],
      };
      const html =
        head({ lang, key, title: `${P.a11yTitle} | ${ui.short}`, desc: P.a11yDesc, ld }) +
        '\n' + header(lang, key) +
        `\n<main id="main" class="wrap"><div class="prose"><p class="note" style="border:0;margin-top:0">${esc(P.a11yNote)}</p>\n${own}</div></main>` +
        '\n' + footer(lang);
      write(`${lang}/${SLUG[key]}index.html`, html);
    }
  }

  // root: language chooser (x-default)
  const items = LANGS.map(
    (l) =>
      `<a href="${path(l, 'home')}" lang="${l}" hreflang="${l}"><strong>${esc(PAGES[l].langName)}</strong><span class="t">${esc(UI[l].h1)}</span><span class="privacy">${esc(UI[l].privacy)}</span><span class="go">${esc({ nl: 'Ga verder in het Nederlands', de: 'Weiter auf Deutsch', en: 'Continue in English' }[l])}</span></a>`,
  ).join('');
  const rootDesc = UI.en.metaDesc;
  const rootLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'EU Accessibility Statement',
    url: `${ORIGIN}/`,
    inLanguage: ['nl', 'de', 'en'],
    description: rootDesc,
  };
  const alts = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l, 'home')}">`).join('\n');
  write(
    'index.html',
    `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>EU accessibility statement generator | NL · DE · EN</title>
<meta name="description" content="${esc(rootDesc)}">
<link rel="canonical" href="${ORIGIN}/">
${alts}
<link rel="alternate" hreflang="x-default" href="${ORIGIN}/">
<meta name="theme-color" content="#ffffff">
<meta property="og:title" content="EU accessibility statement generator">
<meta property="og:description" content="${esc(rootDesc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${ORIGIN}/">
<link rel="icon" href="${BASE}/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${BASE}/assets/style.css">
<script type="application/ld+json">${JSON.stringify(rootLd)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="mast"><div class="wrap"><span class="brand">Accessibility statement <span>· EU</span></span></div></header>
<main id="main" class="wrap root">
<h1>EU accessibility statement generator</h1>
<p class="lead">Free, in your browser, no data leaves it. Kies uw taal · Wählen Sie Ihre Sprache · Choose your language.</p>
<div class="choose">${items}</div>
<p class="note">Not legal advice. / Geen juridisch advies. / Keine Rechtsberatung.</p>
</main>
<footer><div class="wrap"><p>Not legal advice · Geen juridisch advies · Keine Rechtsberatung.</p><p><a href="${REPO}" rel="noopener">Source code</a></p></div></footer>
<script src="${BASE}/assets/root.js" defer></script>
<script src="${BASE}/assets/count.js" data-key="eu-accessibility-statement" defer></script>
</body>
</html>
`,
  );

  // crawl files
  const today = CHECKED;
  const sm = allPages()
    .map((p) => {
      const alts =
        p.lang === null
          ? LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${url(l, 'home')}"/>`).join('')
          : LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${url(l, p.key)}"/>`).join('') +
            `<xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}/"/>`;
      return `<url><loc>${p.loc}</loc><lastmod>${today}</lastmod>${alts}</url>`;
    })
    .join('\n');
  write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sm}\n</urlset>\n`,
  );
  write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
  write(`${INDEXNOW_KEY}.txt`, INDEXNOW_KEY);
  write('.nojekyll', '');
  write('404.html', readFileSync(join(OUT, 'index.html'), 'utf8').replace('<title>', '<title>404 | ').replace('<h1>EU accessibility statement generator</h1>', '<h1>404</h1>'));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  build();
  console.log(`built to ${OUT} (BASE="${BASE}", SITE="${SITE}")`);
}
