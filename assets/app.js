import { renderHtml, renderFullHtml, renderText, defaults, validate } from './statement.js';

const $ = (s, r = document) => r.querySelector(s);
const form = $('#gen');

if (form) {
  const pageLang = document.documentElement.lang;
  const msg = { copied: form.dataset.copied, failed: form.dataset.failed };
  const issuesBox = $('#issues');
  const tpl = $('#issue-tpl');
  let issueN = 0;

  const addIssue = () => {
    issueN += 1;
    const node = tpl.content.firstElementChild.cloneNode(true);
    for (const el of node.querySelectorAll('[data-id]')) {
      const id = `${el.dataset.id}-${issueN}`;
      el.id = id;
    }
    for (const l of node.querySelectorAll('[data-for]')) l.htmlFor = `${l.dataset.for}-${issueN}`;
    node.querySelector('[data-remove]').addEventListener('click', () => {
      node.remove();
      update();
      $('#add-issue').focus();
    });
    issuesBox.append(node);
    node.querySelector('input').focus();
    update();
  };

  const val = (n) => (form.elements[n] ? form.elements[n].value : '');
  const checked = (n) => [...form.querySelectorAll(`input[name="${n}"]:checked`)].map((i) => i.value);

  const model = () => ({
    ...defaults(),
    org: val('org'),
    url: val('url'),
    service: val('service'),
    serviceDesc: val('serviceDesc'),
    status: val('status'),
    standard: val('standard'),
    method: val('method'),
    assessedDate: val('assessedDate'),
    features: checked('features'),
    issues: [...issuesBox.querySelectorAll('.issue')].map((r) => ({
      what: r.querySelector('[name="issueWhat"]').value,
      alt: r.querySelector('[name="issueAlt"]').value,
    })),
    exemptions: checked('exemptions'),
    burden: val('burden'),
    email: val('email'),
    phone: val('phone'),
    address: val('address'),
    responseDays: val('responseDays'),
    oral: form.elements.oral.checked,
    country: val('country'),
    authorityName: val('authorityName'),
    authorityUrl: val('authorityUrl'),
    date: val('date'),
  });

  const preview = $('#preview');
  const htmlBox = $('#html-code');
  const textBox = $('#text-code');
  const authFields = $('#authority-fields');

  const labels = JSON.parse(form.dataset.labels);
  const needsEl = $('#needs');
  const needsM = $('#needs-m');
  const issuesStep = $('#issues-step');
  const buttons = ['#copy-html', '#copy-text', '#dl-html', '#dl-text'].map((id) => $(id));
  let state = { ok: false };
  const mark = (html) => html.replace(/\[[^\]<>]{2,40}\]/g, (t) => `<mark>${t}</mark>`);

  function update() {
    const lang = val('outLang') || pageLang;
    const m = model();
    authFields.hidden = m.country !== 'other';
    issuesStep.hidden = !(m.status === 'partial' || m.status === 'none');
    const steps = [...form.querySelectorAll(':scope > fieldset.step')].filter((f) => !f.hidden);
    for (const f of steps) f.querySelector('legend').dataset.total = steps.length;
    state = validate(m);
    const todo = [...state.missing, ...(state.issuesNeeded ? ['issues'] : [])].map((k) => labels[k]);
    needsEl.textContent = todo.length ? `${form.dataset.needs} ${todo.join(', ')}.` : form.dataset.ready;
    needsEl.classList.toggle('ok', !todo.length);
    needsM.textContent = todo.length ? `${todo.length} ✗` : '✓';
    for (const b of buttons) b.setAttribute('aria-disabled', String(!state.ok));
    preview.setAttribute('lang', lang);
    preview.innerHTML = mark(renderHtml(m, lang));
    htmlBox.value = renderHtml(m, lang);
    textBox.value = renderText(m, lang);
  }

  const status = $('#status');
  let timer;
  const say = (t) => {
    status.textContent = t;
    clearTimeout(timer);
    timer = setTimeout(() => (status.textContent = ''), 4000);
  };

  const next = $('#next');
  const done = () => {
    next.hidden = false;
  };
  const blocked = () => {
    if (state.ok) return false;
    say(needsEl.textContent);
    return true;
  };

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      say(msg.copied);
      done();
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.append(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      ta.remove();
      say(ok ? msg.copied : msg.failed);
      if (ok) done();
    }
  }

  function download(name, type, text) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    done();
  }

  const lang = () => val('outLang') || pageLang;
  const guard = (fn) => () => {
    if (!blocked()) fn();
  };
  $('#copy-html').addEventListener('click', guard(() => copy(renderHtml(model(), lang()))));
  $('#copy-text').addEventListener('click', guard(() => copy(renderText(model(), lang()))));
  $('#dl-html').addEventListener(
    'click',
    guard(() => download(`accessibility-statement-${lang()}.html`, 'text/html', renderFullHtml(model(), lang()))),
  );
  $('#dl-text').addEventListener('click', guard(() => download(`accessibility-statement-${lang()}.txt`, 'text/plain', renderText(model(), lang()))));
  $('#ics').addEventListener('click', () => {
    const d = new Date();
    d.setFullYear(d.getFullYear() + 1);
    const day = d.toISOString().slice(0, 10).replace(/-/g, '');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//eu-accessibility-statement//EN', 'BEGIN:VEVENT', `UID:review-${day}@eu-accessibility-statement`, `DTSTAMP:${day}T090000Z`, `DTSTART;VALUE=DATE:${day}`, 'RRULE:FREQ=YEARLY', `SUMMARY:${$('#ics').dataset.title}`, 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
    download('review-reminder.ics', 'text/calendar', ics);
  });
  $('#add-issue').addEventListener('click', addIssue);
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', (e) => e.preventDefault());

  if (!val('date')) form.elements.date.value = new Date().toISOString().slice(0, 10);
  update();
}

const quiz = $('#quiz');
if (quiz) {
  quiz.hidden = false;
  const out = $('#quiz-result');
  const run = () => {
    const q1 = quiz.querySelector('input[name="q1"]:checked');
    const q2 = quiz.querySelector('input[name="q2"]:checked');
    if (!q1) return (out.textContent = '');
    if (q1.value === 'no') return (out.textContent = quiz.dataset.none);
    if (!q2) return (out.textContent = '');
    out.textContent = q2.value === 'micro' ? quiz.dataset.micro : quiz.dataset.covered;
  };
  quiz.addEventListener('change', run);
}

const hq = $('#hq');
if (hq) {
  hq.hidden = false;
  const out = $('#hq-result');
  const run = () => {
    const a = hq.querySelector('input[name="h1"]:checked');
    const b = hq.querySelector('input[name="h2"]:checked');
    const c = hq.querySelector('input[name="h3"]:checked');
    if (a && a.value === 'no') return (out.textContent = hq.dataset.none);
    if (!a || !b || !c) return (out.textContent = '');
    out.textContent = b.value === 'yes' && c.value === 'yes' ? hq.dataset.micro : hq.dataset.covered;
  };
  hq.addEventListener('change', run);
}
