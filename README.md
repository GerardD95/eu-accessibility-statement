# EU accessibility statement generator

Free, client-side generator for the accessibility statement / accessibility information that businesses need under the European Accessibility Act (EAA, applies since 28 June 2025), in Dutch, German and English. Nothing leaves the browser: no accounts, tracking or ads.

Live: https://gerardd95.github.io/eu-accessibility-statement/

**Not legal advice.** A drafting aid. Legal claims are sourced and dated on the Sources page (checked 2026-12-13); the EUR-Lex directive text and the Dutch statute text could not be read directly and are marked as unverified there.

## Develop

```
npm install
npm run build   # writes docs/ (BASE=/eu-accessibility-statement)
npm test        # build + unit/structure tests
npm run a11y    # axe-core (WCAG 2.2 AA) + 1280/360px overflow checks on docs/
```

## Deploy

GitHub Pages serves `main` `/docs`. For Cloudflare Pages (or any root host):
`BASE= SITE=https://your-domain npm run build`, publish `docs/`.

MIT licensed. See AUDIENCE.md for audience and design direction.
