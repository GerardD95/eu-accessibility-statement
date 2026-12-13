// Statement generator. Pure functions, no DOM, no network: used by the browser and by the tests.

export const LANGS = ['nl', 'de', 'en'];

export const FEATURES = [
  'keyboard',
  'screenreader',
  'contrast',
  'zoom',
  'alt',
  'captions',
  'forms',
  'checkout',
  'structure',
  'mobile',
];

export const EXEMPTIONS = ['oldDocs', 'oldMedia', 'thirdParty', 'archive', 'maps'];

export const AUTHORITIES = {
  NL: {
    name: 'Autoriteit Consument & Markt (ACM)',
    url: 'https://www.acm.nl/nl/toegankelijkheid',
  },
  DE: {
    name: 'Marktüberwachungsstelle der Länder für die Barrierefreiheit von Produkten und Dienstleistungen (MLBF)',
    url: 'https://www.mlbf.de',
  },
};

const T = {
  en: {
    locale: 'en-GB',
    title: 'Accessibility statement',
    for: 'for',
    intro: (o) =>
      `${o.org} wants everyone to be able to use ${o.url ? 'its website' : 'its service'}, including people with disabilities. This statement explains how our service meets the accessibility requirements of the European Accessibility Act (Directive (EU) 2019/882) and the national law that implements it.`,
    hStatus: 'Conformity status',
    std: { wcag21: 'EN 301 549 (which includes WCAG 2.1 level AA)', wcag22: 'EN 301 549 and WCAG 2.2 level AA' },
    status: {
      full: (s) => `To the best of our knowledge, our service meets ${s}.`,
      partial: (s) => `Our service partly meets ${s}. The parts that do not are listed below, together with alternatives.`,
      none: (s) => `Our service does not yet meet ${s}. The known problems are listed below. We are working on them.`,
      unassessed: (s) => `We have not yet fully assessed our service against ${s}. We are working on it and will update this statement.`,
    },
    hService: 'About our service',
    serviceFallback: (o) => `${o.org} offers products or services to consumers via ${o.url || 'its website'}.`,
    kind: {
      webshop: 'Customers can browse, order and pay online.',
      booking: 'Customers can book or reserve online.',
      other: 'Customers can use the service online.',
    },
    hHow: 'How our service meets the requirements',
    howIntro: 'We have taken the following measures:',
    feat: {
      keyboard: 'All functions can be used with a keyboard alone.',
      screenreader: 'Pages are built so that screen readers and other assistive technology can read them.',
      contrast: 'Text and controls have enough contrast against their background.',
      zoom: 'Text can be enlarged to 200% without losing content or function.',
      alt: 'Images that carry information have a text alternative.',
      captions: 'Videos have captions or a transcript.',
      forms: 'Form fields have clear labels and helpful error messages.',
      checkout: 'Logging in, ordering and paying can be done without a mouse and with assistive technology.',
      structure: 'Headings, lists and landmarks give each page a clear structure.',
      mobile: 'The service works on phones and tablets, in portrait and landscape.',
    },
    noFeat: 'We have not yet recorded specific measures.',
    hIssues: 'Parts that are not (fully) accessible',
    noIssues: 'We are not aware of any parts that are not accessible.',
    issuesPending: 'We have not yet finished assessing our service. A list of known problems will follow in an update of this statement.',
    ph: { org: '[business name]', email: '[email address]' },
    alt: 'Alternative',
    hExempt: 'Content outside the scope',
    exemptIntro: 'The law does not require the following content to be accessible:',
    ex: {
      oldDocs: 'Office files (such as PDF and Word) published before 28 June 2025.',
      oldMedia: 'Pre-recorded audio and video published before 28 June 2025.',
      thirdParty: 'Content from third parties that we neither fund, develop nor control.',
      archive: 'Archive content that has not been updated or revised since 28 June 2025.',
      maps: 'Online maps and mapping services, as long as the essential information for navigation is provided in an accessible way.',
    },
    burden: (txt) =>
      `For the following parts we rely on the exception for a fundamental alteration or a disproportionate burden. We have documented our assessment and have notified the competent authority: ${txt}`,
    hAssess: 'How we assessed this',
    method: {
      self: 'We assessed our service ourselves.',
      audit: 'The assessment was carried out by an independent party.',
      tools: 'We assessed our service with automated testing tools and manual checks.',
    },
    assessedOn: (d) => `Date of the assessment: ${d}.`,
    hContact: 'Questions, problems and alternative formats',
    contactIntro: 'Can you not use part of our service, or do you want this information in another format? Please contact us:',
    respond: (n) => `We aim to respond within ${n} working days.`,
    oral: 'This statement is also available orally, for example by phone or read aloud on request.',
    email: 'Email',
    online: 'Online',
    phone: 'Phone',
    address: 'Address',
    hAuth: 'Complaints and supervision',
    authIntro: (a) =>
      a
        ? `If our answer does not solve the problem, you can contact the competent market surveillance authority: ${a.name}.`
        : 'If our answer does not solve the problem, you can contact the competent market surveillance authority in your country.',
    prepared: (d) => `This statement was prepared on ${d}.`,
  },
  nl: {
    locale: 'nl-NL',
    title: 'Toegankelijkheidsverklaring',
    for: 'voor',
    intro: (o) =>
      `${o.org} wil dat iedereen ${o.url ? 'onze website' : 'onze dienst'} kan gebruiken, ook mensen met een beperking. In deze verklaring leggen wij uit hoe onze dienst voldoet aan de toegankelijkheidseisen van de European Accessibility Act (Richtlijn (EU) 2019/882) en de Nederlandse wetgeving die daarop is gebaseerd.`,
    hStatus: 'Mate van toegankelijkheid',
    std: { wcag21: 'EN 301 549 (waaronder WCAG 2.1 niveau AA)', wcag22: 'EN 301 549 en WCAG 2.2 niveau AA' },
    status: {
      full: (s) => `Voor zover wij weten voldoet onze dienst aan ${s}.`,
      partial: (s) => `Onze dienst voldoet gedeeltelijk aan ${s}. Wat nog niet voldoet, staat hieronder met alternatieven.`,
      none: (s) => `Onze dienst voldoet nog niet aan ${s}. De bekende problemen staan hieronder. Wij werken eraan.`,
      unassessed: (s) => `Wij hebben onze dienst nog niet volledig getoetst aan ${s}. Wij werken eraan en passen deze verklaring aan.`,
    },
    hService: 'Over onze dienst',
    serviceFallback: (o) => `${o.org} biedt via ${o.url || 'de website'} producten of diensten aan consumenten aan.`,
    kind: {
      webshop: 'Klanten kunnen online bladeren, bestellen en betalen.',
      booking: 'Klanten kunnen online boeken of reserveren.',
      other: 'Klanten kunnen de dienst online gebruiken.',
    },
    hHow: 'Hoe onze dienst aan de eisen voldoet',
    howIntro: 'Wij hebben de volgende maatregelen genomen:',
    feat: {
      keyboard: 'Alle functies zijn met alleen een toetsenbord te bedienen.',
      screenreader: 'Pagina’s zijn zo opgebouwd dat schermlezers en andere hulptechnologie ze kunnen voorlezen.',
      contrast: 'Tekst en bedieningselementen hebben voldoende contrast met de achtergrond.',
      zoom: 'Tekst kan tot 200% worden vergroot zonder dat inhoud of functie verloren gaat.',
      alt: 'Afbeeldingen die informatie geven, hebben een tekstalternatief.',
      captions: 'Video’s hebben ondertiteling of een transcript.',
      forms: 'Formuliervelden hebben duidelijke labels en bruikbare foutmeldingen.',
      checkout: 'Inloggen, bestellen en betalen kan zonder muis en met hulptechnologie.',
      structure: 'Koppen, lijsten en landmarks geven elke pagina een duidelijke structuur.',
      mobile: 'De dienst werkt op telefoon en tablet, staand en liggend.',
    },
    noFeat: 'Wij hebben nog geen specifieke maatregelen vastgelegd.',
    hIssues: 'Onderdelen die (nog) niet toegankelijk zijn',
    noIssues: 'Wij zijn niet bekend met onderdelen die niet toegankelijk zijn.',
    issuesPending: 'Wij zijn nog bezig met het onderzoek naar onze dienst. Een lijst met bekende problemen volgt in een update van deze verklaring.',
    ph: { org: '[bedrijfsnaam]', email: '[e-mailadres]' },
    alt: 'Alternatief',
    hExempt: 'Inhoud buiten het bereik van de wet',
    exemptIntro: 'De wet verplicht niet om de volgende inhoud toegankelijk te maken:',
    ex: {
      oldDocs: 'Kantoorbestanden (zoals PDF en Word) die vóór 28 juni 2025 zijn geplaatst.',
      oldMedia: 'Opgenomen audio en video die vóór 28 juni 2025 zijn geplaatst.',
      thirdParty: 'Inhoud van derden die wij niet financieren, ontwikkelen of beheersen.',
      archive: 'Archiefinhoud die sinds 28 juni 2025 niet is bijgewerkt of aangepast.',
      maps: 'Online kaarten en kaartdiensten, zolang de essentiële informatie voor navigatie op een toegankelijke manier wordt gegeven.',
    },
    burden: (txt) =>
      `Voor de volgende onderdelen doen wij een beroep op de uitzondering voor een fundamentele wijziging of onevenredige last. Wij hebben onze beoordeling vastgelegd en de toezichthouder geïnformeerd: ${txt}`,
    hAssess: 'Hoe wij dit hebben beoordeeld',
    method: {
      self: 'Wij hebben onze dienst zelf beoordeeld.',
      audit: 'De beoordeling is uitgevoerd door een onafhankelijke partij.',
      tools: 'Wij hebben onze dienst beoordeeld met geautomatiseerde testtools en handmatige controles.',
    },
    assessedOn: (d) => `Datum van de beoordeling: ${d}.`,
    hContact: 'Vragen, problemen en andere vormen',
    contactIntro: 'Kunt u een onderdeel van onze dienst niet gebruiken, of wilt u deze informatie in een andere vorm? Neem dan contact met ons op:',
    respond: (n) => `Wij streven ernaar binnen ${n} werkdagen te reageren.`,
    oral: 'Deze verklaring is ook mondeling beschikbaar, bijvoorbeeld telefonisch of op verzoek voorgelezen.',
    email: 'E-mail',
    online: 'Online',
    phone: 'Telefoon',
    address: 'Adres',
    hAuth: 'Klachten en toezicht',
    authIntro: (a) =>
      a
        ? `Lost ons antwoord het probleem niet op, dan kunt u terecht bij de toezichthouder: ${a.name}.`
        : 'Lost ons antwoord het probleem niet op, dan kunt u terecht bij de bevoegde toezichthouder in uw land.',
    prepared: (d) => `Deze verklaring is opgesteld op ${d}.`,
  },
  de: {
    locale: 'de-DE',
    title: 'Erklärung zur Barrierefreiheit',
    for: 'für',
    intro: (o) =>
      `${o.org} möchte, dass alle Menschen ${o.url ? 'unsere Website' : 'unser Angebot'} nutzen können, auch Menschen mit Behinderungen. In dieser Erklärung beschreiben wir, wie unsere Dienstleistung die Barrierefreiheitsanforderungen des Barrierefreiheitsstärkungsgesetzes (BFSG) und der Richtlinie (EU) 2019/882 erfüllt.`,
    hStatus: 'Stand der Barrierefreiheit',
    std: { wcag21: 'EN 301 549 (einschließlich WCAG 2.1 Stufe AA)', wcag22: 'EN 301 549 und WCAG 2.2 Stufe AA' },
    status: {
      full: (s) => `Nach unserem Kenntnisstand erfüllt unsere Dienstleistung ${s}.`,
      partial: (s) => `Unsere Dienstleistung erfüllt ${s} teilweise. Was noch nicht erfüllt ist, steht unten mit Alternativen.`,
      none: (s) => `Unsere Dienstleistung erfüllt ${s} noch nicht. Die bekannten Probleme stehen unten. Wir arbeiten daran.`,
      unassessed: (s) => `Wir haben unsere Dienstleistung noch nicht vollständig anhand von ${s} geprüft. Wir arbeiten daran und aktualisieren diese Erklärung.`,
    },
    hService: 'Über unsere Dienstleistung',
    serviceFallback: (o) => `${o.org} bietet über ${o.url || 'die Website'} Produkte oder Dienstleistungen für Verbraucherinnen und Verbraucher an.`,
    kind: {
      webshop: 'Kundinnen und Kunden können online stöbern, bestellen und bezahlen.',
      booking: 'Kundinnen und Kunden können online buchen oder reservieren.',
      other: 'Kundinnen und Kunden können die Dienstleistung online nutzen.',
    },
    hHow: 'Wie unsere Dienstleistung die Anforderungen erfüllt',
    howIntro: 'Wir haben folgende Maßnahmen umgesetzt:',
    feat: {
      keyboard: 'Alle Funktionen lassen sich allein mit der Tastatur bedienen.',
      screenreader: 'Seiten sind so aufgebaut, dass Screenreader und andere assistive Technologien sie auslesen können.',
      contrast: 'Texte und Bedienelemente haben ausreichend Kontrast zum Hintergrund.',
      zoom: 'Text lässt sich auf 200 % vergrößern, ohne dass Inhalt oder Funktion verloren gehen.',
      alt: 'Bilder mit Informationsgehalt haben eine Textalternative.',
      captions: 'Videos haben Untertitel oder ein Transkript.',
      forms: 'Formularfelder haben eindeutige Beschriftungen und hilfreiche Fehlermeldungen.',
      checkout: 'Anmelden, Bestellen und Bezahlen sind ohne Maus und mit assistiver Technologie möglich.',
      structure: 'Überschriften, Listen und Landmarks geben jeder Seite eine klare Struktur.',
      mobile: 'Die Dienstleistung funktioniert auf Smartphone und Tablet, im Hoch- und Querformat.',
    },
    noFeat: 'Konkrete Maßnahmen haben wir noch nicht dokumentiert.',
    hIssues: 'Nicht (vollständig) barrierefreie Bereiche',
    noIssues: 'Uns sind keine nicht barrierefreien Bereiche bekannt.',
    issuesPending: 'Wir prüfen unsere Dienstleistung noch. Eine Liste bekannter Probleme folgt in einer Aktualisierung dieser Erklärung.',
    ph: { org: '[Firmenname]', email: '[E-Mail-Adresse]' },
    alt: 'Alternative',
    hExempt: 'Inhalte außerhalb des Anwendungsbereichs',
    exemptIntro: 'Für die folgenden Inhalte schreibt das Gesetz keine Barrierefreiheit vor:',
    ex: {
      oldDocs: 'Dateien von Büroanwendungen (z. B. PDF und Word), die vor dem 28. Juni 2025 veröffentlicht wurden.',
      oldMedia: 'Aufgezeichnete Audio- und Videoinhalte, die vor dem 28. Juni 2025 veröffentlicht wurden.',
      thirdParty: 'Inhalte Dritter, die wir weder finanzieren noch entwickeln noch kontrollieren.',
      archive: 'Archivinhalte, die seit dem 28. Juni 2025 weder aktualisiert noch überarbeitet wurden.',
      maps: 'Online-Karten und Kartendienste, sofern wesentliche Navigationsinformationen barrierefrei bereitgestellt werden.',
    },
    burden: (txt) =>
      `Für die folgenden Bereiche berufen wir uns auf die Ausnahme wegen grundlegender Veränderung oder unverhältnismäßiger Belastung. Wir haben unsere Beurteilung dokumentiert und die Marktüberwachungsbehörde informiert: ${txt}`,
    hAssess: 'Wie wir dies geprüft haben',
    method: {
      self: 'Wir haben unsere Dienstleistung selbst bewertet.',
      audit: 'Die Bewertung wurde von einer unabhängigen Stelle durchgeführt.',
      tools: 'Wir haben unsere Dienstleistung mit automatisierten Testwerkzeugen und manuellen Prüfungen bewertet.',
    },
    assessedOn: (d) => `Datum der Bewertung: ${d}.`,
    hContact: 'Fragen, Probleme und andere Formate',
    contactIntro: 'Können Sie einen Teil unserer Dienstleistung nicht nutzen oder möchten Sie diese Informationen in einem anderen Format? Bitte kontaktieren Sie uns:',
    respond: (n) => `Wir bemühen uns, innerhalb von ${n} Werktagen zu antworten.`,
    oral: 'Diese Erklärung ist auch mündlich verfügbar, zum Beispiel telefonisch oder auf Wunsch vorgelesen.',
    email: 'E-Mail',
    online: 'Online',
    phone: 'Telefon',
    address: 'Anschrift',
    hAuth: 'Beschwerden und Marktüberwachung',
    authIntro: (a) =>
      a
        ? `Wenn unsere Antwort das Problem nicht löst, können Sie sich an die zuständige Marktüberwachungsbehörde wenden: ${a.name}.`
        : 'Wenn unsere Antwort das Problem nicht löst, können Sie sich an die zuständige Marktüberwachungsbehörde in Ihrem Land wenden.',
    prepared: (d) => `Diese Erklärung wurde am ${d} erstellt.`,
  },
};

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const fmtDate = (iso, locale) => {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '';
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(d);
};

const safeUrl = (u) => (/^https?:\/\//i.test(u || '') ? u : '');

export function defaults() {
  return {
    org: '',
    url: '',
    service: 'webshop',
    serviceDesc: '',
    email: '',
    contactUrl: '',
    phone: '',
    address: '',
    status: 'unassessed',
    standard: 'wcag21',
    method: 'self',
    assessedDate: '',
    features: [],
    issues: [],
    exemptions: [],
    burden: '',
    responseDays: 10,
    oral: false,
    country: 'NL',
    authorityName: '',
    authorityUrl: '',
    date: '',
  };
}

function resolveAuthority(m) {
  if (m.country === 'NL' || m.country === 'DE') return AUTHORITIES[m.country];
  if (m.authorityName.trim()) return { name: m.authorityName.trim(), url: m.authorityUrl };
  return null;
}

/** What must be filled in before the statement can be published. */
export function validate(input) {
  const m = { ...defaults(), ...input };
  const missing = [];
  if (!(m.org || '').trim()) missing.push('org');
  if (!safeUrl((m.url || '').trim())) missing.push('url');
  if (!(m.email || '').trim()) missing.push('email');
  const issueCount = (m.issues || []).filter((i) => (i.what || '').trim()).length;
  const issuesNeeded = (m.status === 'partial' || m.status === 'none') && issueCount === 0;
  return { missing, issuesNeeded, ok: !missing.length && !issuesNeeded };
}

/** Returns a structured document: [{h, p:[...], ul:[...], dl:[...]}] */
export function buildModel(input, lang) {
  const t = T[lang];
  if (!t) throw new Error(`Unsupported language: ${lang}`);
  const m = { ...defaults(), ...input };
  m.org = (m.org || '').trim() || t.ph.org;
  m.url = (m.url || '').trim();
  const stdText = t.std[m.standard] || t.std.wcag21;
  const prepared = fmtDate(m.date, t.locale);
  const assessed = fmtDate(m.assessedDate, t.locale);
  const auth = resolveAuthority(m);
  const features = FEATURES.filter((f) => (m.features || []).includes(f));
  const exemptions = EXEMPTIONS.filter((e) => (m.exemptions || []).includes(e));
  const issues = (m.issues || []).filter((i) => (i.what || '').trim());
  const days = Math.max(1, Math.min(90, Math.round(Number(m.responseDays) || 10)));

  const sections = [];
  sections.push({ id: 'intro', p: [t.intro(m)] });
  sections.push({ id: 'status', h: t.hStatus, p: [(t.status[m.status] || t.status.partial)(stdText)] });
  sections.push({
    id: 'service',
    h: t.hService,
    p: [(m.serviceDesc || '').trim() || t.serviceFallback(m), m.service === 'none' ? '' : t.kind[m.service] || t.kind.other].filter(Boolean),
  });
  sections.push({
    id: 'how',
    h: t.hHow,
    p: [features.length ? t.howIntro : t.noFeat],
    ul: features.map((f) => t.feat[f]),
  });
  sections.push({
    id: 'issues',
    h: t.hIssues,
    p: issues.length ? [] : [m.status === 'unassessed' ? t.issuesPending : t.noIssues],
    ul: issues.map((i) => ({ text: i.what.trim(), alt: (i.alt || '').trim() })),
    altLabel: t.alt,
  });
  if (exemptions.length || (m.burden || '').trim()) {
    const p = [];
    if (exemptions.length) p.push(t.exemptIntro);
    const s = { id: 'exempt', h: t.hExempt, p, ul: exemptions.map((e) => t.ex[e]) };
    if ((m.burden || '').trim()) s.p2 = [t.burden(m.burden.trim())];
    sections.push(s);
  }
  const assessP = [t.method[m.method] || t.method.self];
  if (assessed) assessP.push(t.assessedOn(assessed));
  sections.push({ id: 'assess', h: t.hAssess, p: assessP });
  const dl = [];
  if (m.email.trim()) dl.push([t.email, m.email.trim(), `mailto:${m.email.trim()}`]);
  else dl.push([t.email, t.ph.email, '']);
  if (safeUrl((m.contactUrl || '').trim())) dl.push([t.online, m.contactUrl.trim(), m.contactUrl.trim()]);
  if (m.phone.trim()) dl.push([t.phone, m.phone.trim(), `tel:${m.phone.trim().replace(/[^+\d]/g, '')}`]);
  if (m.address.trim()) dl.push([t.address, m.address.trim(), '']);
  const contactP = [t.contactIntro];
  sections.push({
    id: 'contact',
    h: t.hContact,
    p: contactP,
    dl,
    p2: [t.respond(days), ...(m.oral ? [t.oral] : [])],
  });
  sections.push({
    id: 'authority',
    h: t.hAuth,
    p: [t.authIntro(auth)],
    link: auth && safeUrl(auth.url) ? safeUrl(auth.url) : '',
  });
  if (prepared) sections.push({ id: 'prepared', p: [t.prepared(prepared)] });
  return { title: t.title, org: m.org, url: m.url, lang, sections, t };
}

export function renderHtml(input, lang, { level = 2, wrapper = true } = {}) {
  const d = buildModel(input, lang);
  const H = (n) => `h${Math.min(6, level + n)}`;
  const out = [];
  out.push(`<section class="accessibility-statement" lang="${lang}">`);
  out.push(`<${H(0)}>${esc(d.title)}</${H(0)}>`);
  for (const s of d.sections) {
    if (s.h) out.push(`<${H(1)}>${esc(s.h)}</${H(1)}>`);
    for (const p of s.p || []) out.push(`<p>${esc(p)}</p>`);
    if (s.ul && s.ul.length) {
      out.push('<ul>');
      for (const li of s.ul) {
        if (typeof li === 'string') out.push(`<li>${esc(li)}</li>`);
        else
          out.push(
            `<li>${esc(li.text)}${li.alt ? `<br><strong>${esc(s.altLabel)}:</strong> ${esc(li.alt)}` : ''}</li>`,
          );
      }
      out.push('</ul>');
    }
    if (s.dl && s.dl.length) {
      out.push('<dl>');
      for (const [k, v, href] of s.dl)
        out.push(`<dt>${esc(k)}</dt><dd>${href ? `<a href="${esc(href)}">${esc(v)}</a>` : esc(v).replace(/\n/g, '<br>')}</dd>`);
      out.push('</dl>');
    }
    for (const p of s.p2 || []) out.push(`<p>${esc(p)}</p>`);
    if (s.link) out.push(`<p><a href="${esc(s.link)}">${esc(s.link)}</a></p>`);
  }
  out.push('</section>');
  return wrapper ? out.join('\n') : out.slice(1, -1).join('\n');
}

export function renderFullHtml(input, lang) {
  const d = buildModel(input, lang);
  const body = renderHtml(input, lang, { level: 1 });
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(d.title)} – ${esc(d.org)}</title>
<style>body{font:18px/1.6 system-ui,sans-serif;max-width:42rem;margin:2rem auto;padding:0 1rem;color:#111418;background:#fff}a{color:#0b57d0}h1,h2{line-height:1.25}</style>
</head>
<body>
<main>
${body}
</main>
</body>
</html>
`;
}

export function renderText(input, lang) {
  const d = buildModel(input, lang);
  const out = [d.title.toUpperCase(), '='.repeat(d.title.length), d.org + (d.url ? ` (${d.url})` : ''), ''];
  for (const s of d.sections) {
    if (s.h) out.push(s.h, '-'.repeat(s.h.length));
    for (const p of s.p || []) out.push(p, '');
    for (const li of s.ul || []) {
      if (typeof li === 'string') out.push(`- ${li}`);
      else out.push(`- ${li.text}${li.alt ? ` (${s.altLabel}: ${li.alt})` : ''}`);
    }
    if (s.ul && s.ul.length) out.push('');
    for (const [k, v] of s.dl || []) out.push(`${k}: ${v.replace(/\n/g, ', ')}`);
    if (s.dl && s.dl.length) out.push('');
    for (const p of s.p2 || []) out.push(p, '');
    if (s.link) out.push(s.link, '');
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}
