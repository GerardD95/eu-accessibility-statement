// All user-facing copy per language. Legal claims carry a source id from SOURCES.

export const CHECKED = '2026-12-13';

export const SOURCES = {
  bfsg1: { label: 'BFSG § 1 (Zweck und Anwendungsbereich)', url: 'https://www.gesetze-im-internet.de/bfsg/__1.html' },
  bfsg2: { label: 'BFSG § 2 (Begriffsbestimmungen)', url: 'https://www.gesetze-im-internet.de/bfsg/__2.html' },
  bfsg3: { label: 'BFSG § 3 (Barrierefreiheit)', url: 'https://www.gesetze-im-internet.de/bfsg/__3.html' },
  bfsg14: { label: 'BFSG § 14 (Pflichten des Dienstleistungserbringers)', url: 'https://www.gesetze-im-internet.de/bfsg/__14.html' },
  bfsg16: { label: 'BFSG § 16 (Grundlegende Veränderungen)', url: 'https://www.gesetze-im-internet.de/bfsg/__16.html' },
  bfsg17: { label: 'BFSG § 17 (Unverhältnismäßige Belastungen)', url: 'https://www.gesetze-im-internet.de/bfsg/__17.html' },
  bfsgA4: { label: 'BFSG Anlage 4 (Beurteilung der unverhältnismäßigen Belastung)', url: 'https://www.gesetze-im-internet.de/bfsg/anlage_4.html' },
  bfsg38: { label: 'BFSG § 38 (Übergangsbestimmungen)', url: 'https://www.gesetze-im-internet.de/bfsg/__38.html' },
  bfsgA3: { label: 'BFSG Anlage 3 (Informationen über Dienstleistungen)', url: 'https://www.gesetze-im-internet.de/bfsg/anlage_3.html' },
  acm: {
    label: 'ACM: Toegankelijkheid van e-handelsdiensten en elektronische communicatiediensten',
    url: 'https://www.acm.nl/nl/toegankelijkheid/toegankelijkheid-van-e-handelsdiensten-en-elektronische-communicatiediensten',
  },
  bfb: {
    label: 'Bundesfachstelle Barrierefreiheit: BFSG, Überwachung und Beschwerden',
    url: 'https://www.bundesfachstelle-barrierefreiheit.de/DE/Fachwissen/Produkte-und-Dienstleistungen/Barrierefreiheitsstaerkungsgesetz/barrierefreiheitsstaerkungsgesetz_node.html',
  },
  mlbf: { label: 'Marktüberwachungsstelle der Länder (MLBF)', url: 'https://www.mlbf.de' },
  eaa: { label: 'Directive (EU) 2019/882 on EUR-Lex', url: 'https://eur-lex.europa.eu/eli/dir/2019/882/oj' },
  digi: { label: 'DigiToegankelijk (Ministerie van BZK): public-sector regime', url: 'https://www.digitoegankelijk.nl/' },
};

const src = (id, text) => `<a href="${SOURCES[id].url}" rel="noopener">${text || SOURCES[id].label}</a>`;

export const UI = {
  en: {
    name: 'Accessibility statement generator',
    short: 'Accessibility statement',
    metaDesc:
      'Free generator for the accessibility statement EU web shops and small businesses need under the European Accessibility Act. Runs in your browser. Output in Dutch, German and English.',
    skip: 'Skip to content',
    nav: { home: 'Generator', applies: 'Do I need one?', include: 'What to include', sources: 'Sources', a11y: 'Accessibility' },
    langLabel: 'Language',
    h1: 'Your accessibility statement, ready to publish in 5 minutes.',
    lead: 'Answer a few questions. The finished statement appears next to them, in Dutch, German or English. Nothing leaves your browser.',
    notAdvice:
      'Draft, not legal advice. You are responsible for making sure it is true for your site.',
    checkApplies: 'Do I even need one?',
    stamp: 'Draft: check before publishing',
    x: {
      hq: {
        h: 'Do I even need one? Three questions.',
        q1: 'Do consumers buy, book or sign up on your website or app?',
        q1y: 'Yes',
        q1n: 'No, only businesses or only information',
        q2: 'Do you have fewer than 10 people?',
        q3: 'Is your yearly turnover or balance sheet total at most € 2 million?',
        y: 'Yes',
        n: 'No',
        src: 'Basis: BFSG § 3 (3) and § 2 Nr. 17 (Germany), ACM guidance (Netherlands). Not legal advice.',
        more: 'Details and sources',
      },
      needs: 'Still to fill in:',
      labels: { org: 'business name', url: 'website address (starting with https://)', email: 'email address', issues: 'at least one known problem (you chose “partly” or “not yet”)' },
      ready: 'Ready to copy.',
      view: 'View statement',
      form: 'Back to the form',
      nextTitle: 'Next step: publish it',
      nextText: 'Put it on its own page, for example /accessibility, and link it from the footer of every page:',
      snippet: '<a href="/accessibility">Accessibility statement</a>',
      review: 'Add a yearly review reminder (.ics)',
      icsTitle: 'Review the accessibility statement',
      adv: 'More options: content the law leaves out, disproportionate burden',
      measuresHint: 'Only tick what you have actually checked. The statement says “we have taken these measures”.',
      countryHint: 'Check that this authority is responsible for your service. Look up the competent authority if unsure.',
    },
    steps: {
      org: 'Who are you?',
      service: 'What does your site do?',
      status: 'How accessible is it today?',
      measures: 'What have you done?',
      issues: 'What does not work yet?',
      exempt: 'Content the law leaves out',
      contact: 'How can people reach you?',
      country: 'Who supervises you?',
    },
    f: {
      outLang: 'Language of the statement',
      org: 'Business name',
      url: 'Website address',
      urlHint: 'Starts with https://',
      service: 'Type of service',
      services: { webshop: 'Web shop (order and pay online)', booking: 'Booking or reservations', other: 'Other online service for consumers' },
      serviceDesc: 'Describe the service in one or two sentences (optional)',
      serviceDescHint: 'For example: “We sell running shoes and let customers book fitting appointments.”',
      status: 'Where does your site stand?',
      statuses: {
        full: 'It meets the standard (to the best of my knowledge)',
        partial: 'It partly meets the standard',
        none: 'It does not meet the standard yet',
        unassessed: 'I have not checked yet',
      },
      statusHint: 'Pick the honest one. “Partly” with a list of known issues is better than an unchecked “fully”.',
      standard: 'Standard',
      standards: { wcag21: 'EN 301 549 / WCAG 2.1 AA (what the authorities refer to today)', wcag22: 'EN 301 549 and WCAG 2.2 AA (recommended for new work)' },
      method: 'How did you check?',
      methods: { self: 'I checked it myself', tools: 'Testing tools plus manual checks', audit: 'An independent party audited it' },
      assessedDate: 'Date of the check (optional)',
      measures: 'Tick what is true for your site',
      features: {
        keyboard: 'Everything works with a keyboard only',
        screenreader: 'Screen readers can read the pages',
        contrast: 'Text and buttons have enough contrast',
        zoom: 'Text can be enlarged to 200%',
        alt: 'Informative images have text alternatives',
        captions: 'Videos have captions or a transcript',
        forms: 'Form fields have labels and helpful errors',
        checkout: 'Login, ordering and paying work without a mouse',
        structure: 'Pages have headings and a clear structure',
        mobile: 'Works on phone and tablet',
      },
      issues: 'Known problems',
      issuesHint: 'One row per problem. Say what does not work, and what a customer can do instead.',
      issueWhat: 'What does not work?',
      issueAlt: 'What can people do instead?',
      addIssue: 'Add a problem',
      removeIssue: 'Remove this problem',
      exempt: 'Tick what applies',
      exemptions: {
        oldDocs: 'PDF and Word files published before 28 June 2025',
        oldMedia: 'Audio and video published before 28 June 2025',
        thirdParty: 'Content from third parties you do not control',
        archive: 'Archive content not updated since 28 June 2025',
        maps: 'Online maps (with accessible navigation information)',
      },
      burden: 'Relying on “disproportionate burden” for something? Say what (optional)',
      burdenHint: 'You must have documented the assessment and notified the authority. Leave empty if not applicable.',
      email: 'Email for accessibility questions',
      phone: 'Phone (optional)',
      address: 'Postal address (optional)',
      responseDays: 'We reply within (working days)',
      oral: 'Offer this statement orally on request (phone or read aloud)',
      country: 'Country of your business',
      countries: { NL: 'Netherlands (ACM)', DE: 'Germany (MLBF)', other: 'Other EU country' },
      authorityName: 'Name of the supervisory authority',
      authorityUrl: 'Website of the authority (optional)',
      authorityHint: 'Look up the market surveillance authority for accessibility in your country.',
      date: 'Date of this statement',
    },
    out: {
      title: 'Your statement',
      preview: 'Preview',
      copyHtml: 'Copy HTML',
      copyText: 'Copy text',
      dlHtml: 'Download page (.html)',
      dlText: 'Download text (.txt)',
      copied: 'Copied.',
      failed: 'Copy failed. Select the text in the box and copy it by hand.',
      htmlCode: 'HTML code',
      textCode: 'Plain text',
      placeEx: 'Publish it where visitors can find it: link it from the footer of every page (and from your terms and conditions).',
      checklist: 'Before you publish',
      checks: [
        'Read every sentence. Remove anything that is not true for your site.',
        'Publish it on a page that itself is accessible.',
        'Link it from the footer of every page, and offer it by phone or in another format if asked.',
        'Review it whenever your site changes, and at least once a year.',
      ],
    },
    privacy: 'No account, no cookies, no ads, only an anonymous visit counter. Everything you type stays in this page.',
    footer: {
      by: 'Free and open source.',
      notAdvice:
        'Not legal advice. Checked against the sources on the Sources page on 13 December 2026; laws change.',
      repo: 'Source code',
    },
  },
  nl: {
    name: 'Toegankelijkheidsverklaring maken',
    short: 'Toegankelijkheidsverklaring',
    metaDesc:
      'Gratis generator voor de toegankelijkheidsverklaring die webshops en kleine bedrijven nodig hebben onder de European Accessibility Act. Draait in uw browser. Uitvoer in Nederlands, Duits en Engels.',
    skip: 'Direct naar de inhoud',
    nav: { home: 'Generator', applies: 'Heb ik er een nodig?', include: 'Wat moet erin', sources: 'Bronnen', a11y: 'Toegankelijkheid' },
    langLabel: 'Taal',
    h1: 'Uw toegankelijkheidsverklaring, in 5 minuten klaar om te publiceren.',
    lead: 'Beantwoord een paar vragen. De verklaring verschijnt ernaast, in het Nederlands, Duits of Engels. Er verlaat niets uw browser.',
    notAdvice: 'Concept, geen juridisch advies. U bent zelf verantwoordelijk dat het klopt voor uw site.',
    checkApplies: 'Heb ik er wel een nodig?',
    stamp: 'Concept: controleer voor publicatie',
    x: {
      hq: {
        h: 'Heb ik er wel een nodig? Drie vragen.',
        q1: 'Kopen, boeken of melden consumenten zich aan via uw website of app?',
        q1y: 'Ja',
        q1n: 'Nee, alleen bedrijven of alleen informatie',
        q2: 'Werken er bij u minder dan 10 mensen?',
        q3: 'Is uw jaaromzet of balanstotaal ten hoogste € 2 miljoen?',
        y: 'Ja',
        n: 'Nee',
        src: 'Grondslag: BFSG § 3 lid 3 en § 2 nr. 17 (Duitsland), uitleg van de ACM (Nederland). Geen juridisch advies.',
        more: 'Uitleg en bronnen',
      },
      needs: 'Nog in te vullen:',
      labels: { org: 'bedrijfsnaam', url: 'websiteadres (begint met https://)', email: 'e-mailadres', issues: 'minstens één bekend probleem (u koos “gedeeltelijk” of “nog niet”)' },
      ready: 'Klaar om te kopiëren.',
      view: 'Bekijk verklaring',
      form: 'Terug naar het formulier',
      nextTitle: 'Volgende stap: publiceren',
      nextText: 'Zet hem op een eigen pagina, bijvoorbeeld /toegankelijkheid, en link ernaar in de footer van elke pagina:',
      snippet: '<a href="/toegankelijkheid">Toegankelijkheidsverklaring</a>',
      review: 'Jaarlijkse herinnering om te herzien (.ics)',
      icsTitle: 'Toegankelijkheidsverklaring herzien',
      adv: 'Meer opties: inhoud buiten de wet, onevenredige last',
      measuresHint: 'Vink alleen aan wat u hebt gecontroleerd. In de verklaring staat “wij hebben deze maatregelen genomen”.',
      countryHint: 'Controleer of deze toezichthouder voor uw dienst bevoegd is. Zoek de bevoegde toezichthouder op als u het niet zeker weet.',
    },
    steps: {
      org: 'Wie bent u?',
      service: 'Wat doet uw site?',
      status: 'Hoe toegankelijk is hij nu?',
      measures: 'Wat heeft u gedaan?',
      issues: 'Wat werkt nog niet?',
      exempt: 'Inhoud die de wet buiten beschouwing laat',
      contact: 'Hoe bereiken mensen u?',
      country: 'Wie houdt toezicht?',
    },
    f: {
      outLang: 'Taal van de verklaring',
      org: 'Bedrijfsnaam',
      url: 'Websiteadres',
      urlHint: 'Begint met https://',
      service: 'Soort dienst',
      services: { webshop: 'Webshop (online bestellen en betalen)', booking: 'Boeken of reserveren', other: 'Andere online dienst voor consumenten' },
      serviceDesc: 'Beschrijf de dienst in een of twee zinnen (optioneel)',
      serviceDescHint: 'Bijvoorbeeld: “Wij verkopen hardloopschoenen en klanten kunnen een pasafspraak boeken.”',
      status: 'Hoe staat uw site ervoor?',
      statuses: {
        full: 'Mijn website voldoet aan de eisen (voor zover ik weet)',
        partial: 'Mijn website voldoet gedeeltelijk aan de eisen',
        none: 'Mijn website voldoet nog niet aan de eisen',
        unassessed: 'Ik heb nog niet gecontroleerd',
      },
      statusHint: 'Kies het eerlijke antwoord. “Gedeeltelijk” met een lijst bekende problemen is beter dan een ongecontroleerd “volledig”.',
      standard: 'Standaard',
      standards: { wcag21: 'EN 301 549 / WCAG 2.1 AA (de eis waar de toezichthouder nu naar verwijst)', wcag22: 'EN 301 549 en WCAG 2.2 AA (aanbevolen voor nieuw werk)' },
      method: 'Hoe heeft u gecontroleerd?',
      methods: { self: 'Ik heb het zelf gecontroleerd', tools: 'Testtools plus handmatige controle', audit: 'Een onafhankelijke partij heeft het beoordeeld' },
      assessedDate: 'Datum van de controle (optioneel)',
      measures: 'Vink aan wat voor uw site klopt',
      features: {
        keyboard: 'Alles werkt met alleen een toetsenbord',
        screenreader: 'Schermlezers kunnen de pagina’s lezen',
        contrast: 'Tekst en knoppen hebben genoeg contrast',
        zoom: 'Tekst kan tot 200% vergroot worden',
        alt: 'Informatieve afbeeldingen hebben een tekstalternatief',
        captions: 'Video’s hebben ondertiteling of een transcript',
        forms: 'Formuliervelden hebben labels en bruikbare foutmeldingen',
        checkout: 'Inloggen, bestellen en betalen werkt zonder muis',
        structure: 'Pagina’s hebben koppen en een duidelijke structuur',
        mobile: 'Werkt op telefoon en tablet',
      },
      issues: 'Bekende problemen',
      issuesHint: 'Eén regel per probleem. Licht toe wat niet werkt en wat een klant in plaats daarvan kan doen.',
      issueWhat: 'Wat werkt niet?',
      issueAlt: 'Wat kunnen mensen in plaats daarvan doen?',
      addIssue: 'Probleem toevoegen',
      removeIssue: 'Dit probleem verwijderen',
      exempt: 'Vink aan wat van toepassing is',
      exemptions: {
        oldDocs: 'PDF- en Word-bestanden van vóór 28 juni 2025',
        oldMedia: 'Audio en video van vóór 28 juni 2025',
        thirdParty: 'Inhoud van derden waar u geen controle over heeft',
        archive: 'Archiefinhoud die sinds 28 juni 2025 niet is bijgewerkt',
        maps: 'Online kaarten (met toegankelijke navigatie-informatie)',
      },
      burden: 'Doet u voor iets een beroep op “onevenredige last”? Licht toe (optioneel)',
      burdenHint: 'U moet de beoordeling hebben vastgelegd en de toezichthouder hebben gemeld. Laat leeg als dit niet geldt.',
      email: 'E-mail voor vragen over toegankelijkheid',
      phone: 'Telefoon (optioneel)',
      address: 'Postadres (optioneel)',
      responseDays: 'Wij reageren binnen (werkdagen)',
      oral: 'Deze verklaring op verzoek ook mondeling aanbieden (telefoon of voorlezen)',
      country: 'Land van uw bedrijf',
      countries: { NL: 'Nederland (ACM)', DE: 'Duitsland (MLBF)', other: 'Ander EU-land' },
      authorityName: 'Naam van de toezichthouder',
      authorityUrl: 'Website van de toezichthouder (optioneel)',
      authorityHint: 'Zoek de markttoezichthouder voor toegankelijkheid in uw land op.',
      date: 'Datum van deze verklaring',
    },
    out: {
      title: 'Uw verklaring',
      preview: 'Voorbeeld',
      copyHtml: 'HTML kopiëren',
      copyText: 'Tekst kopiëren',
      dlHtml: 'Pagina downloaden (.html)',
      dlText: 'Tekst downloaden (.txt)',
      copied: 'Gekopieerd.',
      failed: 'Kopiëren mislukt. Selecteer de tekst in het vak en kopieer hem met de hand.',
      htmlCode: 'HTML-code',
      textCode: 'Platte tekst',
      placeEx: 'Zet hem waar bezoekers hem vinden: link ernaar in de footer van elke pagina (en vanuit uw algemene voorwaarden).',
      checklist: 'Voor u publiceert',
      checks: [
        'Lees elke zin. Haal weg wat niet klopt voor uw site.',
        'Publiceer hem op een pagina die zelf toegankelijk is.',
        'Link ernaar in de footer van elke pagina en bied hem op verzoek telefonisch of in een andere vorm aan.',
        'Bekijk hem opnieuw bij elke wijziging van uw site, en minstens een keer per jaar.',
      ],
    },
    privacy: 'Geen account, geen cookies, geen advertenties, alleen een anonieme bezoekersteller. Alles wat u typt blijft op deze pagina.',
    footer: {
      by: 'Gratis en open source.',
      notAdvice: 'Geen juridisch advies. Gecontroleerd aan de bronnen op de pagina Bronnen op 13 december 2026; wetten veranderen.',
      repo: 'Broncode',
    },
  },
  de: {
    name: 'Erklärung zur Barrierefreiheit erstellen',
    short: 'Barrierefreiheitserklärung',
    metaDesc:
      'Kostenloser Generator für die Barrierefreiheitserklärung, die Online-Shops und kleine Unternehmen nach dem Barrierefreiheitsstärkungsgesetz brauchen. Läuft im Browser. Ausgabe auf Deutsch, Niederländisch und Englisch.',
    skip: 'Zum Inhalt springen',
    nav: { home: 'Generator', applies: 'Brauche ich eine?', include: 'Was gehört hinein', sources: 'Quellen', a11y: 'Barrierefreiheit' },
    langLabel: 'Sprache',
    h1: 'Ihre Barrierefreiheitserklärung, in 5 Minuten fertig zur Veröffentlichung.',
    lead: 'Beantworten Sie ein paar Fragen. Die fertige Erklärung erscheint daneben, auf Deutsch, Niederländisch oder Englisch. Nichts verlässt Ihren Browser.',
    notAdvice: 'Entwurf, keine Rechtsberatung. Sie müssen selbst sicherstellen, dass er für Ihre Seite stimmt.',
    checkApplies: 'Brauche ich überhaupt eine?',
    stamp: 'Entwurf: vor Veröffentlichung prüfen',
    x: {
      hq: {
        h: 'Brauche ich das überhaupt? Drei Fragen.',
        q1: 'Kaufen, buchen oder registrieren sich Verbraucher über Ihre Website oder App?',
        q1y: 'Ja',
        q1n: 'Nein, nur Unternehmen oder nur Informationen',
        q2: 'Haben Sie weniger als 10 Beschäftigte?',
        q3: 'Beträgt Ihr Jahresumsatz oder Ihre Jahresbilanzsumme höchstens 2 Mio. €?',
        y: 'Ja',
        n: 'Nein',
        src: 'Grundlage: BFSG § 3 Abs. 3 und § 2 Nr. 17, Hinweise der niederländischen ACM. Keine Rechtsberatung.',
        more: 'Details und Quellen',
      },
      needs: 'Noch auszufüllen:',
      labels: { org: 'Firmenname', url: 'Website-Adresse (beginnt mit https://)', email: 'E-Mail-Adresse', issues: 'mindestens ein bekanntes Problem (Sie haben „teilweise“ oder „noch nicht“ gewählt)' },
      ready: 'Bereit zum Kopieren.',
      view: 'Erklärung ansehen',
      form: 'Zurück zum Formular',
      nextTitle: 'Nächster Schritt: veröffentlichen',
      nextText: 'Legen Sie sie auf eine eigene Seite, zum Beispiel /barrierefreiheit, und verlinken Sie sie im Footer jeder Seite:',
      snippet: '<a href="/barrierefreiheit">Erklärung zur Barrierefreiheit</a>',
      review: 'Jährliche Erinnerung zur Überprüfung (.ics)',
      icsTitle: 'Erklärung zur Barrierefreiheit überprüfen',
      adv: 'Weitere Optionen: Inhalte außerhalb des Gesetzes, unverhältnismäßige Belastung',
      measuresHint: 'Kreuzen Sie nur an, was Sie tatsächlich geprüft haben. In der Erklärung steht „wir haben diese Maßnahmen umgesetzt“.',
      countryHint: 'Prüfen Sie, ob diese Behörde für Ihre Dienstleistung zuständig ist. Suchen Sie im Zweifel die zuständige Behörde heraus.',
    },
    steps: {
      org: 'Wer sind Sie?',
      service: 'Was macht Ihre Seite?',
      status: 'Wie barrierefrei ist sie heute?',
      measures: 'Was haben Sie getan?',
      issues: 'Was funktioniert noch nicht?',
      exempt: 'Inhalte, die das Gesetz ausnimmt',
      contact: 'Wie erreicht man Sie?',
      country: 'Wer beaufsichtigt Sie?',
    },
    f: {
      outLang: 'Sprache der Erklärung',
      org: 'Firmenname',
      url: 'Website-Adresse',
      urlHint: 'Beginnt mit https://',
      service: 'Art der Dienstleistung',
      services: { webshop: 'Online-Shop (online bestellen und bezahlen)', booking: 'Buchung oder Reservierung', other: 'Andere Online-Dienstleistung für Verbraucher' },
      serviceDesc: 'Beschreiben Sie die Dienstleistung in ein, zwei Sätzen (optional)',
      serviceDescHint: 'Zum Beispiel: „Wir verkaufen Laufschuhe und bieten Termine zur Anprobe an.“',
      status: 'Wo steht Ihre Seite?',
      statuses: {
        full: 'Sie erfüllt den Standard (nach meinem Kenntnisstand)',
        partial: 'Sie erfüllt den Standard teilweise',
        none: 'Sie erfüllt den Standard noch nicht',
        unassessed: 'Ich habe noch nicht geprüft',
      },
      statusHint: 'Wählen Sie die ehrliche Antwort. „Teilweise“ mit einer Liste bekannter Probleme ist besser als ein ungeprüftes „vollständig“.',
      standard: 'Standard',
      standards: { wcag21: 'EN 301 549 / WCAG 2.1 AA (was die Behörden heute nennen)', wcag22: 'EN 301 549 und WCAG 2.2 AA (Empfehlung für Neues)' },
      method: 'Wie haben Sie geprüft?',
      methods: { self: 'Ich habe selbst geprüft', tools: 'Testwerkzeuge plus manuelle Prüfung', audit: 'Eine unabhängige Stelle hat geprüft' },
      assessedDate: 'Datum der Prüfung (optional)',
      measures: 'Kreuzen Sie an, was für Ihre Seite stimmt',
      features: {
        keyboard: 'Alles funktioniert allein mit der Tastatur',
        screenreader: 'Screenreader können die Seiten lesen',
        contrast: 'Texte und Schaltflächen haben genug Kontrast',
        zoom: 'Text lässt sich auf 200 % vergrößern',
        alt: 'Informative Bilder haben Textalternativen',
        captions: 'Videos haben Untertitel oder ein Transkript',
        forms: 'Formularfelder haben Beschriftungen und hilfreiche Fehlermeldungen',
        checkout: 'Anmelden, Bestellen und Bezahlen funktionieren ohne Maus',
        structure: 'Seiten haben Überschriften und eine klare Struktur',
        mobile: 'Funktioniert auf Smartphone und Tablet',
      },
      issues: 'Bekannte Probleme',
      issuesHint: 'Eine Zeile pro Problem. Sagen Sie, was nicht funktioniert und was Kunden stattdessen tun können.',
      issueWhat: 'Was funktioniert nicht?',
      issueAlt: 'Was können Menschen stattdessen tun?',
      addIssue: 'Problem hinzufügen',
      removeIssue: 'Dieses Problem entfernen',
      exempt: 'Kreuzen Sie an, was zutrifft',
      exemptions: {
        oldDocs: 'PDF- und Word-Dateien, veröffentlicht vor dem 28. Juni 2025',
        oldMedia: 'Audio und Video, veröffentlicht vor dem 28. Juni 2025',
        thirdParty: 'Inhalte Dritter, die Sie nicht kontrollieren',
        archive: 'Archivinhalte, seit dem 28. Juni 2025 nicht aktualisiert',
        maps: 'Online-Karten (mit barrierefreien Navigationsinformationen)',
      },
      burden: 'Berufen Sie sich bei etwas auf „unverhältnismäßige Belastung“? Wofür (optional)',
      burdenHint: 'Sie müssen die Beurteilung dokumentiert und die Behörde informiert haben. Leer lassen, wenn nicht zutreffend.',
      email: 'E-Mail für Fragen zur Barrierefreiheit',
      phone: 'Telefon (optional)',
      address: 'Anschrift (optional)',
      responseDays: 'Wir antworten innerhalb von (Werktagen)',
      oral: 'Diese Erklärung auf Wunsch auch mündlich anbieten (Telefon oder Vorlesen)',
      country: 'Land Ihres Unternehmens',
      countries: { NL: 'Niederlande (ACM)', DE: 'Deutschland (MLBF)', other: 'Anderes EU-Land' },
      authorityName: 'Name der Marktüberwachungsbehörde',
      authorityUrl: 'Website der Behörde (optional)',
      authorityHint: 'Suchen Sie die Marktüberwachungsbehörde für Barrierefreiheit in Ihrem Land.',
      date: 'Datum dieser Erklärung',
    },
    out: {
      title: 'Ihre Erklärung',
      preview: 'Vorschau',
      copyHtml: 'HTML kopieren',
      copyText: 'Text kopieren',
      dlHtml: 'Seite herunterladen (.html)',
      dlText: 'Text herunterladen (.txt)',
      copied: 'Kopiert.',
      failed: 'Kopieren fehlgeschlagen. Markieren Sie den Text im Feld und kopieren Sie ihn von Hand.',
      htmlCode: 'HTML-Code',
      textCode: 'Reiner Text',
      placeEx: 'Veröffentlichen Sie sie dort, wo Besucher sie finden: verlinken Sie sie im Footer jeder Seite (und aus Ihren AGB).',
      checklist: 'Vor der Veröffentlichung',
      checks: [
        'Lesen Sie jeden Satz. Streichen Sie, was für Ihre Seite nicht stimmt.',
        'Veröffentlichen Sie sie auf einer Seite, die selbst barrierefrei ist.',
        'Verlinken Sie sie im Footer jeder Seite und bieten Sie sie auf Wunsch telefonisch oder in anderer Form an.',
        'Prüfen Sie sie bei jeder Änderung Ihrer Seite erneut, mindestens einmal im Jahr.',
      ],
    },
    privacy: 'Kein Konto, keine Cookies, keine Werbung, nur ein anonymer Besuchszähler. Alles, was Sie eingeben, bleibt auf dieser Seite.',
    footer: {
      by: 'Kostenlos und Open Source.',
      notAdvice: 'Keine Rechtsberatung. Am 13. Dezember 2026 anhand der Quellen auf der Seite Quellen geprüft; Gesetze ändern sich.',
      repo: 'Quellcode',
    },
  },
};

// Guide pages: HTML bodies. {src} helper builds links to verified sources.
export const PAGES = {
  en: {
    applies: {
      title: 'Does the European Accessibility Act apply to me?',
      desc: 'Plain-language check: web shops, booking sites and other consumer services, the micro-enterprise exemption, and what to do next.',
      h1: 'Does the European Accessibility Act apply to me?',
      body: () => `
<p class="answer"><strong>Short answer:</strong> if you sell or book to <em>consumers</em> online and you have 10 or more people <em>or</em> more than € 2 million in turnover and balance sheet, yes. If you are a micro-enterprise, the service obligations do not apply to you. Check below.</p>
<div id="quiz" class="quiz" hidden>
  <h2>Quick check</h2>
  <fieldset><legend>1. Do consumers (private customers) buy, book or sign up through your website or app?</legend>
    <label><input type="radio" name="q1" value="yes"> Yes</label>
    <label><input type="radio" name="q1" value="no"> No, only businesses (B2B) or only information</label></fieldset>
  <fieldset><legend>2. Do you have fewer than 10 people and a yearly turnover or balance sheet total of at most € 2 million?</legend>
    <label><input type="radio" name="q2" value="micro"> Yes, I am a micro-enterprise</label>
    <label><input type="radio" name="q2" value="bigger"> No, I am bigger</label></fieldset>
  <div id="quiz-result" role="status" aria-live="polite" class="verdict"></div>
</div>
<h2>Who has to comply</h2>
<ul>
<li>Online <strong>services for consumers</strong> are covered: e-commerce (websites and apps where a consumer concludes a contract), consumer banking, e-books, electronic communications, audiovisual media access and the web and app parts of passenger transport. In Germany this is stated in ${src('bfsg1', 'BFSG § 1 (3)')}; the e-commerce definition is in ${src('bfsg2', '§ 2 Nr. 26')}.</li>
<li>Selling only to businesses (B2B) is outside the law: it applies to services provided <em>to consumers</em> (${src('bfsg1', 'BFSG § 1 (3)')}).</li>
<li>The Dutch regulator ACM confirms: any website or app where a consumer can buy, rent, order, take out or reserve something, even on just part of the site (${src('acm', 'ACM')}).</li>
<li>There is <strong>no transition period for services</strong>: the duties apply since 28 June 2025 (${src('acm', 'ACM')}; ${src('bfsg1', 'BFSG § 1')}).</li>
</ul>
<h2>The micro-enterprise exemption (services)</h2>
<p>Micro-enterprises that provide services are exempt: ${src('bfsg3', 'BFSG § 3 (3)')} says the accessibility duty “does not apply to micro-enterprises that offer or provide services”. ${src('acm', 'ACM')} says the same for NL.</p>
<p>A micro-enterprise is a business with <strong>fewer than 10 people</strong> and either a <strong>yearly turnover of at most € 2 million</strong> or a <strong>balance sheet total of at most € 2 million</strong> (${src('bfsg2', 'BFSG § 2 Nr. 17')}). ACM states the test only with headcount and turnover. If the two readings give different answers for you, follow the stricter one and ask the authority.</p>
<p>Important limits:</p>
<ul>
<li>The exemption is for <em>services</em>. It does not cover products (for example hardware or e-readers) you place on the market.</li>
<li>How to count staff and which figures count (part-time, seasonal, group companies) is explained in the European Commission’s user guide, which ${src('acm', 'ACM')} points to.</li>
<li>Even when exempt, an accessible site is good for customers, and larger customers or platforms may still ask for it.</li>
</ul>
<h2>If you are covered</h2>
<ol>
<li>Make your site meet the standard (EN 301 549, which includes WCAG 2.1 level AA; ACM advises already working to WCAG 2.2). An audit or certificate is <em>not</em> required (${src('acm', 'ACM')}).</li>
<li>Publish the information about how your service meets the requirements, in a clearly visible place or in your terms and conditions (${src('bfsgA3', 'BFSG Anlage 3 Nr. 1')}; ${src('bfsg14', '§ 14')}). That is what this tool writes. <a href="../">Make the statement</a>.</li>
<li>Fix what is not accessible and keep it accessible when you change your site (${src('bfsg14', 'BFSG § 14 (3), (4)')}).</li>
</ol>
<p><a class="button" href="../">Make my statement</a></p>
<p class="note">Not legal advice. Sources and the date we checked them are on the <a href="../sources/">Sources</a> page.</p>`,
    },
    include: {
      title: 'What to include in an accessibility statement',
      desc: 'The elements the law asks for, in plain language, with sources: service description, how you meet the requirements, contact and the supervisory authority.',
      h1: 'What to include in an accessibility statement',
      body: () => `
<p class="answer"><strong>Short answer:</strong> five things: what your service is, how it meets the accessibility requirements, what does not work yet, how to contact you, and which authority supervises you.</p>
<h2>What the law asks for</h2>
<p>In Germany, ${src('bfsgA3', 'BFSG Anlage 3 Nr. 1')} requires the service provider to state, in the terms and conditions or in another clearly visible way, how the service meets the accessibility requirements. The information must include, where applicable:</p>
<ol>
<li>a general description of the service in an accessible format;</li>
<li>descriptions and explanations needed to understand how the service works;</li>
<li>a description of how the service meets the relevant accessibility requirements;</li>
<li>the competent market surveillance authority.</li>
</ol>
<p>This information must be made available to the public in accessible form and kept as long as you offer the service (${src('bfsg14', 'BFSG § 14 (1), (2)')}). ${src('acm', 'ACM')} describes the Dutch version: a statement that is easy to find and accessible, explains how the service works and how you meet the rules, and is also available orally (for example as an audio recording). Your helpdesk must be able to give this information in an accessible way.</p>
<p>The German law calls this “information” rather than “Barrierefreiheitserklärung”, and the Dutch regulator calls it a “toegankelijkheidsverklaring”. The German term and the public-sector form (${src('digi', 'DigiToegankelijk')}) are used in practice; for businesses the duty comes from the sources above.</p>
<h2>How the generator maps to this</h2>
<table>
<thead><tr><th scope="col">Required element</th><th scope="col">Section in your statement</th></tr></thead>
<tbody>
<tr><td>General description of the service</td><td>About our service</td></tr>
<tr><td>How the requirements are met</td><td>Conformity status; How our service meets the requirements; How we assessed this</td></tr>
<tr><td>Parts that fall short, alternatives</td><td>Parts that are not (fully) accessible</td></tr>
<tr><td>Content the law leaves out</td><td>Content outside the scope</td></tr>
<tr><td>Contact and oral availability</td><td>Questions, problems and alternative formats</td></tr>
<tr><td>Competent authority</td><td>Complaints and supervision</td></tr>
</tbody></table>
<h2>Good habits</h2>
<ul>
<li><strong>Be accurate.</strong> Do not claim full conformity unless you have checked. Partly, with a list, is fine.</li>
<li><strong>Date it</strong> and review it whenever the site changes.</li>
<li>List the <strong>exceptions</strong> you use (old documents and media before 28 June 2025, third-party content, archives, maps) as ${src('bfsg1', 'BFSG § 1 (4)')} and ${src('acm', 'ACM')} describe them.</li>
<li>If you rely on “fundamental alteration” or “disproportionate burden”, document your assessment and tell the authority (${src('acm', 'ACM')}).</li>
</ul>
<p><a class="button" href="../">Make my statement</a></p>
<p class="note">Not legal advice. See <a href="../sources/">Sources</a>.</p>`,
    },
    sources: {
      title: 'Sources and what we checked',
      desc: 'Every legal claim on this site, the official source it comes from and the date we checked it.',
      h1: 'Sources and what we checked',
      body: (checked) => `
<p class="answer"><strong>Not legal advice.</strong> This site is a drafting aid. Laws and guidance change; check the current text and ask the authority or a lawyer when it matters.</p>
<p>Checked on <time datetime="${checked}">13 December 2026</time> by reading the pages below.</p>
<table>
<thead><tr><th scope="col">Claim on this site</th><th scope="col">Source</th></tr></thead>
<tbody>
<tr><td>Duties apply since 28 June 2025; services for consumers; e-commerce is covered</td><td>${src('bfsg1')}; ${src('bfsg2', 'BFSG § 2 Nr. 26')}</td></tr>
<tr><td>Micro-enterprises providing services are exempt</td><td>${src('bfsg3')}; ${src('acm')}</td></tr>
<tr><td>Definition of micro-enterprise (fewer than 10 people; turnover or balance sheet at most € 2 million)</td><td>${src('bfsg2')}</td></tr>
<tr><td>What the information must contain; where to publish it</td><td>${src('bfsgA3')}; ${src('bfsg14')}</td></tr>
<tr><td>No transition period for services; no audit or certificate needed; statement must also be available orally; WCAG 2.1 AA now, 2.2 recommended</td><td>${src('acm')}</td></tr>
<tr><td>Exceptions for old documents and media, third-party content, archives, maps</td><td>${src('bfsg1', 'BFSG § 1 (4)')}; ${src('acm')}</td></tr>
<tr><td>Supervisory authority in NL (ACM) and DE (MLBF)</td><td>${src('acm')}; ${src('bfb')}; ${src('mlbf')}</td></tr>
<tr><td>Public-sector statement regime in NL is separate</td><td>${src('digi')}</td></tr>
<tr><td>Directive (EU) 2019/882 is the EU basis</td><td>${src('eaa')} (linked; EUR-Lex blocked automated access when we checked, so we relied on the national texts above, which implement it)</td></tr>
</tbody></table>
<h2>What we did not verify</h2>
<ul>
<li>The Dutch statute text itself. We relied on ACM’s guidance for the Dutch rules.</li>
<li>Rules of other EU countries. Pick “other EU country” and enter your own authority.</li>
<li>Whether a specific site meets WCAG. The statement is only as true as your answers.</li>
</ul>
<p>Spotted a mistake? <a href="https://github.com/GerardD95/eu-accessibility-statement/issues">Open an issue</a>.</p>`,
    },
    a11yTitle: 'Accessibility statement of this website',
    a11yDesc: 'The accessibility statement of the accessibility statement generator, generated with the generator itself.',
    a11yNote:
      'This site is a free tool and not a consumer shop, so the law may not require this statement. We publish it anyway, produced with this tool. The site was tested with automated checks (axe-core) and manual keyboard checks. It has not been audited by an independent party.',
    home: 'Home',
    langName: 'English',
  },
  nl: {
    applies: {
      title: 'Geldt de European Accessibility Act voor mij?',
      desc: 'Heldere check: webshops, boekingssites en andere consumentendiensten, de uitzondering voor micro-ondernemingen en wat u daarna doet.',
      h1: 'Geldt de European Accessibility Act voor mij?',
      body: () => `
<p class="answer"><strong>Kort antwoord:</strong> verkoopt of boekt u online aan <em>consumenten</em> en heeft u 10 of meer mensen in dienst <em>of</em> meer dan € 2 miljoen omzet en balanstotaal? Dan ja. Bent u een micro-onderneming, dan gelden de verplichtingen voor diensten niet voor u. Controleer het hieronder.</p>
<div id="quiz" class="quiz" hidden>
  <h2>Snelle check</h2>
  <fieldset><legend>1. Kopen, boeken of sluiten consumenten (particulieren) iets af via uw website of app?</legend>
    <label><input type="radio" name="q1" value="yes"> Ja</label>
    <label><input type="radio" name="q1" value="no"> Nee, alleen bedrijven (B2B) of alleen informatie</label></fieldset>
  <fieldset><legend>2. Heeft u minder dan 10 mensen in dienst en een jaaromzet of balanstotaal van hooguit € 2 miljoen?</legend>
    <label><input type="radio" name="q2" value="micro"> Ja, ik ben een micro-onderneming</label>
    <label><input type="radio" name="q2" value="bigger"> Nee, ik ben groter</label></fieldset>
  <div id="quiz-result" role="status" aria-live="polite" class="verdict"></div>
</div>
<h2>Voor wie geldt het</h2>
<ul>
<li>Online <strong>diensten voor consumenten</strong> vallen eronder: e-handel (websites en apps waarmee een consument een overeenkomst sluit), bankdiensten voor consumenten, e-books, elektronische communicatie, audiovisuele media en de web- en appdelen van personenvervoer. In Duitsland staat dit in ${src('bfsg1', 'BFSG § 1 lid 3')}; de definitie van e-handel staat in ${src('bfsg2', '§ 2 Nr. 26')}.</li>
<li>Alleen aan bedrijven verkopen (B2B) valt erbuiten: de wet geldt voor diensten <em>aan consumenten</em> (${src('bfsg1', 'BFSG § 1 lid 3')}).</li>
<li>De ACM bevestigt: elke website of app waar een consument iets kan aanschaffen, huren, bestellen, afsluiten of reserveren, ook als dat maar op een deel van de site kan (${src('acm', 'ACM')}).</li>
<li>Voor diensten is er <strong>geen overgangstermijn</strong>: de plichten gelden sinds 28 juni 2025 (${src('acm', 'ACM')}; ${src('bfsg1', 'BFSG § 1')}).</li>
</ul>
<h2>De uitzondering voor micro-ondernemingen (diensten)</h2>
<p>Micro-ondernemingen die diensten verlenen zijn uitgezonderd. In Duitsland: ${src('bfsg3', 'BFSG § 3 lid 3')}. Voor Nederland zegt de ${src('acm', 'ACM')} hetzelfde.</p>
<p>Een micro-onderneming heeft <strong>minder dan 10 mensen in dienst</strong> en een <strong>jaaromzet van hooguit € 2 miljoen</strong> óf een <strong>balanstotaal van hooguit € 2 miljoen</strong> (${src('bfsg2', 'BFSG § 2 Nr. 17')}). De ACM noemt de toets alleen met personeel en omzet. Geeft de ene lezing u een ander antwoord dan de andere, volg dan de strengste en vraag het de toezichthouder.</p>
<p>Belangrijke grenzen:</p>
<ul>
<li>De uitzondering geldt voor <em>diensten</em>, niet voor producten (zoals hardware of e-readers) die u op de markt brengt.</li>
<li>Hoe u personeel telt en welke cijfers meetellen (deeltijd, seizoenswerk, concernbedrijven) staat in de gebruikersgids van de Europese Commissie, waar de ${src('acm', 'ACM')} naar verwijst.</li>
<li>Ook als u uitgezonderd bent, is een toegankelijke site goed voor klanten, en grotere klanten of platforms kunnen het nog steeds vragen.</li>
</ul>
<h2>Als het wel voor u geldt</h2>
<ol>
<li>Zorg dat uw site voldoet aan de norm (EN 301 549, waaronder WCAG 2.1 niveau AA; de ACM adviseert nu al met WCAG 2.2 te werken). Een audit of certificaat is <em>niet</em> verplicht (${src('acm', 'ACM')}).</li>
<li>Publiceer de informatie over hoe uw dienst aan de eisen voldoet, op een duidelijk zichtbare plek of in uw algemene voorwaarden (${src('bfsgA3', 'BFSG Anlage 3 Nr. 1')}; ${src('bfsg14', '§ 14')}). Dat schrijft deze tool. <a href="../">Maak de verklaring</a>.</li>
<li>Los op wat niet toegankelijk is en houd het toegankelijk bij elke wijziging (${src('bfsg14', 'BFSG § 14 lid 3, 4')}).</li>
</ol>
<p><a class="button" href="../">Maak mijn verklaring</a></p>
<p class="note">Geen juridisch advies. Bronnen en de datum van controle staan op de pagina <a href="../sources/">Bronnen</a>.</p>`,
    },
    include: {
      title: 'Wat moet er in een toegankelijkheidsverklaring?',
      desc: 'De onderdelen die de wet vraagt, in gewone taal en met bronnen: beschrijving van de dienst, hoe u aan de eisen voldoet, contact en de toezichthouder.',
      h1: 'Wat moet er in een toegankelijkheidsverklaring?',
      body: () => `
<p class="answer"><strong>Kort antwoord:</strong> vijf dingen: wat uw dienst is, hoe die aan de toegankelijkheidseisen voldoet, wat nog niet werkt, hoe mensen u bereiken en welke toezichthouder er is.</p>
<h2>Wat de wet vraagt</h2>
<p>In Duitsland vraagt ${src('bfsgA3', 'BFSG Anlage 3 Nr. 1')} dat de dienstverlener in de algemene voorwaarden of op een andere duidelijk zichtbare manier aangeeft hoe de dienst aan de toegankelijkheidseisen voldoet. De informatie bevat, voor zover van toepassing:</p>
<ol>
<li>een algemene beschrijving van de dienst in een toegankelijk formaat;</li>
<li>beschrijvingen en uitleg die nodig zijn om te begrijpen hoe de dienst werkt;</li>
<li>een beschrijving van hoe de dienst aan de relevante toegankelijkheidseisen voldoet;</li>
<li>de bevoegde markttoezichthouder.</li>
</ol>
<p>Deze informatie moet toegankelijk voor het publiek beschikbaar zijn en bewaard worden zolang u de dienst aanbiedt (${src('bfsg14', 'BFSG § 14 lid 1, 2')}). De ${src('acm', 'ACM')} beschrijft de Nederlandse invulling: een verklaring die makkelijk te vinden en toegankelijk is, uitlegt hoe de dienst werkt en hoe u aan de regels voldoet, en ook mondeling beschikbaar is (bijvoorbeeld als geluidsfragment). Uw helpdesk moet deze informatie op een toegankelijke manier kunnen geven.</p>
<p>De Duitse wet noemt dit “informatie” en de ACM noemt het een “toegankelijkheidsverklaring”. Het model voor overheden (${src('digi', 'DigiToegankelijk')}) is een apart stelsel; voor bedrijven komt de plicht uit de bronnen hierboven.</p>
<h2>Hoe de generator hierop aansluit</h2>
<table>
<thead><tr><th scope="col">Vereist onderdeel</th><th scope="col">Sectie in uw verklaring</th></tr></thead>
<tbody>
<tr><td>Algemene beschrijving van de dienst</td><td>Over onze dienst</td></tr>
<tr><td>Hoe aan de eisen wordt voldaan</td><td>Mate van toegankelijkheid; Hoe onze dienst aan de eisen voldoet; Hoe wij dit hebben beoordeeld</td></tr>
<tr><td>Onderdelen die tekortschieten, alternatieven</td><td>Onderdelen die (nog) niet toegankelijk zijn</td></tr>
<tr><td>Inhoud die de wet uitzondert</td><td>Inhoud buiten het bereik van de wet</td></tr>
<tr><td>Contact en mondelinge beschikbaarheid</td><td>Vragen, problemen en andere vormen</td></tr>
<tr><td>Bevoegde toezichthouder</td><td>Klachten en toezicht</td></tr>
</tbody></table>
<h2>Goede gewoontes</h2>
<ul>
<li><strong>Wees nauwkeurig.</strong> Beweer geen volledige toegankelijkheid zonder te hebben gecontroleerd. Gedeeltelijk, met een lijst, is prima.</li>
<li><strong>Dateer hem</strong> en bekijk hem opnieuw bij elke wijziging van de site.</li>
<li>Noem de <strong>uitzonderingen</strong> die u gebruikt (oude documenten en media van vóór 28 juni 2025, inhoud van derden, archieven, kaarten) zoals ${src('bfsg1', 'BFSG § 1 lid 4')} en de ${src('acm', 'ACM')} ze beschrijven.</li>
<li>Doet u een beroep op “fundamentele wijziging” of “onevenredige last”? Leg uw beoordeling vast en meld het de toezichthouder (${src('acm', 'ACM')}).</li>
</ul>
<p><a class="button" href="../">Maak mijn verklaring</a></p>
<p class="note">Geen juridisch advies. Zie <a href="../sources/">Bronnen</a>.</p>`,
    },
    sources: {
      title: 'Bronnen en wat wij hebben gecontroleerd',
      desc: 'Elke juridische bewering op deze site, de officiële bron en de datum van controle.',
      h1: 'Bronnen en wat wij hebben gecontroleerd',
      body: (checked) => `
<p class="answer"><strong>Geen juridisch advies.</strong> Deze site is een hulpmiddel bij het opstellen. Wetten en richtlijnen veranderen; controleer de actuele tekst en vraag de toezichthouder of een jurist als het ertoe doet.</p>
<p>Gecontroleerd op <time datetime="${checked}">13 december 2026</time> door de onderstaande pagina’s te lezen.</p>
<table>
<thead><tr><th scope="col">Bewering op deze site</th><th scope="col">Bron</th></tr></thead>
<tbody>
<tr><td>Plichten gelden sinds 28 juni 2025; diensten voor consumenten; e-handel valt eronder</td><td>${src('bfsg1')}; ${src('bfsg2', 'BFSG § 2 Nr. 26')}</td></tr>
<tr><td>Micro-ondernemingen die diensten verlenen zijn uitgezonderd</td><td>${src('bfsg3')}; ${src('acm')}</td></tr>
<tr><td>Definitie micro-onderneming (minder dan 10 mensen; omzet of balanstotaal hooguit € 2 miljoen)</td><td>${src('bfsg2')}</td></tr>
<tr><td>Wat de informatie moet bevatten; waar te publiceren</td><td>${src('bfsgA3')}; ${src('bfsg14')}</td></tr>
<tr><td>Geen overgangstermijn voor diensten; geen audit of certificaat nodig; verklaring ook mondeling beschikbaar; nu WCAG 2.1 AA, 2.2 aanbevolen</td><td>${src('acm')}</td></tr>
<tr><td>Uitzonderingen voor oude documenten en media, inhoud van derden, archieven, kaarten</td><td>${src('bfsg1', 'BFSG § 1 lid 4')}; ${src('acm')}</td></tr>
<tr><td>Toezichthouder in NL (ACM) en DE (MLBF)</td><td>${src('acm')}; ${src('bfb')}; ${src('mlbf')}</td></tr>
<tr><td>Het stelsel voor overheden in NL is apart</td><td>${src('digi')}</td></tr>
<tr><td>Richtlijn (EU) 2019/882 is de EU-basis</td><td>${src('eaa')} (gelinkt; EUR-Lex blokkeerde geautomatiseerde toegang bij onze controle, dus wij steunden op de nationale teksten hierboven die de richtlijn uitvoeren)</td></tr>
</tbody></table>
<h2>Wat wij niet hebben gecontroleerd</h2>
<ul>
<li>De Nederlandse wettekst zelf. Voor de Nederlandse regels steunden wij op de uitleg van de ACM.</li>
<li>Regels van andere EU-landen. Kies “ander EU-land” en vul uw eigen toezichthouder in.</li>
<li>Of een bepaalde site aan WCAG voldoet. De verklaring is zo waar als uw antwoorden.</li>
</ul>
<p>Een fout gezien? <a href="https://github.com/GerardD95/eu-accessibility-statement/issues">Open een issue</a>.</p>`,
    },
    a11yTitle: 'Toegankelijkheidsverklaring van deze website',
    a11yDesc: 'De toegankelijkheidsverklaring van de generator voor toegankelijkheidsverklaringen, gemaakt met de generator zelf.',
    a11yNote:
      'Deze site is een gratis hulpmiddel en geen consumentenwebshop, dus de wet vraagt deze verklaring mogelijk niet. Wij publiceren hem toch, gemaakt met deze tool. De site is getest met geautomatiseerde controles (axe-core) en handmatige toetsenbordcontroles. Er is geen onafhankelijke audit uitgevoerd.',
    home: 'Home',
    langName: 'Nederlands',
  },
  de: {
    applies: {
      title: 'Gilt das Barrierefreiheitsstärkungsgesetz für mich?',
      desc: 'Verständlicher Check: Online-Shops, Buchungsseiten und andere Verbraucherdienste, die Ausnahme für Kleinstunternehmen und die nächsten Schritte.',
      h1: 'Gilt das Barrierefreiheitsstärkungsgesetz (BFSG) für mich?',
      body: () => `
<p class="answer"><strong>Kurz:</strong> Verkaufen oder buchen Sie online an <em>Verbraucher</em> und haben Sie 10 oder mehr Beschäftigte <em>oder</em> mehr als 2 Mio. € Umsatz und Bilanzsumme? Dann ja. Als Kleinstunternehmen gilt die Pflicht für Dienstleistungen nicht für Sie. Prüfen Sie es unten.</p>
<div id="quiz" class="quiz" hidden>
  <h2>Schnellcheck</h2>
  <fieldset><legend>1. Kaufen, buchen oder schließen Verbraucher (Privatkunden) etwas über Ihre Website oder App ab?</legend>
    <label><input type="radio" name="q1" value="yes"> Ja</label>
    <label><input type="radio" name="q1" value="no"> Nein, nur Unternehmen (B2B) oder nur Information</label></fieldset>
  <fieldset><legend>2. Haben Sie weniger als 10 Beschäftigte und höchstens 2 Mio. € Jahresumsatz oder Jahresbilanzsumme?</legend>
    <label><input type="radio" name="q2" value="micro"> Ja, ich bin ein Kleinstunternehmen</label>
    <label><input type="radio" name="q2" value="bigger"> Nein, ich bin größer</label></fieldset>
  <div id="quiz-result" role="status" aria-live="polite" class="verdict"></div>
</div>
<h2>Wer muss sich daran halten</h2>
<ul>
<li>Online-<strong>Dienstleistungen für Verbraucher</strong> sind erfasst: elektronischer Geschäftsverkehr (Websites und Apps, über die ein Verbraucher einen Vertrag schließt), Bankdienstleistungen für Verbraucher, E-Books, Telekommunikation, Zugang zu audiovisuellen Medien und die Web- und App-Teile der Personenbeförderung (${src('bfsg1', 'BFSG § 1 Abs. 3')}; Definition in ${src('bfsg2', '§ 2 Nr. 26')}).</li>
<li>Reiner Verkauf an Unternehmen (B2B) liegt außerhalb: das Gesetz gilt für Dienstleistungen, die <em>für Verbraucher</em> erbracht werden (${src('bfsg1', 'BFSG § 1 Abs. 3')}).</li>
<li>Die niederländische Aufsicht ACM bestätigt das für die NL: jede Website oder App, auf der ein Verbraucher etwas kaufen, mieten, bestellen, abschließen oder reservieren kann, auch nur auf einem Teil der Seite (${src('acm', 'ACM')}).</li>
<li>Für Dienstleistungen gibt es <strong>keine Übergangsfrist</strong>: Die Pflichten gelten seit dem 28. Juni 2025 (${src('acm', 'ACM')}; ${src('bfsg1', 'BFSG § 1')}).</li>
</ul>
<h2>Die Ausnahme für Kleinstunternehmen (Dienstleistungen)</h2>
<p>${src('bfsg3', 'BFSG § 3 Abs. 3')}: Die Barrierefreiheitspflicht „gilt nicht für Kleinstunternehmen, die Dienstleistungen anbieten oder erbringen“.</p>
<p>Ein Kleinstunternehmen beschäftigt <strong>weniger als zehn Personen</strong> und erzielt entweder einen <strong>Jahresumsatz von höchstens 2 Mio. €</strong> oder hat eine <strong>Jahresbilanzsumme von höchstens 2 Mio. €</strong> (${src('bfsg2', 'BFSG § 2 Nr. 17')}). Die niederländische ACM nennt den Test nur mit Beschäftigten und Umsatz. Kommen beide Lesarten bei Ihnen zu unterschiedlichen Ergebnissen, folgen Sie der strengeren und fragen Sie die Behörde.</p>
<p>Wichtige Grenzen:</p>
<ul>
<li>Die Ausnahme gilt für <em>Dienstleistungen</em>, nicht für Produkte (z. B. Hardware oder E-Book-Lesegeräte), die Sie in Verkehr bringen.</li>
<li>Wie Beschäftigte gezählt werden und welche Zahlen zählen (Teilzeit, Saisonarbeit, Konzernunternehmen), erklärt der Leitfaden der Europäischen Kommission, auf den die ${src('acm', 'ACM')} verweist. Das BMAS erstellt zudem Leitlinien für Kleinstunternehmen (${src('bfsg3', 'BFSG § 3 Abs. 3')}).</li>
<li>Auch als Ausgenommener nutzen Sie mit einer barrierefreien Seite Ihren Kunden, und größere Kunden oder Plattformen können es dennoch verlangen.</li>
</ul>
<h2>Wenn Sie betroffen sind</h2>
<ol>
<li>Bringen Sie Ihre Seite auf den Standard (EN 301 549, einschließlich WCAG 2.1 Stufe AA; die ACM rät, schon mit WCAG 2.2 zu arbeiten). Ein Audit oder Zertifikat ist <em>nicht</em> vorgeschrieben (${src('acm', 'ACM')}).</li>
<li>Veröffentlichen Sie die Informationen, wie Ihre Dienstleistung die Anforderungen erfüllt, in den AGB oder auf andere deutlich wahrnehmbare Weise (${src('bfsgA3', 'BFSG Anlage 3 Nr. 1')}; ${src('bfsg14', '§ 14')}). Genau das schreibt dieses Werkzeug. <a href="../">Erklärung erstellen</a>.</li>
<li>Beheben Sie Mängel und halten Sie die Seite bei jeder Änderung barrierefrei (${src('bfsg14', 'BFSG § 14 Abs. 3, 4')}).</li>
</ol>
<p><a class="button" href="../">Meine Erklärung erstellen</a></p>
<p class="note">Keine Rechtsberatung. Quellen und Prüfdatum stehen auf der Seite <a href="../sources/">Quellen</a>.</p>`,
    },
    include: {
      title: 'Was gehört in eine Barrierefreiheitserklärung?',
      desc: 'Die Angaben, die das Gesetz verlangt, in einfacher Sprache und mit Quellen: Beschreibung der Dienstleistung, Erfüllung der Anforderungen, Kontakt und Marktüberwachungsbehörde.',
      h1: 'Was gehört in eine Barrierefreiheitserklärung?',
      body: () => `
<p class="answer"><strong>Kurz:</strong> fünf Dinge: was Ihre Dienstleistung ist, wie sie die Anforderungen erfüllt, was noch nicht funktioniert, wie man Sie erreicht und welche Behörde zuständig ist.</p>
<h2>Was das Gesetz verlangt</h2>
<p>${src('bfsgA3', 'BFSG Anlage 3 Nr. 1')} verlangt, dass der Dienstleistungserbringer in seinen Allgemeinen Geschäftsbedingungen oder auf andere deutlich wahrnehmbare Weise angibt, wie die Dienstleistung die Barrierefreiheitsanforderungen erfüllt. Die Informationen enthalten, soweit anwendbar, jedenfalls:</p>
<ol>
<li>eine allgemeine Beschreibung der Dienstleistung in einem barrierefreien Format;</li>
<li>Beschreibungen und Erläuterungen, die zum Verständnis der Durchführung der Dienstleistung erforderlich sind;</li>
<li>eine Beschreibung, wie die Dienstleistung die einschlägigen Barrierefreiheitsanforderungen erfüllt;</li>
<li>die Angabe der zuständigen Marktüberwachungsbehörde.</li>
</ol>
<p>Diese Informationen müssen der Allgemeinheit in barrierefreier Form zugänglich gemacht und so lange aufbewahrt werden, wie Sie die Dienstleistung anbieten (${src('bfsg14', 'BFSG § 14 Abs. 1, 2')}). Die ${src('acm', 'ACM')} beschreibt die niederländische Umsetzung: eine leicht auffindbare, barrierefreie Erklärung, die erklärt, wie die Dienstleistung funktioniert und wie Sie die Regeln erfüllen, und die auch mündlich verfügbar ist (z. B. als Audiodatei). Ihr Kundenservice muss diese Informationen barrierefrei geben können.</p>
<p>Das BFSG nennt dies „Informationen“ und nicht „Barrierefreiheitserklärung“; in der Praxis wird der Begriff gebraucht. Die Erklärung für öffentliche Stellen (in den NL: ${src('digi', 'DigiToegankelijk')}) ist ein getrenntes System; für Unternehmen folgt die Pflicht aus den obigen Quellen.</p>
<h2>Wie der Generator dazu passt</h2>
<table>
<thead><tr><th scope="col">Pflichtangabe</th><th scope="col">Abschnitt in Ihrer Erklärung</th></tr></thead>
<tbody>
<tr><td>Allgemeine Beschreibung der Dienstleistung</td><td>Über unsere Dienstleistung</td></tr>
<tr><td>Wie die Anforderungen erfüllt werden</td><td>Stand der Barrierefreiheit; Wie unsere Dienstleistung die Anforderungen erfüllt; Wie wir dies geprüft haben</td></tr>
<tr><td>Mängel und Alternativen</td><td>Nicht (vollständig) barrierefreie Bereiche</td></tr>
<tr><td>Vom Gesetz ausgenommene Inhalte</td><td>Inhalte außerhalb des Anwendungsbereichs</td></tr>
<tr><td>Kontakt und mündliche Verfügbarkeit</td><td>Fragen, Probleme und andere Formate</td></tr>
<tr><td>Zuständige Behörde</td><td>Beschwerden und Marktüberwachung</td></tr>
</tbody></table>
<h2>Gute Gewohnheiten</h2>
<ul>
<li><strong>Seien Sie genau.</strong> Behaupten Sie keine volle Barrierefreiheit ohne Prüfung. Teilweise, mit Liste, ist in Ordnung.</li>
<li><strong>Datieren Sie sie</strong> und prüfen Sie sie bei jeder Änderung der Seite erneut.</li>
<li>Nennen Sie die genutzten <strong>Ausnahmen</strong> (alte Dokumente und Medien vor dem 28. Juni 2025, Inhalte Dritter, Archive, Karten) wie in ${src('bfsg1', 'BFSG § 1 Abs. 4')} und von der ${src('acm', 'ACM')} beschrieben.</li>
<li>Berufen Sie sich auf „grundlegende Veränderung“ oder „unverhältnismäßige Belastung“, dokumentieren Sie die Beurteilung und informieren Sie die Behörde (${src('bfsg16', 'BFSG § 16')}; ${src('bfsg17', '§ 17')}; ${src('bfsgA4', 'Anlage 4')}).</li>
</ul>
<p><a class="button" href="../">Meine Erklärung erstellen</a></p>
<p class="note">Keine Rechtsberatung. Siehe <a href="../sources/">Quellen</a>.</p>`,
    },
    sources: {
      title: 'Quellen und was wir geprüft haben',
      desc: 'Jede rechtliche Aussage auf dieser Seite, die amtliche Quelle und das Prüfdatum.',
      h1: 'Quellen und was wir geprüft haben',
      body: (checked) => `
<p class="answer"><strong>Keine Rechtsberatung.</strong> Diese Seite ist eine Formulierungshilfe. Gesetze und Leitlinien ändern sich; prüfen Sie den aktuellen Text und fragen Sie bei Bedarf die Behörde oder eine Juristin bzw. einen Juristen.</p>
<p>Geprüft am <time datetime="${checked}">13. Dezember 2026</time> durch Lesen der folgenden Seiten.</p>
<table>
<thead><tr><th scope="col">Aussage auf dieser Seite</th><th scope="col">Quelle</th></tr></thead>
<tbody>
<tr><td>Pflichten gelten seit dem 28. Juni 2025; Dienstleistungen für Verbraucher; elektronischer Geschäftsverkehr ist erfasst</td><td>${src('bfsg1')}; ${src('bfsg2', 'BFSG § 2 Nr. 26')}</td></tr>
<tr><td>Kleinstunternehmen, die Dienstleistungen erbringen, sind ausgenommen</td><td>${src('bfsg3')}; ${src('acm')}</td></tr>
<tr><td>Definition Kleinstunternehmen (weniger als zehn Personen; Umsatz oder Bilanzsumme höchstens 2 Mio. €)</td><td>${src('bfsg2')}</td></tr>
<tr><td>Was die Informationen enthalten müssen; wo sie zu veröffentlichen sind</td><td>${src('bfsgA3')}; ${src('bfsg14')}</td></tr>
<tr><td>Keine Übergangsfrist für Dienstleistungen; kein Audit oder Zertifikat nötig; Erklärung auch mündlich verfügbar; derzeit WCAG 2.1 AA, 2.2 empfohlen (NL-Aufsicht)</td><td>${src('acm')}</td></tr>
<tr><td>Ausnahmen für alte Dokumente und Medien, Inhalte Dritter, Archive, Karten</td><td>${src('bfsg1', 'BFSG § 1 Abs. 4')}; ${src('acm')}</td></tr>
<tr><td>Zuständige Behörde in NL (ACM) und DE (MLBF)</td><td>${src('acm')}; ${src('bfb')}; ${src('mlbf')}</td></tr>
<tr><td>Das System für öffentliche Stellen in den NL ist getrennt</td><td>${src('digi')}</td></tr>
<tr><td>Richtlinie (EU) 2019/882 ist die EU-Grundlage</td><td>${src('eaa')} (verlinkt; EUR-Lex blockierte bei unserer Prüfung den automatisierten Zugriff, daher stützen wir uns auf die oben genannten nationalen Texte, die sie umsetzen)</td></tr>
</tbody></table>
<h2>Was wir nicht geprüft haben</h2>
<ul>
<li>Den niederländischen Gesetzestext selbst. Für die niederländischen Regeln stützen wir uns auf die Erläuterung der ACM.</li>
<li>Regeln anderer EU-Länder. Wählen Sie „Anderes EU-Land“ und tragen Sie Ihre eigene Behörde ein.</li>
<li>Ob eine bestimmte Seite WCAG erfüllt. Die Erklärung ist nur so wahr wie Ihre Angaben.</li>
<li>Die Verordnung zum BFSG (BFSGV) im Einzelnen; wir nennen als Standard EN 301 549 nach Angabe der ACM.</li>
</ul>
<p>Fehler gefunden? <a href="https://github.com/GerardD95/eu-accessibility-statement/issues">Issue eröffnen</a>.</p>`,
    },
    a11yTitle: 'Erklärung zur Barrierefreiheit dieser Website',
    a11yDesc: 'Die Barrierefreiheitserklärung des Barrierefreiheitserklärungs-Generators, erstellt mit dem Generator selbst.',
    a11yNote:
      'Diese Seite ist ein kostenloses Werkzeug und kein Verbraucher-Shop, daher verlangt das Gesetz diese Erklärung möglicherweise nicht. Wir veröffentlichen sie trotzdem, erstellt mit diesem Werkzeug. Die Seite wurde mit automatisierten Prüfungen (axe-core) und manuellen Tastaturprüfungen getestet. Eine unabhängige Prüfung hat nicht stattgefunden.',
    home: 'Start',
    langName: 'Deutsch',
  },
};

// Own statement model: dogfoods the generator.
export function ownModel(lang) {
  const issue = {
    en: {
      what: 'The live preview of the generator updates without announcing the change to screen readers.',
      alt: 'Use the “HTML code” or “Plain text” boxes below the preview, which contain the same result, or the copy and download buttons.',
    },
    nl: {
      what: 'Het voorbeeld in de generator wordt bijgewerkt zonder dat een schermlezer dat meldt.',
      alt: 'Gebruik de vakken “HTML-code” of “Platte tekst” onder het voorbeeld, met hetzelfde resultaat, of de knoppen om te kopiëren en te downloaden.',
    },
    de: {
      what: 'Die Live-Vorschau des Generators wird aktualisiert, ohne dass ein Screenreader die Änderung ansagt.',
      alt: 'Nutzen Sie die Felder „HTML-Code“ oder „Reiner Text“ unter der Vorschau mit demselben Ergebnis oder die Schaltflächen zum Kopieren und Herunterladen.',
    },
  }[lang];
  return {
    org: 'EU Accessibility Statement',
    url: 'https://gerardd95.github.io/eu-accessibility-statement/',
    service: 'none',
    serviceDesc: {
      en: 'EU Accessibility Statement is a free tool that helps businesses write an accessibility statement. It runs in your browser and does not sell anything.',
      nl: 'EU Accessibility Statement is een gratis hulpmiddel waarmee bedrijven een toegankelijkheidsverklaring schrijven. Het draait in uw browser en verkoopt niets.',
      de: 'EU Accessibility Statement ist ein kostenloses Werkzeug, mit dem Unternehmen eine Barrierefreiheitserklärung schreiben. Es läuft im Browser und verkauft nichts.',
    }[lang],
    contactUrl: 'https://github.com/GerardD95/eu-accessibility-statement/issues',
    status: 'partial',
    standard: 'wcag22',
    method: 'tools',
    assessedDate: CHECKED,
    features: ['keyboard', 'screenreader', 'contrast', 'zoom', 'alt', 'forms', 'structure', 'mobile'],
    issues: [issue],
    exemptions: [],
    responseDays: 10,
    oral: false,
    country: 'NL',
    date: CHECKED,
  };
}
