import { renderHtml, renderFullHtml, renderText, defaults } from './statement.js';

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

  function update() {
    const lang = val('outLang') || pageLang;
    const m = model();
    authFields.hidden = m.country !== 'other';
    preview.setAttribute('lang', lang);
    preview.innerHTML = renderHtml(m, lang);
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

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      say(msg.copied);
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
  }

  const lang = () => val('outLang') || pageLang;
  $('#copy-html').addEventListener('click', () => copy(renderHtml(model(), lang())));
  $('#copy-text').addEventListener('click', () => copy(renderText(model(), lang())));
  $('#dl-html').addEventListener('click', () =>
    download(`accessibility-statement-${lang()}.html`, 'text/html', renderFullHtml(model(), lang())),
  );
  $('#dl-text').addEventListener('click', () =>
    download(`accessibility-statement-${lang()}.txt`, 'text/plain', renderText(model(), lang())),
  );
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
