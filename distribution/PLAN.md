# Distribution plan: EU accessibility statement generator

Site: https://gerardd95.github.io/eu-accessibility-statement/ (NL `/nl/`, DE `/de/`, EN `/en/`; guides `applies/`, `include/`, `sources/`, own statement `accessibility/`).
Paid companion: EAA Accessibility Kit, EUR 24, https://draadjer.gumroad.com/l/eaa-accessibility-kit (linked from the generator and the `applies/` and `include/` guides in all three languages; not from `sources/` or `accessibility/`).

## Audience
- Owners of small web shops and booking sites in NL/DE (1-50 staff) who heard the European Accessibility Act "started in June 2025" and want to know: am I affected, and what do I put on my site.
- Freelance web developers and small agencies (WordPress/WooCommerce, Shopify, Lightspeed, Shopware) who need a repeatable statement per client, in the client's language.
- Office/marketing staff told to "sort the toegankelijkheidsverklaring / Barrierefreiheitserklärung".
They search in their own language, scan on mobile, and trust pages that cite the law paragraph and a check date. Tone: calm, practical, no fear-mongering, never "avoid fines now".

## Principle
No spam. One honest post per channel, answer real questions rather than drop links, always disclose "I built this", never fake accounts, sock puppets, vote rings or bought links. Every post says "not legal advice / geen juridisch advies / keine Rechtsberatung". Lead with the free generator and the micro-enterprise check; mention the paid kit only where self-promotion rules allow and only in EN/NL.

**German caveat:** all German pages that carry the generator (`/de/`, `/de/applies/`, `/de/include/`) also show the paid-kit box. Until an Impressum exists (owner task), do not push German posts that lead to a page with a buy link. DE drafts are written but on HOLD; the only DE link that is kit-free today is `/de/sources/`. Option for the coordinator: hide the kit box on DE pages (config change) so DE distribution can start before the Impressum.

## Already automated (verified in the repo, 2026-12-16)
- `sitemap.xml` with hreflang nl/de/en + x-default for all 15 pages, `robots.txt` pointing to it; the portfolio root robots.txt lists product sitemaps.
- Canonical/OpenGraph meta tags on the pages.
- IndexNow key file is published (`docs/7460742b1ea4c0f18c94b217ff5e8187.txt`, from `build.mjs`). **No IndexNow ping script exists in this repo** (unlike eu-einvoice-tool `scripts/indexnow.mjs`): gap, worth adding.
- **No visit counter exists** in this repo (no count.js / counter keys): gap, there is no way to measure distribution results except Gumroad sales. Add the portfolio counter before the first owner post if possible.
- No `.github/workflows` in this repo.

## Ranked channels
| # | Channel | Needs | Why / expected | Status |
|---|---|---|---|---|
| 1 | LinkedIn post (EN, then NL) by owner | owner LinkedIn | Agencies, freelancers and shop owners are there; EAA is a recurring LinkedIn topic in NL/BE/DE; one post reaches the owner's network and gets reshared by web people | draft ready (A, D) - **this week** |
| 2 | Answer real questions: "do I need an accessibility statement / since 28 June 2025" on Reddit, Stack Exchange (webmasters.stackexchange.com, ux.stackexchange.com), WordPress.org support forums, Shopify Community, WooCommerce community | account per site | High intent, evergreen; only answer when the question matches, disclose authorship | answer template G ready; needs owner account |
| 3 | Reddit r/webdev (Showoff Saturday thread only), r/accessibility | owner Reddit account; read each sub's self-promo rules first (r/webdev allows self-promo only on Saturdays in its showcase rules) | Developers who build shops for clients; r/accessibility is sceptical of overlays/automations, so stress "drafting aid, honest partial status, no overlay" | draft ready (B); needs owner account |
| 4 | Dutch communities: r/thenetherlands is general (low fit, likely removed); better: Dutch webdesign/WordPress communities (WordPress NL Slack/forum, Tweakers forum "Webdesign & Graphics", Facebook groups for webshop owners) | forum account | NL is the strongest fit (ACM supervises, statement must be available orally - the generator includes that option) | draft ready (E); needs owner account |
| 5 | dev.to article (EN) | dev.to account (GitHub OAuth possible, but it is still a new identity: owner decides) | Evergreen, ranks for "European Accessibility Act accessibility statement"; backlink with canonical | outline ready (C); needs owner account |
| 6 | Awesome lists on GitHub: `brunopulis/awesome-a11y` (~2k stars, active, last push 2026-12-09), `lukeslp/awesome-accessibility` (~130 stars, active 2026-12) | PR from GerardD95 | Evergreen backlinks from accessibility professionals; a free, open-source, MIT, source-cited tool fits a "Tools"/"Generators" section | can be done by Claude via GitHub; contribution rules NOT verified (repo contents not readable in this session): read CONTRIBUTING.md and match the list's entry format before opening the PR; one PR per list. Draft entry H |
| 7 | GitHub Discussions / issues of related OSS (e.g. `accessibility-luxembourg/a11yStatementGen`, `Yodzira/eaa-statement`, a11y tool repos) | GerardD95 | Only where a thread asks for NL/DE output or the business (EAA) statement; never open promo issues | can be done by Claude via GitHub, only on a matching open thread |
| 8 | German Shopbetreiber forums (shopbetreiber-blog.de comments, Shopware community forum, r/de_EDV, r/selbststaendig) | owner account + Impressum | Big BFSG audience, but buy-link sensitivity | **HOLD until Impressum** (or kit box hidden on DE pages); draft F ready |
| 9 | Directories: AlternativeTo, SaaSHub, Product Hunt | account each | Low traffic, some backlinks | one-liner I ready; needs owner account |

## Measurement
Today only Gumroad sales are measurable. Once a counter is added: track visits per language and referrer; record in the registry `metrics/` weekly. Post at most 2 owner drafts per week and note the date/channel in the registry so effects can be attributed.
