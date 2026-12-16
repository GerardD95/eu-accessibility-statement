# Ready-to-post drafts: EU accessibility statement generator

**This week's picks (owner to post):**
1. **A. LinkedIn (EN)** -> https://gerardd95.github.io/eu-accessibility-statement/en/applies/
2. **D. LinkedIn (NL)** -> https://gerardd95.github.io/eu-accessibility-statement/nl/applies/

Post the EN one first, the NL one 2-3 days later. Do not post both on the same day. Every draft discloses authorship and says it is not legal advice. Facts used below are taken from the live pages (checked 2026-12-13 per the Sources page): duties since 28 June 2025, no transition period for services, micro-enterprise exemption for services (fewer than 10 people and turnover or balance sheet at most EUR 2 million, BFSG § 3 (3), § 2 Nr. 17; ACM for NL), B2B-only is out of scope, no audit or certificate required (ACM), statement in NL must also be available orally (ACM), authorities ACM (NL) and MLBF (DE).

---

## A. LinkedIn (EN) - this week's pick
Channel: owner LinkedIn
Target URL: https://gerardd95.github.io/eu-accessibility-statement/en/applies/

Body:
Since 28 June 2025 the European Accessibility Act applies to online shops and booking sites that sell to consumers. There is no transition period for services.

Two things I keep seeing small businesses miss:
- Micro-enterprises are exempt for services: fewer than 10 people and at most EUR 2 million turnover or balance sheet. If you sell only to businesses, it does not apply either.
- If you are covered, you have to publish information on how your service meets the accessibility requirements, including what does not work yet and which authority supervises you. No audit or certificate is required.

I built a free generator that writes that statement in Dutch, German or English in about five minutes. It runs in your browser: no account, no tracking, nothing sent to a server. It starts with a three-question check of whether you need one at all, and it pushes you towards an honest "partly meets" with a list of known issues rather than an unchecked "fully compliant".

Do I need one? https://gerardd95.github.io/eu-accessibility-statement/en/applies/

Every legal claim links to its source (German BFSG, the Dutch regulator ACM) with the date it was checked. It is a drafting aid, not legal advice. Open source, feedback welcome.

#accessibility #EAA #ecommerce #webdevelopment

---

## B. Reddit r/webdev (Showoff Saturday) or r/accessibility
Channel: Reddit, owner account. r/webdev: only in the Saturday showcase per sub rules. r/accessibility: read the rules first; post as a question for feedback, not an ad.
Target URL: https://gerardd95.github.io/eu-accessibility-statement/en/

Title: I built a free, client-side EAA accessibility statement generator (NL/DE/EN), feedback on the wording welcome

Body:
Disclosure: I made this. It is free and MIT-licensed.

A lot of client sites (small web shops, booking sites) now need an accessibility statement under the European Accessibility Act, and most templates I found were either public-sector forms or SaaS sign-up funnels. So I wrote a static generator: you answer a few questions and the statement appears next to the form, in Dutch, German or English. Output can be copied as HTML or plain text, or downloaded.

Design choices you might care about:
- Everything runs in the browser. No accounts, no analytics, no third-party scripts.
- Nothing is pre-ticked. The measures list only says "we have taken these measures" for what you actually tick, and copying is blocked until required fields are filled.
- Conformity options include "partly" and "not checked yet", with a table of known problems and the alternative for each.
- Covers the exceptions (pre-28-June-2025 documents and media, third-party content, archives, maps), oral availability, and the authority (ACM / MLBF / other).
- The site publishes its own statement, generated with the tool, and lists its own known issue (the live preview is not announced to screen readers).

It is not an overlay and it does not make a site accessible; it documents where you stand. Not legal advice. Sources with check dates: https://gerardd95.github.io/eu-accessibility-statement/en/sources/

I would especially like feedback from people who write these statements for clients: what is missing or worded wrong?

https://gerardd95.github.io/eu-accessibility-statement/en/

---

## C. dev.to article outline (EN)
Channel: dev.to (owner account), canonical URL set to the guide.
Target URL: https://gerardd95.github.io/eu-accessibility-statement/en/include/

Title: What goes into an EAA accessibility statement (and why I built the generator without a backend)

Outline (800-1000 words; verify every claim against the live Sources page before publishing):
1. Context: since 28 June 2025 the EAA covers e-commerce for consumers; no transition period for services; micro-enterprise exemption for services. Link `/en/applies/`.
2. The five things a statement contains: what the service is, how it meets the requirements, what does not work yet (with alternatives), contact (incl. oral availability in NL), the supervising authority. Map to BFSG Anlage 3 Nr. 1 and § 14; ACM guidance. Link `/en/include/`.
3. Honest defaults as a product decision: nothing pre-ticked, "partly" beats an unchecked "fully", copy blocked until required fields are filled.
4. Why client-side: business data and contact details never leave the browser; a static site on GitHub Pages; same output in three languages.
5. Eating our own cooking: the site's own statement and its known issue (live preview not announced to screen readers), axe-core WCAG 2.2 AA checks (`npm run a11y`) before release.
6. Limits: drafting aid, not legal advice; Dutch statute text and other EU countries not verified by us. Link the repo and invite issues.
Tags: a11y, webdev, ecommerce, opensource.

---

## D. LinkedIn (NL) - this week's pick
Channel: owner LinkedIn
Target URL: https://gerardd95.github.io/eu-accessibility-statement/nl/applies/

Body:
Sinds 28 juni 2025 geldt de European Accessibility Act voor webshops en boekingssites die aan consumenten verkopen. Voor diensten is er geen overgangsperiode.

Wat ik veel ondernemers zie missen:
- Micro-ondernemingen vallen er voor diensten niet onder: minder dan 10 mensen en hooguit € 2 miljoen omzet of balanstotaal. Verkoopt u alleen aan bedrijven, dan geldt het ook niet.
- Valt u er wel onder, dan moet u een toegankelijkheidsverklaring publiceren: hoe uw site aan de eisen voldoet, wat nog niet werkt en wie toezicht houdt (de ACM). Een audit of certificaat is niet verplicht, en de verklaring moet ook mondeling beschikbaar zijn.

Ik heb een gratis generator gemaakt die die verklaring in een paar minuten opstelt, in het Nederlands, Duits of Engels. Alles gebeurt in uw browser: geen account, geen tracking, er wordt niets verstuurd. Hij begint met drie vragen of u er überhaupt een nodig heeft.

Heb ik er een nodig? https://gerardd95.github.io/eu-accessibility-statement/nl/applies/

Elke juridische bewering verwijst naar de bron (ACM, de Duitse BFSG) met de datum van controle. Het is een hulpmiddel bij het opstellen, geen juridisch advies. Open source; opmerkingen zijn welkom.

#toegankelijkheid #webshop #EAA #webdesign

---

## E. Forum (NL): webdesign / WordPress / webshop community
Channel: Tweakers forum (Webdesign & Graphics), WordPress NL community, webshop-ondernemers groepen; owner account. Liefst als antwoord op een bestaande vraag.
Target URL: https://gerardd95.github.io/eu-accessibility-statement/nl/

Titel: Gratis generator voor de toegankelijkheidsverklaring (EAA), draait in je browser

Tekst:
Voor wie webshops of boekingssites voor klanten bouwt: sinds 28 juni 2025 moeten veel van die sites een toegankelijkheidsverklaring hebben onder de European Accessibility Act (toezicht: ACM). Ik heb daarvoor een gratis tool gemaakt (open source, MIT). Je beantwoordt een paar vragen en de verklaring verschijnt ernaast, in het Nederlands, Duits of Engels, als HTML of platte tekst.

- Geen account, geen tracking, er gaat niets naar een server.
- Niets staat vooraf aangevinkt; "voldoet gedeeltelijk" met een lijst bekende problemen en een alternatief per probleem.
- Bevat de uitzonderingen (oude pdf's en video van vóór 28 juni 2025, inhoud van derden, archief, kaarten) en de optie dat de verklaring mondeling beschikbaar is.
- Begint met een check of je klant er überhaupt onder valt (micro-ondernemingen zijn voor diensten uitgezonderd).

https://gerardd95.github.io/eu-accessibility-statement/nl/
Bronnen met controledatum: https://gerardd95.github.io/eu-accessibility-statement/nl/sources/

Geen juridisch advies; de klant blijft zelf verantwoordelijk dat de verklaring klopt. Disclaimer: ik heb het zelf gemaakt. Feedback op de Nederlandse formulering hoor ik graag.

---

## F. Forum / Reddit (DE) - HOLD until Impressum (or kit box hidden on DE pages)
Channel: r/de_EDV, Shopware-Community-Forum, Shopbetreiber-Foren; owner account. Only as an answer to a matching question. Free generator only, no mention of the paid kit.
Target URL: https://gerardd95.github.io/eu-accessibility-statement/de/ (note: this page currently also shows the paid-kit box; that is why this draft is on hold)

Titel: Kostenloser Generator für die Barrierefreiheitserklärung nach BFSG (läuft komplett im Browser)

Text:
Seit dem 28. Juni 2025 gilt das Barrierefreiheitsstärkungsgesetz (BFSG) für viele Online-Shops und Buchungsseiten, die an Verbraucher verkaufen. Für Dienstleistungen gibt es keine Übergangsfrist. Ich habe einen kostenlosen Open-Source-Generator (MIT) gebaut, der die Informationen zur Barrierefreiheit nach BFSG Anlage 3 als Erklärung formuliert, auf Deutsch, Niederländisch oder Englisch.

- Kein Konto, kein Tracking, nichts wird an einen Server gesendet.
- Vorab ein Kurzcheck: Kleinstunternehmen, die Dienstleistungen erbringen, sind nach § 3 Abs. 3 BFSG ausgenommen (weniger als 10 Beschäftigte und höchstens 2 Mio. € Jahresumsatz oder Jahresbilanzsumme, § 2 Nr. 17). Reiner B2B-Verkauf fällt nicht darunter.
- Nichts ist vorausgewählt; "teilweise erfüllt" mit einer Liste bekannter Probleme statt eines ungeprüften "vollständig".
- Nennt die Marktüberwachungsstelle der Länder (MLBF) als zuständige Behörde.

Quellen mit Prüfdatum: https://gerardd95.github.io/eu-accessibility-statement/de/sources/

Keine Rechtsberatung; Sie müssen selbst sicherstellen, dass die Erklärung für Ihre Seite stimmt. Hinweis: Das Tool ist von mir. Über Rückmeldungen zur Formulierung freue ich mich.

---

## G. Answer template: "Do I need an accessibility statement under the EAA / since 28 June 2025?"
Channel: Reddit, Stack Exchange (webmasters, ux), WordPress.org / Shopify / WooCommerce forums. Only for a matching question; adapt the first lines to the asker's situation.
Target URL: https://gerardd95.github.io/eu-accessibility-statement/en/applies/ (NL asker: `/nl/applies/`; DE asker: link `/de/sources/` only until the Impressum exists)

Body:
Short version (not legal advice):
1. Does a consumer buy, book or sign up through the site or app? If you only sell to businesses, or the site is purely informational, the EAA service rules do not apply.
2. Are you a micro-enterprise (fewer than 10 people and at most EUR 2 million turnover or balance sheet)? Then the service obligations do not apply to you (Germany: BFSG § 3 (3); the Dutch regulator ACM says the same). The Commission's guidance explains how to count staff.
3. Otherwise yes: since 28 June 2025, with no transition period for services. You must make the site meet EN 301 549 / WCAG 2.1 AA and publish information on how it meets the requirements: what the service is, how it complies, what does not work yet and the alternative, how to contact you, and the supervising authority (ACM in NL, MLBF in DE). No audit or certificate is required. In NL it must also be available orally.

If it helps, I built a free generator that writes that statement in NL/DE/EN in the browser (disclosure: it is mine; no account, nothing uploaded). It starts with the same three-question check: <target URL>. The sources and the date they were checked are listed on its Sources page.

---

## H. Awesome-list entry (GitHub PR from GerardD95)
Channel: `brunopulis/awesome-a11y`, then `lukeslp/awesome-accessibility`. Read CONTRIBUTING.md first and copy the list's exact format and section (likely "Tools" or "Generators"); one PR per list, no other changes.
Target URL: https://gerardd95.github.io/eu-accessibility-statement/

Entry: `[EU accessibility statement generator](https://gerardd95.github.io/eu-accessibility-statement/) - Free, client-side generator for the business accessibility statement required by the European Accessibility Act, in Dutch, German and English, with sourced guides. MIT ([source](https://github.com/GerardD95/eu-accessibility-statement)).`
PR description: "Adds a free, open-source generator for EAA accessibility statements (NL/DE/EN). Disclosure: I maintain it. It runs entirely in the browser, has no tracking, and its own accessibility statement is published on the site."

---

## I. Directory one-liner
Channel: AlternativeTo, SaaSHub, Product Hunt (owner accounts).
Target URL: https://gerardd95.github.io/eu-accessibility-statement/

- Name: EU accessibility statement generator
- Tagline: Free EAA accessibility statement in Dutch, German or English, in 5 minutes, in your browser.
- Description: Answer a few questions and get a ready-to-publish accessibility statement for the European Accessibility Act, with known issues, exceptions, contact and supervising authority. No account, no tracking. Not legal advice.
- Category: Accessibility / Legal templates / Web development. Pricing: Free, open source (MIT).
