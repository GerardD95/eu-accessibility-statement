# Audience

## Who

Owner-operators and the people who build for them:

1. **Owner of a small web shop or booking site** (NL/DE, 1–50 staff). Not technical, not a lawyer. Heard from an accountant, a platform newsletter (Shopify, WooCommerce, Lightspeed, Shopware) or a competitor that "something about accessibility" became mandatory in June 2025. Wants to know: *am I affected, and what do I have to put on my site by Friday?*
2. **Freelance web developer / small agency** doing this for many clients. Wants a fast, repeatable output they can paste into a CMS and hand over, in the client's language.
3. **Office manager / marketing person** told by the boss to "sort the Barrierefreiheitserklärung / toegankelijkheidsverklaring".

Languages: Dutch, German, English (EN also used by agencies and by other EU countries).

## What they are afraid of

- A fine or a warning letter (Abmahnung) they do not understand.
- Writing something false ("fully compliant") that is worse than writing nothing.
- Paying a consultant for something that turns out to be a one-page text.

## How they look for information

- Search queries in their own language: "toegankelijkheidsverklaring webshop", "Barrierefreiheitserklärung Muster", "BFSG Kleinstunternehmen", "European Accessibility Act do I need a statement".
- Mobile, between other tasks, often one-handed. They scan, they do not read. They bounce from anything that looks like SaaS marketing or asks for an email.
- They check whether a page names the actual law paragraph and a date. They trust a page that says what it does *not* know.

## Tone

Plain, calm, practical, a little dry. A helpful clerk, not a salesperson and not a lawyer. Short sentences. Say "you" / "u" / "Sie" (formal in NL and DE). No fear-mongering countdowns, no "avoid fines now!". Honest about uncertainty: "not legal advice", "check with the authority".

## Trust signals that matter to them

- Each legal claim carries the source (law, paragraph, official page) and the date we checked it.
- "Runs in your browser. Nothing is sent anywhere." stated on the page and verifiable (no accounts, no ads, no third-party scripts).
- The site has its own accessibility statement, generated with its own tool, and meets WCAG 2.2 AA.
- Explicit limits: the output is a draft, you must make sure it is true for your site.
- Named authority (ACM in NL, Marktüberwachungsstelle der Länder in DE) in the output.

## Outcome-first scan (10 seconds)

1. Headline states the outcome: *"Your accessibility statement, ready to publish in 5 minutes."*
2. One button: start. Under it, one link: *Do I even need one?*
3. A live preview of the finished document is visible while answering, so the outcome is never abstract.

## Design direction

**Not** the portfolio's dark, monospaced, developer-tool look (dark navy, mono type, terminal green/amber). This audience is a shop owner holding a coffee and a form to fill in, so the identity borrows from **official paper forms and municipal notices**: warm paper, ink, a stamp.

- **Palette:** paper `#FAF6EC`, ink `#1B1F1D`, deep civic green `#0E5A44` (primary actions, links), vermilion stamp red `#B3321E` (the single accent: step numbers, "not legal advice" stamp), muted rule lines `#CFC6B0`. All text pairs ≥ 4.5:1; focus rings are a thick 3px ink/yellow double ring.
- **Type:** serif for headings and the statement preview (system "Iowan Old Style / Charter / Georgia" stack, no web font downloads), humanist sans for UI controls (system-ui). Large base size (18px), generous line height 1.6.
- **Layout:** left-aligned like a form: numbered sections ("1. Who are you", "2. What does your site do") with ruled lines, boxed fields with visible labels (never placeholder-only), the generated statement shown on a "sheet of paper" with a slight shadow and a rubber-stamp "Draft, check before publishing". Light only by default but honours `prefers-color-scheme: dark` with a dim-paper variant, and `prefers-contrast`/reduced-motion.
- **Mobile first:** single column, sticky "Copy / Download" bar at the bottom of the preview, 48px touch targets.
- **Language switch** is a visible three-link group (NL · DE · EN), always in the header, never a dropdown.
- No stock illustrations, no gradients, no hero image. The document itself is the hero.
