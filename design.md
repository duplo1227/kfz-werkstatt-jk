<!-- Kfz-Werkstatt Kotlowski — Desktop (1440px) -->
<!DOCTYPE html><html lang="de" class="scroll-smooth"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kfz-Werkstatt Janusz Kotlowski — Hamburg-Billbrook</title>
  <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
  <script id="tailwind-config">/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'graphite': '#1F2328',
        'on-graphite': '#FFFFFF',
        'on-graphite-muted': '#C3C6CD',
        'graphite-elevated': '#2D3136',
        'on-graphite-elevated': '#FFFFFF',
        'safety-orange': '#F26B1D',
        'on-safety-orange': '#181C21',
        'safety-orange-hover': '#C95100',
        'on-safety-orange-hover': '#FFFFFF',
        'safety-orange-tint': '#FFEDE6',
        'on-safety-orange-tint': '#571F00',
        'surface': '#F5F6F7',
        'on-surface': '#1F2328',
        'on-surface-muted': '#454748',
        'surface-container': '#FFFFFF',
        'on-surface-container': '#1F2328',
        'surface-container-alt': '#E8EAED',
        'on-surface-container-alt': '#1F2328',
        'outline': '#C5C7C8',
        'outline-strong': '#74777D',
        'outline-dark': '#43474D',
        'star-amber': '#B45309',
        'on-star-amber': '#FFFFFF',
        'success': '#15803D',
        'on-success': '#FFFFFF',
        'error': '#B91C1C',
        'on-error': '#FFFFFF',
      },
      borderRadius: {
        'sm': '4px',
        'DEFAULT': '6px',
        'md': '8px',
        'lg': '12px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section-sm': '48px',
        'section-lg': '72px',
        'page-margin': '16px',
      },
      fontFamily: {
        'display': ['"Barlow Condensed"', 'sans-serif'],
        'headline': ['"Barlow Condensed"', 'sans-serif'],
        'title': ['"Barlow Condensed"', 'sans-serif'],
        'body': ['"Inter"', 'sans-serif'],
        'label': ['"Inter"', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['48px', { lineHeight: '52px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'display-lg-mobile': ['32px', { lineHeight: '36px', letterSpacing: '-0.25px', fontWeight: '700' }],
        'headline-lg': ['36px', { lineHeight: '40px', letterSpacing: '-0.25px', fontWeight: '700' }],
        'headline-lg-mobile': ['28px', { lineHeight: '32px', letterSpacing: '0px', fontWeight: '700' }],
        'headline-md': ['26px', { lineHeight: '32px', letterSpacing: '0px', fontWeight: '600' }],
        'title-lg': ['22px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '600' }],
        'title-md': ['18px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['16px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '600' }],
        'label-md': ['14px', { lineHeight: '20px', letterSpacing: '0.25px', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.25px', fontWeight: '500' }],
      },
      transitionDuration: {
        'state-change': '150ms',
        'accordion-toggle': '200ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'accordion-toggle': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'accordion-toggle': 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
};
if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;
</script>
  <!-- Hinweis für Nuxt-3-Produktivbetrieb: Schriften lokal via @fontsource selbst hosten (kein Google Fonts CDN) -->
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=block" rel="stylesheet">
  <style>
    .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, .material-icons {
      display: inline-block; width: 1em; height: 1em; line-height: 1 !important;
      box-sizing: content-box; overflow: hidden; white-space: nowrap; direction: ltr; vertical-align: middle;
    }
    details summary::-webkit-details-marker { display: none; }
    details[open] .accordion-chevron { transform: rotate(180deg); }
  </style>
</head>
<body class="bg-surface text-on-surface font-body antialiased min-h-[1024px] flex flex-col" data-stitch-vh="min-h-[1024px]===min-h-screen">

  <!-- 1. HEADER (fixed/sticky, solid graphite, no blur) -->
  <header class="sticky top-0 z-40 bg-graphite text-on-graphite border-b border-outline-dark">
    <div class="max-w-[1200px] mx-auto px-6 h-20 flex items-center justify-between gap-6">
      <a href="#top" class="flex items-center gap-3 min-h-[48px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-safety-orange rounded-sm">
        <span class="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-safety-orange text-on-safety-orange shrink-0">
          <span class="material-symbols-outlined text-[24px]" aria-hidden="true">build</span>
        </span>
        <div class="flex flex-col">
          <span data-design-text-token="title-lg" class="font-title text-title-lg text-on-graphite leading-none">Kfz-Werkstatt Janusz Kotlowski</span>
          <span data-design-text-token="label-sm" class="font-label text-label-sm text-on-graphite-muted">Freie Werkstatt · Hamburg-Billbrook</span>
        </div>
      </a>

      <nav aria-label="Hauptaktionen" class="flex items-center gap-3">
        <a href="tel:+494089728599" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" class="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-sm bg-graphite-elevated text-on-graphite-elevated border border-outline-dark hover:bg-surface-container hover:text-on-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange transition-colors duration-state-change ease-state-change">
          <span class="material-symbols-outlined text-[20px]" aria-hidden="true">call</span>
          <span data-design-text-token="label-lg" class="font-label text-label-lg tabular-nums">040 89 72 85 99</span>
        </a>
        <a href="#termin-anfragen" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" class="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-sm bg-safety-orange text-on-safety-orange hover:bg-safety-orange-hover hover:text-on-safety-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange transition-colors duration-state-change ease-state-change">
          <span data-design-text-token="label-lg" class="font-label text-label-lg">Termin anfragen</span>
        </a>
      </nav>
    </div>
  </header>

  <main id="top" class="flex-1">

    <!-- 2. HERO (Split layout on dark graphite) -->
    <section class="bg-graphite text-on-graphite py-section-lg border-b border-outline-dark">
      <div class="max-w-[1200px] mx-auto px-6 grid grid-cols-12 gap-10 items-center">
        <div class="col-span-7 flex flex-col gap-6">
          <h1 data-design-text-token="display-lg" class="font-display text-display-lg text-on-graphite text-balance">
            Ihre Kfz-Werkstatt in Hamburg-Billbrook
          </h1>
          <p data-design-text-token="body-lg" class="font-body text-body-lg text-on-graphite-muted max-w-prose text-pretty">
            Inspektion, Reparatur und Wartung für alle Marken – ehrlich, schnell und zu fairen Preisen. Montag bis Samstag für Sie da.
          </p>

          <div class="flex flex-wrap items-center gap-4 pt-2">
            <a href="tel:+494089728599" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" class="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-sm bg-safety-orange text-on-safety-orange hover:bg-safety-orange-hover hover:text-on-safety-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange transition-colors duration-state-change ease-state-change">
              <span class="material-symbols-outlined text-[20px]" aria-hidden="true">call</span>
              <span data-design-text-token="label-lg" class="font-label text-label-lg">Jetzt anrufen</span>
            </a>
            <a href="#termin-anfragen" data-component-id="button-secondary-dark" data-component-type="button" data-component-variant="secondary" class="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-sm bg-graphite-elevated text-on-graphite-elevated border border-outline-dark hover:bg-surface-container hover:text-on-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange transition-colors duration-state-change ease-state-change">
              <span data-design-text-token="label-lg" class="font-label text-label-lg">Termin anfragen</span>
            </a>
          </div>

          <div class="pt-2 border-t border-outline-dark">
            <p data-design-text-token="label-md" class="font-label text-label-md text-on-graphite flex items-center gap-2">
              <span class="text-safety-orange" aria-hidden="true">★</span>
              <span>4,4 bei Google · über 140 Bewertungen · Mo–Sa 8–18 Uhr</span>
            </p>
          </div>
        </div>

        <!-- Photo Placeholder: Werkstatt -->
        <div class="col-span-5">
          <div class="aspect-[4/3] w-full rounded-md bg-graphite-elevated border border-outline-dark flex flex-col items-center justify-center gap-3 p-6 text-center">
            <span class="material-symbols-outlined text-[40px] text-on-graphite-muted" aria-hidden="true">photo_camera</span>
            <span data-design-text-token="title-md" class="font-body text-title-md text-on-graphite">Foto: Werkstatt</span>
            <span data-design-text-token="body-md" class="font-body text-body-md text-on-graphite-muted max-w-xs">
              Platzhalter für reales Werkstatttfoto (Hebebühne, Werkzeugwand und Arbeitsbereich am Billbrookdeich 60).
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. LEISTUNGEN (9 cards, 3 columns on desktop) -->
    <section id="leistungen" class="py-section-lg bg-surface">
      <div class="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
        <div class="flex flex-col gap-2 max-w-2xl">
          <h2 data-design-text-token="headline-lg" class="font-headline text-headline-lg text-on-surface">
            Unsere Leistungen
          </h2>
          <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">
            Fachgerechte Wartung und Reparatur für Pkw und Transporter aller Marken – nach Herstellervorgaben und mit klaren Absprachen.
          </p>
        </div>

        <div class="grid grid-cols-3 gap-6 items-stretch">
          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="h-full flex flex-col gap-3 p-6 rounded-md bg-surface-container text-on-surface-container border border-outline hover:border-outline-strong transition-colors duration-state-change ease-state-change">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">fact_check</span>
            </div>
            <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Inspektion &amp; Wartung</h3>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">Regelmäßige Durchsicht nach Herstellervorgabe inklusive Serviceheft-Eintrag.</p>
          </article>

          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="h-full flex flex-col gap-3 p-6 rounded-md bg-surface-container text-on-surface-container border border-outline hover:border-outline-strong transition-colors duration-state-change ease-state-change">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">album</span>
            </div>
            <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Bremsen</h3>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">Prüfung und Austausch von Bremsscheiben, Belägen und Bremsflüssigkeit.</p>
          </article>

          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="h-full flex flex-col gap-3 p-6 rounded-md bg-surface-container text-on-surface-container border border-outline hover:border-outline-strong transition-colors duration-state-change ease-state-change">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">oil_barrel</span>
            </div>
            <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Ölwechsel</h3>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">Schneller Öl- und Filterwechsel mit freigegebenen Markenölen.</p>
          </article>

          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="h-full flex flex-col gap-3 p-6 rounded-md bg-surface-container text-on-surface-container border border-outline hover:border-outline-strong transition-colors duration-state-change ease-state-change">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">troubleshoot</span>
            </div>
            <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Fehlerdiagnose</h3>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">Fehlerspeicher auslesen und Ursachen bei Warnleuchten gezielt finden.</p>
          </article>

          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="h-full flex flex-col gap-3 p-6 rounded-md bg-surface-container text-on-surface-container border border-outline hover:border-outline-strong transition-colors duration-state-change ease-state-change">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">air</span>
            </div>
            <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Auspuff &amp; Abgasanlage</h3>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">Reparatur und Tausch von Endschalldämpfern, Rohren und Katalysatoren.</p>
          </article>

          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="h-full flex flex-col gap-3 p-6 rounded-md bg-surface-container text-on-surface-container border border-outline hover:border-outline-strong transition-colors duration-state-change ease-state-change">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">settings</span>
            </div>
            <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Kupplung &amp; Getriebe</h3>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">Instandsetzung und Wechsel von Kupplung, Zweimassenschwungrad und Getriebe.</p>
          </article>

          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="h-full flex flex-col gap-3 p-6 rounded-md bg-surface-container text-on-surface-container border border-outline hover:border-outline-strong transition-colors duration-state-change ease-state-change">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">ac_unit</span>
            </div>
            <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Klimaservice</h3>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">Dichtheitsprüfung, Desinfektion und Auffüllen des Kältemittels.</p>
          </article>

          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="h-full flex flex-col gap-3 p-6 rounded-md bg-surface-container text-on-surface-container border border-outline hover:border-outline-strong transition-colors duration-state-change ease-state-change">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">verified</span>
            </div>
            <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">HU/AU-Vorbereitung</h3>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">Gründlicher Vorab-Check und Beseitigung von Mängeln vor der Hauptuntersuchung.</p>
          </article>

          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="h-full flex flex-col gap-3 p-6 rounded-md bg-surface-container text-on-surface-container border border-outline hover:border-outline-strong transition-colors duration-state-change ease-state-change">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">tire_repair</span>
            </div>
            <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Reifenservice</h3>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">Saisonaler Räderwechsel, Auswuchten und Montage neuer Reifen.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 4. WARUM WIR (4 benefit blocks + Foto: Inhaber placeholder) -->
    <section id="warum-wir" class="py-section-lg bg-surface-container border-y border-outline">
      <div class="max-w-[1200px] mx-auto px-6 grid grid-cols-12 gap-10 items-center">
        <div class="col-span-7 flex flex-col gap-8">
          <div class="flex flex-col gap-2">
            <h2 data-design-text-token="headline-lg" class="font-headline text-headline-lg text-on-surface-container">
              Warum Kfz-Werkstatt Janusz Kotlowski
            </h2>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">
              Inhabergeführt im Hamburger Osten – für Autofahrer aus Billbrook, Billstedt, Rothenburgsort, Hamm und Horn.
            </p>
          </div>

          <div class="grid grid-cols-2 gap-6">
            <div class="flex items-start gap-4 p-5 rounded-md bg-surface border border-outline">
              <span class="material-symbols-outlined text-[24px] text-on-safety-orange-tint bg-safety-orange-tint p-2.5 rounded-sm shrink-0" aria-hidden="true">directions_car</span>
              <div class="flex flex-col gap-1">
                <h3 data-design-text-token="title-md" class="font-body text-title-md text-on-surface">Alle Marken</h3>
                <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Als freie Werkstatt betreuen wir alle gängigen Pkw- und Transportermarken.</p>
              </div>
            </div>

            <div class="flex items-start gap-4 p-5 rounded-md bg-surface border border-outline">
              <span class="material-symbols-outlined text-[24px] text-on-safety-orange-tint bg-safety-orange-tint p-2.5 rounded-sm shrink-0" aria-hidden="true">handshake</span>
              <div class="flex flex-col gap-1">
                <h3 data-design-text-token="title-md" class="font-body text-title-md text-on-surface">Ehrliche Beratung</h3>
                <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Es wird nur repariert, was wirklich nötig ist – mit klaren Preisen vorab.</p>
              </div>
            </div>

            <div class="flex items-start gap-4 p-5 rounded-md bg-surface border border-outline">
              <span class="material-symbols-outlined text-[24px] text-on-safety-orange-tint bg-safety-orange-tint p-2.5 rounded-sm shrink-0" aria-hidden="true">person</span>
              <div class="flex flex-col gap-1">
                <h3 data-design-text-token="title-md" class="font-body text-title-md text-on-surface">Feste Ansprechperson</h3>
                <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Sie sprechen direkt mit Janusz Kotlowski – persönlich statt Callcenter.</p>
              </div>
            </div>

            <div class="flex items-start gap-4 p-5 rounded-md bg-surface border border-outline">
              <span class="material-symbols-outlined text-[24px] text-on-safety-orange-tint bg-safety-orange-tint p-2.5 rounded-sm shrink-0" aria-hidden="true">schedule</span>
              <div class="flex flex-col gap-1">
                <h3 data-design-text-token="title-md" class="font-body text-title-md text-on-surface">Auch samstags geöffnet</h3>
                <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Montag bis Samstag von 08:00 bis 18:00 Uhr für Sie erreichbar.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="col-span-5">
          <div class="aspect-[4/5] w-full rounded-md bg-surface-container-alt border border-outline flex flex-col items-center justify-center gap-3 p-6 text-center">
            <span class="material-symbols-outlined text-[40px] text-on-surface-muted" aria-hidden="true">photo_camera</span>
            <span data-design-text-token="title-md" class="font-body text-title-md text-on-surface">Foto: Inhaber</span>
            <span data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted max-w-xs">
              Platzhalter für ein authentisches Foto von Janusz Kotlowski bei der Arbeit am Fahrzeug.
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. SO LÄUFT'S AB (3 numbered steps in a row) -->
    <section id="ablauf" class="py-section-lg bg-surface">
      <div class="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
        <div class="flex flex-col gap-2">
          <h2 data-design-text-token="headline-lg" class="font-headline text-headline-lg text-on-surface">
            So läuft&#39;s ab
          </h2>
          <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">
            In drei klaren Schritten zurück auf die Straße.
          </p>
        </div>

        <ol class="grid grid-cols-3 gap-6">
          <li class="flex flex-col gap-3 p-6 rounded-md bg-surface-container border border-outline">
            <span data-design-text-token="headline-md" class="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-graphite text-on-graphite font-headline text-headline-md tabular-nums">1</span>
            <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Termin anfragen</h3>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Rufen Sie uns unter 040 89 72 85 99 an oder senden Sie uns kurz Ihr Anliegen über das Formular.</p>
          </li>

          <li class="flex flex-col gap-3 p-6 rounded-md bg-surface-container border border-outline">
            <span data-design-text-token="headline-md" class="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-graphite text-on-graphite font-headline text-headline-md tabular-nums">2</span>
            <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Fahrzeug bringen</h3>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Sie bringen Ihren Wagen zum Billbrookdeich 60. Wir prüfen alles und besprechen den Umfang direkt.</p>
          </li>

          <li class="flex flex-col gap-3 p-6 rounded-md bg-surface-container border border-outline">
            <span data-design-text-token="headline-md" class="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-safety-orange text-on-safety-orange font-headline text-headline-md tabular-nums">3</span>
            <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Abholen</h3>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Sobald Ihr Fahrzeug fertig ist, melden wir uns telefonisch. Sie holen es zuverlässig repariert ab.</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- 6. BEWERTUNGEN (3 placeholder cards + Google link) -->
    <section id="bewertungen" class="py-section-lg bg-surface-container border-y border-outline">
      <div class="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
        <div class="flex items-end justify-between gap-6">
          <div class="flex flex-col gap-2">
            <h2 data-design-text-token="headline-lg" class="font-headline text-headline-lg text-on-surface-container">
              Bewertungen
            </h2>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">
              ★ 4,4 von 5 Sternen bei über 140 Google-Bewertungen.
            </p>
          </div>
          <a href="https://www.google.com/search?q=Kfz-Werkstatt+Janusz+Kotlowski+Hamburg" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-sm bg-surface text-on-surface border border-outline-strong hover:bg-graphite hover:text-on-graphite transition-colors duration-state-change ease-state-change">
            <span data-design-text-token="label-lg" class="font-label text-label-lg">Alle Bewertungen bei Google ansehen</span>
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">open_in_new</span>
          </a>
        </div>

        <div class="grid grid-cols-3 gap-6 items-stretch">
          <article data-component-id="card-review" data-component-type="card" data-component-variant="outlined" class="h-full flex flex-col justify-between gap-4 p-6 rounded-md bg-surface text-on-surface border border-outline">
            <div class="flex flex-col gap-3">
              <div class="flex items-center gap-1 text-star-amber" aria-label="5 von 5 Sternen">
                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
              </div>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted italic text-pretty">
                [Platzhalter für echte Google-Bewertung #1: Hier wird eine verifizierte Kundenrezension aus Google Maps eingefügt.]
              </p>
            </div>
            <footer class="pt-3 border-t border-outline flex items-center justify-between">
              <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">M. K.</span>
              <span data-design-text-token="label-sm" class="font-label text-label-sm text-on-surface-muted">Platzhalter</span>
            </footer>
          </article>

          <article data-component-id="card-review" data-component-type="card" data-component-variant="outlined" class="h-full flex flex-col justify-between gap-4 p-6 rounded-md bg-surface text-on-surface border border-outline">
            <div class="flex flex-col gap-3">
              <div class="flex items-center gap-1 text-star-amber" aria-label="5 von 5 Sternen">
                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
              </div>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted italic text-pretty">
                [Platzhalter für echte Google-Bewertung #2: Hier wird eine verifizierte Kundenrezension aus Google Maps eingefügt.]
              </p>
            </div>
            <footer class="pt-3 border-t border-outline flex items-center justify-between">
              <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">S. B.</span>
              <span data-design-text-token="label-sm" class="font-label text-label-sm text-on-surface-muted">Platzhalter</span>
            </footer>
          </article>

          <article data-component-id="card-review" data-component-type="card" data-component-variant="outlined" class="h-full flex flex-col justify-between gap-4 p-6 rounded-md bg-surface text-on-surface border border-outline">
            <div class="flex flex-col gap-3">
              <div class="flex items-center gap-1 text-star-amber" aria-label="4 von 5 Sternen">
                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
                <span class="material-symbols-outlined text-[20px]" aria-hidden="true">star</span>
              </div>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted italic text-pretty">
                [Platzhalter für echte Google-Bewertung #3: Hier wird eine verifizierte Kundenrezension aus Google Maps eingefügt.]
              </p>
            </div>
            <footer class="pt-3 border-t border-outline flex items-center justify-between">
              <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">T. H.</span>
              <span data-design-text-token="label-sm" class="font-label text-label-sm text-on-surface-muted">Platzhalter</span>
            </footer>
          </article>
        </div>
      </div>
    </section>

    <!-- 7. FAQ (6 questions accordion) -->
    <section id="faq" class="py-section-lg bg-surface">
      <div class="max-w-[1200px] mx-auto px-6 grid grid-cols-12 gap-10">
        <div class="col-span-4 flex flex-col gap-3">
          <h2 data-design-text-token="headline-lg" class="font-headline text-headline-lg text-on-surface">
            Häufige Fragen
          </h2>
          <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">
            Kurze Antworten auf die wichtigsten Fragen rund um Termin, Garantie und Anfahrt.
          </p>
        </div>

        <div class="col-span-8">
          <div data-component-id="accordion-group" data-component-type="accordion" data-component-variant="group" class="flex flex-col gap-3">
            <details class="rounded-md bg-surface-container text-on-surface-container border border-outline" open>
              <summary class="flex items-center justify-between gap-4 min-h-[56px] px-5 py-4 cursor-pointer list-none select-none hover:bg-surface-container-alt focus-visible:outline focus-visible:outline-2 focus-visible:outline-graphite transition-colors duration-state-change ease-state-change">
                <span data-design-text-token="title-md" class="font-body text-title-md text-on-surface-container">Brauche ich vorab einen Termin?</span>
                <span class="material-symbols-outlined accordion-chevron text-[24px] text-on-surface-muted shrink-0 transition-transform duration-accordion-toggle ease-accordion-toggle" aria-hidden="true">expand_more</span>
              </summary>
              <div class="px-5 pb-5 pt-2 border-t border-outline">
                <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">
                  Für Inspektionen, Reifenwechsel und geplante Reparaturen vereinbaren Sie bitte vorab einen Termin. Bei akuten Problemen rufen Sie uns einfach kurz an – oft finden wir eine schnelle Lösung.
                </p>
              </div>
            </details>

            <details class="rounded-md bg-surface-container text-on-surface-container border border-outline">
              <summary class="flex items-center justify-between gap-4 min-h-[56px] px-5 py-4 cursor-pointer list-none select-none hover:bg-surface-container-alt focus-visible:outline focus-visible:outline-2 focus-visible:outline-graphite transition-colors duration-state-change ease-state-change">
                <span data-design-text-token="title-md" class="font-body text-title-md text-on-surface-container">Reparieren Sie alle Automarken?</span>
                <span class="material-symbols-outlined accordion-chevron text-[24px] text-on-surface-muted shrink-0 transition-transform duration-accordion-toggle ease-accordion-toggle" aria-hidden="true">expand_more</span>
              </summary>
              <div class="px-5 pb-5 pt-2 border-t border-outline">
                <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">
                  Ja. Als unabhängige freie Werkstatt warten und reparieren wir Fahrzeuge aller Marken und Baujahre – vom Kleinwagen bis zum Transporter.
                </p>
              </div>
            </details>

            <details class="rounded-md bg-surface-container text-on-surface-container border border-outline">
              <summary class="flex items-center justify-between gap-4 min-h-[56px] px-5 py-4 cursor-pointer list-none select-none hover:bg-surface-container-alt focus-visible:outline focus-visible:outline-2 focus-visible:outline-graphite transition-colors duration-state-change ease-state-change">
                <span data-design-text-token="title-md" class="font-body text-title-md text-on-surface-container">Bleibt die Herstellergarantie bei einer Inspektion erhalten?</span>
                <span class="material-symbols-outlined accordion-chevron text-[24px] text-on-surface-muted shrink-0 transition-transform duration-accordion-toggle ease-accordion-toggle" aria-hidden="true">expand_more</span>
              </summary>
              <div class="px-5 pb-5 pt-2 border-t border-outline">
                <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">
                  Ja. Wir arbeiten strikt nach den Wartungsvorgaben des jeweiligen Fahrzeugherstellers und verwenden Ersatzteile in Erstausrüsterqualität, sodass Ihre Garantie erhalten bleibt.
                </p>
              </div>
            </details>

            <details class="rounded-md bg-surface-container text-on-surface-container border border-outline">
              <summary class="flex items-center justify-between gap-4 min-h-[56px] px-5 py-4 cursor-pointer list-none select-none hover:bg-surface-container-alt focus-visible:outline focus-visible:outline-2 focus-visible:outline-graphite transition-colors duration-state-change ease-state-change">
                <span data-design-text-token="title-md" class="font-body text-title-md text-on-surface-container">Bekomme ich vorab einen Kostenvoranschlag?</span>
                <span class="material-symbols-outlined accordion-chevron text-[24px] text-on-surface-muted shrink-0 transition-transform duration-accordion-toggle ease-accordion-toggle" aria-hidden="true">expand_more</span>
              </summary>
              <div class="px-5 pb-5 pt-2 border-t border-outline">
                <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">
                  Selbstverständlich. Nach der ersten Prüfung nennen wir Ihnen den voraussichtlichen Preis. Größere Zusatzarbeiten führen wir erst nach Rücksprache mit Ihnen durch.
                </p>
              </div>
            </details>

            <details class="rounded-md bg-surface-container text-on-surface-container border border-outline">
              <summary class="flex items-center justify-between gap-4 min-h-[56px] px-5 py-4 cursor-pointer list-none select-none hover:bg-surface-container-alt focus-visible:outline focus-visible:outline-2 focus-visible:outline-graphite transition-colors duration-state-change ease-state-change">
                <span data-design-text-token="title-md" class="font-body text-title-md text-on-surface-container">Haben Sie auch samstags geöffnet?</span>
                <span class="material-symbols-outlined accordion-chevron text-[24px] text-on-surface-muted shrink-0 transition-transform duration-accordion-toggle ease-accordion-toggle" aria-hidden="true">expand_more</span>
              </summary>
              <div class="px-5 pb-5 pt-2 border-t border-outline">
                <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">
                  Ja, wir sind montags bis samstags durchgehend von 08:00 bis 18:00 Uhr für Sie da. Sonntags bleibt die Werkstatt geschlossen.
                </p>
              </div>
            </details>

            <details class="rounded-md bg-surface-container text-on-surface-container border border-outline">
              <summary class="flex items-center justify-between gap-4 min-h-[56px] px-5 py-4 cursor-pointer list-none select-none hover:bg-surface-container-alt focus-visible:outline focus-visible:outline-2 focus-visible:outline-graphite transition-colors duration-state-change ease-state-change">
                <span data-design-text-token="title-md" class="font-body text-title-md text-on-surface-container">Wo genau finde ich Ihre Werkstatt?</span>
                <span class="material-symbols-outlined accordion-chevron text-[24px] text-on-surface-muted shrink-0 transition-transform duration-accordion-toggle ease-accordion-toggle" aria-hidden="true">expand_more</span>
              </summary>
              <div class="px-5 pb-5 pt-2 border-t border-outline">
                <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">
                  Sie finden uns am Billbrookdeich 60 in 22113 Hamburg-Billbrook – schnell erreichbar aus Billstedt, Rothenburgsort, Hamm und Horn sowie über die B5.
                </p>
              </div>
            </details>
          </div>
        </div>
      </div>
    </section>

    <!-- 8. ANFAHRT & ÖFFNUNGSZEITEN -->
    <section id="anfahrt" class="py-section-lg bg-surface-container border-y border-outline">
      <div class="max-w-[1200px] mx-auto px-6 grid grid-cols-12 gap-10 items-start">
        <div class="col-span-6 flex flex-col gap-6">
          <h2 data-design-text-token="headline-lg" class="font-headline text-headline-lg text-on-surface-container">
            Anfahrt &amp; Öffnungszeiten
          </h2>

          <div class="flex flex-col gap-2">
            <h3 data-design-text-token="title-md" class="font-body text-title-md text-on-surface-container">Adresse</h3>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface">
              Kfz-Werkstatt Janusz Kotlowski<br>
              Billbrookdeich 60<br>
              22113 Hamburg
            </p>
          </div>

          <div class="flex flex-col gap-2">
            <h3 data-design-text-token="title-md" class="font-body text-title-md text-on-surface-container">Öffnungszeiten</h3>
            <table class="w-full text-left border-collapse">
              <tbody class="divide-y divide-outline">
                <tr>
                  <td data-design-text-token="body-md" class="py-2.5 font-body text-body-md text-on-surface">Montag – Samstag</td>
                  <td data-design-text-token="label-lg" class="py-2.5 font-label text-label-lg text-on-surface text-right tabular-nums">08:00 – 18:00 Uhr</td>
                </tr>
                <tr>
                  <td data-design-text-token="body-md" class="py-2.5 font-body text-body-md text-on-surface-muted">Sonntag</td>
                  <td data-design-text-token="body-md" class="py-2.5 font-body text-body-md text-on-surface-muted text-right">Geschlossen</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="flex flex-col gap-2">
            <h3 data-design-text-token="title-md" class="font-body text-title-md text-on-surface-container">Anfahrt</h3>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">
              Zentral im Gewerbegebiet Billbrook gelegen – wenige Minuten von Billstedt, Rothenburgsort, Hamm und Horn sowie der B5 entfernt. Parkmöglichkeiten direkt vor der Werkstatt.
            </p>
          </div>

          <!-- Foto: Werkstatteingang placeholder -->
          <div class="h-32 w-full rounded-md bg-surface-container-alt border border-outline flex items-center justify-center gap-3 px-4">
            <span class="material-symbols-outlined text-[24px] text-on-surface-muted" aria-hidden="true">photo_camera</span>
            <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface-muted">Foto: Werkstatteingang &amp; Einfahrt Billbrookdeich 60</span>
          </div>
        </div>

        <!-- Static map placeholder (no embedded Google Map) -->
        <div class="col-span-6 flex flex-col gap-4">
          <div class="aspect-[4/3] w-full rounded-md bg-surface-container-alt border border-outline relative overflow-hidden flex flex-col items-center justify-center p-6 text-center gap-4">
            <svg class="w-full h-full absolute inset-0 text-outline opacity-60" viewBox="0 0 400 300" fill="none" aria-hidden="true">
              <path d="M0 90 L400 110" stroke="currentColor" stroke-width="6"></path>
              <path d="M0 210 L400 190" stroke="currentColor" stroke-width="3"></path>
              <path d="M120 0 L140 300" stroke="currentColor" stroke-width="4"></path>
              <path d="M270 0 L250 300" stroke="currentColor" stroke-width="3"></path>
            </svg>
            <div class="relative z-10 flex flex-col items-center gap-3 bg-surface-container p-6 rounded-md border border-outline">
              <span class="material-symbols-outlined text-[36px] text-safety-orange" aria-hidden="true">location_on</span>
              <div class="flex flex-col gap-1">
                <span data-design-text-token="title-md" class="font-body text-title-md text-on-surface">Karten-Platzhalter: Billbrookdeich 60</span>
                <span data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">22113 Hamburg-Billbrook (statische Ansicht ohne Tracking)</span>
              </div>
              <a href="https://www.google.com/maps/search/?api=1&amp;query=Billbrookdeich+60+22113+Hamburg" target="_blank" rel="noopener noreferrer" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" class="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-sm bg-graphite text-on-graphite hover:bg-graphite-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-graphite transition-colors duration-state-change ease-state-change">
                <span class="material-symbols-outlined text-[20px]" aria-hidden="true">directions</span>
                <span data-design-text-token="label-lg" class="font-label text-label-lg">Route planen</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. TERMIN ANFRAGEN (Contact Form + Phone Callout) -->
    <section id="termin-anfragen" class="py-section-lg bg-surface">
      <div class="max-w-[1200px] mx-auto px-6 grid grid-cols-12 gap-10 items-start">
        <div class="col-span-7 flex flex-col gap-6">
          <div class="flex flex-col gap-2">
            <h2 data-design-text-token="headline-lg" class="font-headline text-headline-lg text-on-surface">
              Termin anfragen
            </h2>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">
              Schildern Sie uns kurz Ihr Anliegen – wir melden uns zeitnah telefonisch oder per E-Mail zur Terminbestätigung.
            </p>
          </div>

          <form id="termin-form" class="flex flex-col gap-5 p-6 rounded-md bg-surface-container border border-outline">
            <div class="grid grid-cols-2 gap-4">
              <label data-component-id="input-field-text" data-component-type="input-field" data-component-variant="text" class="flex flex-col gap-2">
                <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">Name *</span>
                <input type="text" name="name" required placeholder="Vor- und Nachname" class="min-h-[48px] w-full px-4 py-3 rounded-sm bg-surface-container text-on-surface-container font-body text-body-md border border-outline-strong placeholder:text-on-surface-muted focus:border-graphite focus:ring-2 focus:ring-graphite/20 focus:outline-none">
              </label>

              <label data-component-id="input-field-tel" data-component-type="input-field" data-component-variant="text" class="flex flex-col gap-2">
                <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">Telefon *</span>
                <input type="tel" name="telefon" inputmode="tel" required placeholder="040 ..." class="min-h-[48px] w-full px-4 py-3 rounded-sm bg-surface-container text-on-surface-container font-body text-body-md border border-outline-strong placeholder:text-on-surface-muted focus:border-graphite focus:ring-2 focus:ring-graphite/20 focus:outline-none">
              </label>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <label class="flex flex-col gap-2">
                <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">E-Mail</span>
                <input type="email" name="email" inputmode="email" placeholder="name@beispiel.de" class="min-h-[48px] w-full px-4 py-3 rounded-sm bg-surface-container text-on-surface-container font-body text-body-md border border-outline-strong placeholder:text-on-surface-muted focus:border-graphite focus:ring-2 focus:ring-graphite/20 focus:outline-none">
              </label>

              <label class="flex flex-col gap-2">
                <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">Fahrzeug (Marke, Modell, Baujahr)</span>
                <input type="text" name="fahrzeug" placeholder="z. B. VW Golf 7, 2016" class="min-h-[48px] w-full px-4 py-3 rounded-sm bg-surface-container text-on-surface-container font-body text-body-md border border-outline-strong placeholder:text-on-surface-muted focus:border-graphite focus:ring-2 focus:ring-graphite/20 focus:outline-none">
              </label>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <label class="flex flex-col gap-2">
                <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">Kennzeichen (optional)</span>
                <input type="text" name="kennzeichen" placeholder="z. B. HH AB 1234" class="min-h-[48px] w-full px-4 py-3 rounded-sm bg-surface-container text-on-surface-container font-body text-body-md border border-outline-strong placeholder:text-on-surface-muted focus:border-graphite focus:ring-2 focus:ring-graphite/20 focus:outline-none">
              </label>

              <label class="flex flex-col gap-2">
                <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">Wunschtermin (optional)</span>
                <input type="text" name="wunschtermin" placeholder="z. B. Donnerstag vormittags" class="min-h-[48px] w-full px-4 py-3 rounded-sm bg-surface-container text-on-surface-container font-body text-body-md border border-outline-strong placeholder:text-on-surface-muted focus:border-graphite focus:ring-2 focus:ring-graphite/20 focus:outline-none">
              </label>
            </div>

            <label class="flex flex-col gap-2">
              <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">Was soll gemacht werden? *</span>
              <textarea name="anliegen" rows="4" required placeholder="Kurze Beschreibung (z. B. Inspektion fällig, Bremsen quietschen, HU/AU-Vorbereitung)" class="w-full px-4 py-3 rounded-sm bg-surface-container text-on-surface-container font-body text-body-md border border-outline-strong placeholder:text-on-surface-muted focus:border-graphite focus:ring-2 focus:ring-graphite/20 focus:outline-none"></textarea>
            </label>

            <label class="flex items-start gap-3 min-h-[48px] py-1 cursor-pointer">
              <input type="checkbox" name="datenschutz" required class="mt-1 w-5 h-5 rounded-sm border-outline-strong text-graphite focus:ring-graphite">
              <span data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">
                Ich habe die <a href="#datenschutz" class="underline text-on-surface hover:text-safety-orange-hover">Datenschutzerklärung</a> gelesen und stimme der Verarbeitung meiner Daten zu.
              </span>
            </label>

            <button type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" class="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-sm bg-safety-orange text-on-safety-orange hover:bg-safety-orange-hover hover:text-on-safety-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-graphite transition-colors duration-state-change ease-state-change w-full sm:w-auto self-start">
              <span data-design-text-token="label-lg" class="font-label text-label-lg">Anfrage senden</span>
            </button>

            <div id="form-feedback" class="hidden p-4 rounded-sm bg-success text-on-success font-body text-body-md" role="status">
              Vielen Dank! Ihre Terminanfrage wurde entgegengenommen. Wir melden uns kurzfristig bei Ihnen.
            </div>
          </form>
        </div>

        <!-- Phone Callout next to form -->
        <aside class="col-span-5 flex flex-col gap-6 p-8 rounded-md bg-graphite text-on-graphite border border-outline-dark">
          <div class="flex flex-col gap-2">
            <span data-design-text-token="label-md" class="font-label text-label-md text-safety-orange uppercase">Direkter Draht</span>
            <h3 data-design-text-token="headline-md" class="font-headline text-headline-md text-on-graphite">
              Schneller geht&#39;s telefonisch
            </h3>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-graphite-muted text-pretty">
              Rufen Sie direkt in der Werkstatt an – so können wir offene Fragen und den passenden Termin sofort klären.
            </p>
          </div>

          <a href="tel:+494089728599" class="inline-flex items-center justify-center gap-3 min-h-[56px] px-6 py-4 rounded-sm bg-safety-orange text-on-safety-orange hover:bg-safety-orange-hover hover:text-on-safety-orange-hover transition-colors duration-state-change ease-state-change">
            <span class="material-symbols-outlined text-[24px]" aria-hidden="true">call</span>
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">040 89 72 85 99</span>
          </a>

          <div class="pt-4 border-t border-outline-dark flex flex-col gap-1">
            <span data-design-text-token="label-md" class="font-label text-label-md text-on-graphite">Erreichbarkeit</span>
            <span data-design-text-token="body-md" class="font-body text-body-md text-on-graphite-muted">Montag bis Samstag, 08:00 – 18:00 Uhr</span>
          </div>
        </aside>
      </div>
    </section>

  </main>

  <!-- 10. FOOTER -->
  <footer class="bg-graphite text-on-graphite border-t border-outline-dark py-12">
    <div class="max-w-[1200px] mx-auto px-6 grid grid-cols-12 gap-8 items-start">
      <div class="col-span-5 flex flex-col gap-2">
        <span data-design-text-token="title-lg" class="font-title text-title-lg text-on-graphite">Kfz-Werkstatt Janusz Kotlowski</span>
        <p data-design-text-token="body-md" class="font-body text-body-md text-on-graphite-muted">
          Billbrookdeich 60, 22113 Hamburg
        </p>
      </div>

      <div class="col-span-4 flex flex-col gap-2">
        <span data-design-text-token="label-md" class="font-label text-label-md text-on-graphite">Kontakt &amp; Zeiten</span>
        <a href="tel:+494089728599" class="font-body text-body-md text-on-graphite-muted hover:text-on-graphite tabular-nums">Tel.: 040 89 72 85 99</a>
        <p data-design-text-token="body-md" class="font-body text-body-md text-on-graphite-muted">Mo–Sa 08:00–18:00 Uhr · So geschlossen</p>
      </div>

      <div class="col-span-3 flex flex-col gap-2 items-start sm:items-end">
        <a id="impressum" href="#impressum" class="min-h-[48px] inline-flex items-center font-body text-body-md text-on-graphite-muted hover:text-on-graphite underline">Impressum</a>
        <a id="datenschutz" href="#datenschutz" class="min-h-[48px] inline-flex items-center font-body text-body-md text-on-graphite-muted hover:text-on-graphite underline">Datenschutz</a>
      </div>
    </div>
  </footer>

  <script>
    (function () {
      var form = document.getElementById('termin-form');
      var feedback = document.getElementById('form-feedback');
      if (form && feedback) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          feedback.classList.remove('hidden');
          form.reset();
        });
      }
    })();
  </script>


</body></html>

<!-- Kfz-Werkstatt Kotlowski — Mobil (390px) -->
<!DOCTYPE html><html lang="de" class="scroll-smooth"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kfz-Werkstatt Janusz Kotlowski — Hamburg-Billbrook (Mobil)</title>
  <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
  <script id="tailwind-config">/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'graphite': '#1F2328',
        'on-graphite': '#FFFFFF',
        'on-graphite-muted': '#C3C6CD',
        'graphite-elevated': '#2D3136',
        'on-graphite-elevated': '#FFFFFF',
        'safety-orange': '#F26B1D',
        'on-safety-orange': '#181C21',
        'safety-orange-hover': '#C95100',
        'on-safety-orange-hover': '#FFFFFF',
        'safety-orange-tint': '#FFEDE6',
        'on-safety-orange-tint': '#571F00',
        'surface': '#F5F6F7',
        'on-surface': '#1F2328',
        'on-surface-muted': '#454748',
        'surface-container': '#FFFFFF',
        'on-surface-container': '#1F2328',
        'surface-container-alt': '#E8EAED',
        'on-surface-container-alt': '#1F2328',
        'outline': '#C5C7C8',
        'outline-strong': '#74777D',
        'outline-dark': '#43474D',
        'star-amber': '#B45309',
        'on-star-amber': '#FFFFFF',
        'success': '#15803D',
        'on-success': '#FFFFFF',
        'error': '#B91C1C',
        'on-error': '#FFFFFF',
      },
      borderRadius: {
        'sm': '4px',
        'DEFAULT': '6px',
        'md': '8px',
        'lg': '12px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section-sm': '48px',
        'section-lg': '72px',
        'page-margin': '16px',
      },
      fontFamily: {
        'display': ['"Barlow Condensed"', 'sans-serif'],
        'headline': ['"Barlow Condensed"', 'sans-serif'],
        'title': ['"Barlow Condensed"', 'sans-serif'],
        'body': ['"Inter"', 'sans-serif'],
        'label': ['"Inter"', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['48px', { lineHeight: '52px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'display-lg-mobile': ['32px', { lineHeight: '36px', letterSpacing: '-0.25px', fontWeight: '700' }],
        'headline-lg': ['36px', { lineHeight: '40px', letterSpacing: '-0.25px', fontWeight: '700' }],
        'headline-lg-mobile': ['28px', { lineHeight: '32px', letterSpacing: '0px', fontWeight: '700' }],
        'headline-md': ['26px', { lineHeight: '32px', letterSpacing: '0px', fontWeight: '600' }],
        'title-lg': ['22px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '600' }],
        'title-md': ['18px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['16px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '600' }],
        'label-md': ['14px', { lineHeight: '20px', letterSpacing: '0.25px', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.25px', fontWeight: '500' }],
      },
      transitionDuration: {
        'state-change': '150ms',
        'accordion-toggle': '200ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'accordion-toggle': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'accordion-toggle': 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
};
if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;
</script>
  <!-- Hinweis für Nuxt-3-Produktivbetrieb: Schriften lokal via @fontsource selbst hosten (kein Google Fonts CDN) -->
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=block" rel="stylesheet">
  <style>
    .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, .material-icons {
      display: inline-block; width: 1em; height: 1em; line-height: 1 !important;
      box-sizing: content-box; overflow: hidden; white-space: nowrap; direction: ltr; vertical-align: middle;
    }
    details summary::-webkit-details-marker { display: none; }
    details[open] .accordion-chevron { transform: rotate(180deg); }
  </style>
</head>
<body class="bg-surface text-on-surface font-body antialiased min-h-[884px] flex flex-col pb-20" data-stitch-vh="min-h-[884px]===min-h-screen">

  <!-- 1. COMPACT MOBILE HEADER (fixed/sticky) -->
  <header class="sticky top-0 z-40 bg-graphite text-on-graphite border-b border-outline-dark">
    <div class="px-4 py-2.5 flex items-center justify-between gap-2">
      <a href="#top" class="flex items-center gap-2.5 min-h-[48px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-safety-orange rounded-sm">
        <span class="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-safety-orange text-on-safety-orange shrink-0">
          <span class="material-symbols-outlined text-[20px]" aria-hidden="true">build</span>
        </span>
        <div class="flex flex-col">
          <span data-design-text-token="title-md" class="font-title text-title-md text-on-graphite leading-tight">Kfz-Werkstatt Kotlowski</span>
          <span data-design-text-token="label-sm" class="font-label text-label-sm text-on-graphite-muted">Billbrook</span>
        </div>
      </a>

      <div class="flex items-center gap-2 shrink-0">
        <a href="tel:+494089728599" aria-label="040 89 72 85 99 anrufen" class="inline-flex items-center justify-center min-w-[48px] min-h-[48px] px-3 rounded-sm bg-graphite-elevated text-on-graphite-elevated border border-outline-dark hover:bg-surface-container hover:text-on-surface-container transition-colors duration-state-change ease-state-change">
          <span class="material-symbols-outlined text-[20px]" aria-hidden="true">call</span>
        </a>
        <a href="#termin-anfragen" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" class="inline-flex items-center justify-center min-h-[48px] px-3.5 py-2 rounded-sm bg-safety-orange text-on-safety-orange hover:bg-safety-orange-hover hover:text-on-safety-orange-hover transition-colors duration-state-change ease-state-change">
          <span data-design-text-token="label-md" class="font-label text-label-md">Termin</span>
        </a>
      </div>
    </div>
  </header>

  <main id="top" class="flex-1">

    <!-- 2. HERO (Mobile-first, stacked) -->
    <section class="bg-graphite text-on-graphite px-4 py-8 border-b border-outline-dark">
      <div class="flex flex-col gap-5">
        <h1 data-design-text-token="display-lg-mobile" class="font-display text-display-lg-mobile text-on-graphite text-balance">
          Ihre Kfz-Werkstatt in Hamburg-Billbrook
        </h1>
        <p data-design-text-token="body-md" class="font-body text-body-md text-on-graphite-muted text-pretty">
          Inspektion, Reparatur und Wartung für alle Marken – ehrlich, schnell und zu fairen Preisen. Montag bis Samstag für Sie da.
        </p>

        <div class="flex flex-col gap-3">
          <a href="tel:+494089728599" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" class="inline-flex items-center justify-center gap-2 min-h-[48px] w-full px-5 py-3 rounded-sm bg-safety-orange text-on-safety-orange hover:bg-safety-orange-hover hover:text-on-safety-orange-hover transition-colors duration-state-change ease-state-change">
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">call</span>
            <span data-design-text-token="label-lg" class="font-label text-label-lg">Jetzt anrufen</span>
          </a>
          <a href="#termin-anfragen" data-component-id="button-secondary-dark" data-component-type="button" data-component-variant="secondary" class="inline-flex items-center justify-center gap-2 min-h-[48px] w-full px-5 py-3 rounded-sm bg-graphite-elevated text-on-graphite-elevated border border-outline-dark hover:bg-surface-container hover:text-on-surface-container transition-colors duration-state-change ease-state-change">
            <span data-design-text-token="label-lg" class="font-label text-label-lg">Termin anfragen</span>
          </a>
        </div>

        <p data-design-text-token="label-md" class="font-label text-label-md text-on-graphite pt-2 border-t border-outline-dark flex items-start gap-2">
          <span class="text-safety-orange shrink-0" aria-hidden="true">★</span>
          <span>4,4 bei Google · über 140 Bewertungen · Mo–Sa 8–18 Uhr</span>
        </p>

        <!-- Photo Placeholder: Werkstatt -->
        <div class="aspect-[16/10] w-full rounded-md bg-graphite-elevated border border-outline-dark flex flex-col items-center justify-center gap-2 p-4 text-center">
          <span class="material-symbols-outlined text-[32px] text-on-graphite-muted" aria-hidden="true">photo_camera</span>
          <span data-design-text-token="title-md" class="font-body text-title-md text-on-graphite">Foto: Werkstatt</span>
          <span data-design-text-token="body-md" class="font-body text-body-md text-on-graphite-muted">
            Hebebühne &amp; Arbeitsbereich am Billbrookdeich 60
          </span>
        </div>
      </div>
    </section>

    <!-- 3. LEISTUNGEN (1 column on mobile) -->
    <section id="leistungen" class="px-4 py-section-sm bg-surface">
      <div class="flex flex-col gap-6">
        <div class="flex flex-col gap-2">
          <h2 data-design-text-token="headline-lg-mobile" class="font-headline text-headline-lg-mobile text-on-surface">
            Unsere Leistungen
          </h2>
          <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted text-pretty">
            Wartung und Reparatur für alle Marken – nach Herstellervorgaben und mit klaren Preisen.
          </p>
        </div>

        <div class="grid grid-cols-1 gap-4">
          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="flex items-start gap-4 p-4 rounded-md bg-surface-container text-on-surface-container border border-outline">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint shrink-0">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">fact_check</span>
            </div>
            <div class="flex flex-col gap-1">
              <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Inspektion &amp; Wartung</h3>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Regelmäßige Durchsicht nach Herstellervorgabe inklusive Serviceheft-Eintrag.</p>
            </div>
          </article>

          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="flex items-start gap-4 p-4 rounded-md bg-surface-container text-on-surface-container border border-outline">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint shrink-0">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">album</span>
            </div>
            <div class="flex flex-col gap-1">
              <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Bremsen</h3>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Prüfung und Austausch von Bremsscheiben, Belägen und Bremsflüssigkeit.</p>
            </div>
          </article>

          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="flex items-start gap-4 p-4 rounded-md bg-surface-container text-on-surface-container border border-outline">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint shrink-0">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">oil_barrel</span>
            </div>
            <div class="flex flex-col gap-1">
              <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Ölwechsel</h3>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Schneller Öl- und Filterwechsel mit freigegebenen Markenölen.</p>
            </div>
          </article>

          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="flex items-start gap-4 p-4 rounded-md bg-surface-container text-on-surface-container border border-outline">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint shrink-0">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">troubleshoot</span>
            </div>
            <div class="flex flex-col gap-1">
              <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Fehlerdiagnose</h3>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Fehlerspeicher auslesen und Ursachen bei Warnleuchten gezielt finden.</p>
            </div>
          </article>

          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="flex items-start gap-4 p-4 rounded-md bg-surface-container text-on-surface-container border border-outline">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint shrink-0">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">air</span>
            </div>
            <div class="flex flex-col gap-1">
              <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Auspuff &amp; Abgasanlage</h3>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Reparatur und Tausch von Endschalldämpfern, Rohren und Katalysatoren.</p>
            </div>
          </article>

          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="flex items-start gap-4 p-4 rounded-md bg-surface-container text-on-surface-container border border-outline">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint shrink-0">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">settings</span>
            </div>
            <div class="flex flex-col gap-1">
              <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Kupplung &amp; Getriebe</h3>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Instandsetzung und Wechsel von Kupplung, Zweimassenschwungrad und Getriebe.</p>
            </div>
          </article>

          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="flex items-start gap-4 p-4 rounded-md bg-surface-container text-on-surface-container border border-outline">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint shrink-0">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">ac_unit</span>
            </div>
            <div class="flex flex-col gap-1">
              <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Klimaservice</h3>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Dichtheitsprüfung, Desinfektion und Auffüllen des Kältemittels.</p>
            </div>
          </article>

          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="flex items-start gap-4 p-4 rounded-md bg-surface-container text-on-surface-container border border-outline">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint shrink-0">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">verified</span>
            </div>
            <div class="flex flex-col gap-1">
              <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">HU/AU-Vorbereitung</h3>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Gründlicher Vorab-Check und Beseitigung von Mängeln vor der Hauptuntersuchung.</p>
            </div>
          </article>

          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="flex items-start gap-4 p-4 rounded-md bg-surface-container text-on-surface-container border border-outline">
            <div class="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-safety-orange-tint text-on-safety-orange-tint shrink-0">
              <span class="material-symbols-outlined text-[24px]" aria-hidden="true">tire_repair</span>
            </div>
            <div class="flex flex-col gap-1">
              <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Reifenservice</h3>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Saisonaler Räderwechsel, Auswuchten und Montage neuer Reifen.</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 4. WARUM WIR -->
    <section id="warum-wir" class="px-4 py-section-sm bg-surface-container border-y border-outline">
      <div class="flex flex-col gap-6">
        <div class="flex flex-col gap-2">
          <h2 data-design-text-token="headline-lg-mobile" class="font-headline text-headline-lg-mobile text-on-surface-container">
            Warum wir
          </h2>
          <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">
            Inhabergeführt im Hamburger Osten – für Billbrook, Billstedt, Rothenburgsort, Hamm und Horn.
          </p>
        </div>

        <div class="grid grid-cols-1 gap-4">
          <div class="flex items-start gap-4 p-4 rounded-md bg-surface border border-outline">
            <span class="material-symbols-outlined text-[24px] text-on-safety-orange-tint bg-safety-orange-tint p-2.5 rounded-sm shrink-0" aria-hidden="true">directions_car</span>
            <div class="flex flex-col gap-1">
              <h3 data-design-text-token="title-md" class="font-body text-title-md text-on-surface">Alle Marken</h3>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Als freie Werkstatt betreuen wir alle gängigen Pkw- und Transportermarken.</p>
            </div>
          </div>

          <div class="flex items-start gap-4 p-4 rounded-md bg-surface border border-outline">
            <span class="material-symbols-outlined text-[24px] text-on-safety-orange-tint bg-safety-orange-tint p-2.5 rounded-sm shrink-0" aria-hidden="true">handshake</span>
            <div class="flex flex-col gap-1">
              <h3 data-design-text-token="title-md" class="font-body text-title-md text-on-surface">Ehrliche Beratung</h3>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Es wird nur repariert, was wirklich nötig ist – mit klaren Preisen vorab.</p>
            </div>
          </div>

          <div class="flex items-start gap-4 p-4 rounded-md bg-surface border border-outline">
            <span class="material-symbols-outlined text-[24px] text-on-safety-orange-tint bg-safety-orange-tint p-2.5 rounded-sm shrink-0" aria-hidden="true">person</span>
            <div class="flex flex-col gap-1">
              <h3 data-design-text-token="title-md" class="font-body text-title-md text-on-surface">Feste Ansprechperson</h3>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Sie sprechen direkt mit Janusz Kotlowski – persönlich statt Callcenter.</p>
            </div>
          </div>

          <div class="flex items-start gap-4 p-4 rounded-md bg-surface border border-outline">
            <span class="material-symbols-outlined text-[24px] text-on-safety-orange-tint bg-safety-orange-tint p-2.5 rounded-sm shrink-0" aria-hidden="true">schedule</span>
            <div class="flex flex-col gap-1">
              <h3 data-design-text-token="title-md" class="font-body text-title-md text-on-surface">Auch samstags geöffnet</h3>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Montag bis Samstag von 08:00 bis 18:00 Uhr für Sie erreichbar.</p>
            </div>
          </div>
        </div>

        <div class="aspect-[4/3] w-full rounded-md bg-surface-container-alt border border-outline flex flex-col items-center justify-center gap-2 p-4 text-center">
          <span class="material-symbols-outlined text-[32px] text-on-surface-muted" aria-hidden="true">photo_camera</span>
          <span data-design-text-token="title-md" class="font-body text-title-md text-on-surface">Foto: Inhaber</span>
          <span data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Janusz Kotlowski bei der Arbeit am Fahrzeug</span>
        </div>
      </div>
    </section>

    <!-- 5. SO LÄUFT'S AB -->
    <section id="ablauf" class="px-4 py-section-sm bg-surface">
      <div class="flex flex-col gap-6">
        <h2 data-design-text-token="headline-lg-mobile" class="font-headline text-headline-lg-mobile text-on-surface">
          So läuft&#39;s ab
        </h2>

        <ol class="flex flex-col gap-4">
          <li class="flex items-start gap-4 p-4 rounded-md bg-surface-container border border-outline">
            <span data-design-text-token="headline-md" class="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-graphite text-on-graphite font-headline text-headline-md shrink-0 tabular-nums">1</span>
            <div class="flex flex-col gap-1">
              <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Termin anfragen</h3>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Kurz anrufen oder das Anfrageformular ausfüllen.</p>
            </div>
          </li>

          <li class="flex items-start gap-4 p-4 rounded-md bg-surface-container border border-outline">
            <span data-design-text-token="headline-md" class="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-graphite text-on-graphite font-headline text-headline-md shrink-0 tabular-nums">2</span>
            <div class="flex flex-col gap-1">
              <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Fahrzeug bringen</h3>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Wagen zum Billbrookdeich 60 bringen und Umfang besprechen.</p>
            </div>
          </li>

          <li class="flex items-start gap-4 p-4 rounded-md bg-surface-container border border-outline">
            <span data-design-text-token="headline-md" class="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-safety-orange text-on-safety-orange font-headline text-headline-md shrink-0 tabular-nums">3</span>
            <div class="flex flex-col gap-1">
              <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface-container">Abholen</h3>
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Nach unserem Anruf zuverlässig repariert abholen.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- 6. BEWERTUNGEN -->
    <section id="bewertungen" class="px-4 py-section-sm bg-surface-container border-y border-outline">
      <div class="flex flex-col gap-6">
        <div class="flex flex-col gap-1">
          <h2 data-design-text-token="headline-lg-mobile" class="font-headline text-headline-lg-mobile text-on-surface-container">
            Bewertungen
          </h2>
          <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">
            ★ 4,4 bei Google · über 140 Bewertungen
          </p>
        </div>

        <div class="flex flex-col gap-4">
          <article data-component-id="card-review" data-component-type="card" data-component-variant="outlined" class="flex flex-col gap-3 p-4 rounded-md bg-surface text-on-surface border border-outline">
            <div class="flex items-center gap-1 text-star-amber" aria-label="5 von 5 Sternen">
              <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
              <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
              <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
              <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
              <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
            </div>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted italic">
              [Platzhalter für echte Google-Bewertung #1]
            </p>
            <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">M. K.</span>
          </article>

          <article data-component-id="card-review" data-component-type="card" data-component-variant="outlined" class="flex flex-col gap-3 p-4 rounded-md bg-surface text-on-surface border border-outline">
            <div class="flex items-center gap-1 text-star-amber" aria-label="5 von 5 Sternen">
              <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
              <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
              <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
              <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
              <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
            </div>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted italic">
              [Platzhalter für echte Google-Bewertung #2]
            </p>
            <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">S. B.</span>
          </article>

          <article data-component-id="card-review" data-component-type="card" data-component-variant="outlined" class="flex flex-col gap-3 p-4 rounded-md bg-surface text-on-surface border border-outline">
            <div class="flex items-center gap-1 text-star-amber" aria-label="4 von 5 Sternen">
              <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
              <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
              <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
              <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">star</span>
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">star</span>
            </div>
            <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted italic">
              [Platzhalter für echte Google-Bewertung #3]
            </p>
            <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">T. H.</span>
          </article>
        </div>

        <a href="https://www.google.com/search?q=Kfz-Werkstatt+Janusz+Kotlowski+Hamburg" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 min-h-[48px] w-full px-4 py-3 rounded-sm bg-surface text-on-surface border border-outline-strong hover:bg-graphite hover:text-on-graphite transition-colors duration-state-change ease-state-change">
          <span data-design-text-token="label-lg" class="font-label text-label-lg">Alle Bewertungen bei Google ansehen</span>
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">open_in_new</span>
        </a>
      </div>
    </section>

    <!-- 7. FAQ -->
    <section id="faq" class="px-4 py-section-sm bg-surface">
      <div class="flex flex-col gap-6">
        <h2 data-design-text-token="headline-lg-mobile" class="font-headline text-headline-lg-mobile text-on-surface">
          Häufige Fragen
        </h2>

        <div data-component-id="accordion-group" data-component-type="accordion" data-component-variant="group" class="flex flex-col gap-3">
          <details class="rounded-md bg-surface-container text-on-surface-container border border-outline" open>
            <summary class="flex items-center justify-between gap-3 min-h-[52px] px-4 py-3 cursor-pointer list-none select-none">
              <span data-design-text-token="title-md" class="font-body text-title-md text-on-surface-container">Brauche ich vorab einen Termin?</span>
              <span class="material-symbols-outlined accordion-chevron text-[24px] text-on-surface-muted shrink-0 transition-transform duration-accordion-toggle ease-accordion-toggle" aria-hidden="true">expand_more</span>
            </summary>
            <div class="px-4 pb-4 pt-2 border-t border-outline">
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Für Inspektionen und geplante Reparaturen bitten wir um einen Termin. Bei akuten Pannen rufen Sie einfach direkt an.</p>
            </div>
          </details>

          <details class="rounded-md bg-surface-container text-on-surface-container border border-outline">
            <summary class="flex items-center justify-between gap-3 min-h-[52px] px-4 py-3 cursor-pointer list-none select-none">
              <span data-design-text-token="title-md" class="font-body text-title-md text-on-surface-container">Reparieren Sie alle Automarken?</span>
              <span class="material-symbols-outlined accordion-chevron text-[24px] text-on-surface-muted shrink-0 transition-transform duration-accordion-toggle ease-accordion-toggle" aria-hidden="true">expand_more</span>
            </summary>
            <div class="px-4 pb-4 pt-2 border-t border-outline">
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Ja, als freie Werkstatt betreuen wir Pkw und Transporter aller Marken und Baujahre.</p>
            </div>
          </details>

          <details class="rounded-md bg-surface-container text-on-surface-container border border-outline">
            <summary class="flex items-center justify-between gap-3 min-h-[52px] px-4 py-3 cursor-pointer list-none select-none">
              <span data-design-text-token="title-md" class="font-body text-title-md text-on-surface-container">Bleibt die Herstellergarantie erhalten?</span>
              <span class="material-symbols-outlined accordion-chevron text-[24px] text-on-surface-muted shrink-0 transition-transform duration-accordion-toggle ease-accordion-toggle" aria-hidden="true">expand_more</span>
            </summary>
            <div class="px-4 pb-4 pt-2 border-t border-outline">
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Ja, wir arbeiten nach Herstellervorgabe mit Ersatzteilen in Erstausrüsterqualität.</p>
            </div>
          </details>

          <details class="rounded-md bg-surface-container text-on-surface-container border border-outline">
            <summary class="flex items-center justify-between gap-3 min-h-[52px] px-4 py-3 cursor-pointer list-none select-none">
              <span data-design-text-token="title-md" class="font-body text-title-md text-on-surface-container">Bekomme ich vorab einen Kostenvoranschlag?</span>
              <span class="material-symbols-outlined accordion-chevron text-[24px] text-on-surface-muted shrink-0 transition-transform duration-accordion-toggle ease-accordion-toggle" aria-hidden="true">expand_more</span>
            </summary>
            <div class="px-4 pb-4 pt-2 border-t border-outline">
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Ja, nach der Prüfung nennen wir Ihnen die voraussichtlichen Kosten und sprechen Zusatzarbeiten vorher ab.</p>
            </div>
          </details>

          <details class="rounded-md bg-surface-container text-on-surface-container border border-outline">
            <summary class="flex items-center justify-between gap-3 min-h-[52px] px-4 py-3 cursor-pointer list-none select-none">
              <span data-design-text-token="title-md" class="font-body text-title-md text-on-surface-container">Haben Sie auch samstags geöffnet?</span>
              <span class="material-symbols-outlined accordion-chevron text-[24px] text-on-surface-muted shrink-0 transition-transform duration-accordion-toggle ease-accordion-toggle" aria-hidden="true">expand_more</span>
            </summary>
            <div class="px-4 pb-4 pt-2 border-t border-outline">
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Ja, montags bis samstags von 08:00 bis 18:00 Uhr. Sonntags geschlossen.</p>
            </div>
          </details>

          <details class="rounded-md bg-surface-container text-on-surface-container border border-outline">
            <summary class="flex items-center justify-between gap-3 min-h-[52px] px-4 py-3 cursor-pointer list-none select-none">
              <span data-design-text-token="title-md" class="font-body text-title-md text-on-surface-container">Wo finde ich Sie?</span>
              <span class="material-symbols-outlined accordion-chevron text-[24px] text-on-surface-muted shrink-0 transition-transform duration-accordion-toggle ease-accordion-toggle" aria-hidden="true">expand_more</span>
            </summary>
            <div class="px-4 pb-4 pt-2 border-t border-outline">
              <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Am Billbrookdeich 60 in 22113 Hamburg-Billbrook, schnell erreichbar aus Billstedt, Rothenburgsort, Hamm und Horn.</p>
            </div>
          </details>
        </div>
      </div>
    </section>

    <!-- 8. ANFAHRT & ÖFFNUNGSZEITEN -->
    <section id="anfahrt" class="px-4 py-section-sm bg-surface-container border-y border-outline">
      <div class="flex flex-col gap-6">
        <h2 data-design-text-token="headline-lg-mobile" class="font-headline text-headline-lg-mobile text-on-surface-container">
          Anfahrt &amp; Öffnungszeiten
        </h2>

        <div class="flex flex-col gap-2">
          <h3 data-design-text-token="title-md" class="font-body text-title-md text-on-surface-container">Adresse</h3>
          <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface">
            Kfz-Werkstatt Janusz Kotlowski<br>
            Billbrookdeich 60, 22113 Hamburg
          </p>
        </div>

        <table class="w-full text-left border-collapse">
          <tbody class="divide-y divide-outline">
            <tr>
              <td data-design-text-token="body-md" class="py-2.5 font-body text-body-md text-on-surface">Mo – Sa</td>
              <td data-design-text-token="label-lg" class="py-2.5 font-label text-label-lg text-on-surface text-right tabular-nums">08:00 – 18:00 Uhr</td>
            </tr>
            <tr>
              <td data-design-text-token="body-md" class="py-2.5 font-body text-body-md text-on-surface-muted">Sonntag</td>
              <td data-design-text-token="body-md" class="py-2.5 font-body text-body-md text-on-surface-muted text-right">Geschlossen</td>
            </tr>
          </tbody>
        </table>

        <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">
          Im Gewerbegebiet Billbrook – wenige Minuten aus Billstedt, Rothenburgsort, Hamm und Horn.
        </p>

        <!-- Static map placeholder -->
        <div class="rounded-md bg-surface-container-alt border border-outline p-5 flex flex-col items-center text-center gap-3">
          <span class="material-symbols-outlined text-[32px] text-safety-orange" aria-hidden="true">location_on</span>
          <span data-design-text-token="title-md" class="font-body text-title-md text-on-surface">Karten-Platzhalter: Billbrookdeich 60</span>
          <span data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">Statische Ansicht ohne Tracking</span>
          <a href="https://www.google.com/maps/search/?api=1&amp;query=Billbrookdeich+60+22113+Hamburg" target="_blank" rel="noopener noreferrer" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" class="inline-flex items-center justify-center gap-2 min-h-[48px] w-full px-5 py-3 rounded-sm bg-graphite text-on-graphite hover:bg-graphite-elevated transition-colors duration-state-change ease-state-change">
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">directions</span>
            <span data-design-text-token="label-lg" class="font-label text-label-lg">Route planen</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 9. TERMIN ANFRAGEN -->
    <section id="termin-anfragen" class="px-4 py-section-sm bg-surface">
      <div class="flex flex-col gap-6">
        <div class="flex flex-col gap-2">
          <h2 data-design-text-token="headline-lg-mobile" class="font-headline text-headline-lg-mobile text-on-surface">
            Termin anfragen
          </h2>
          <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">
            Schreiben Sie uns Ihr Anliegen oder rufen Sie direkt an.
          </p>
        </div>

        <!-- Phone callout -->
        <aside class="p-5 rounded-md bg-graphite text-on-graphite border border-outline-dark flex flex-col gap-3">
          <h3 data-design-text-token="headline-md" class="font-headline text-headline-md text-on-graphite">
            Schneller geht&#39;s telefonisch
          </h3>
          <a href="tel:+494089728599" class="inline-flex items-center justify-center gap-2 min-h-[48px] w-full px-4 py-3 rounded-sm bg-safety-orange text-on-safety-orange hover:bg-safety-orange-hover hover:text-on-safety-orange-hover transition-colors duration-state-change ease-state-change">
            <span class="material-symbols-outlined text-[22px]" aria-hidden="true">call</span>
            <span data-design-text-token="title-lg" class="font-title text-title-lg tabular-nums">040 89 72 85 99</span>
          </a>
        </aside>

        <form id="termin-form-mobile" class="flex flex-col gap-4 p-4 rounded-md bg-surface-container border border-outline">
          <label class="flex flex-col gap-1.5">
            <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">Name *</span>
            <input type="text" name="name" required placeholder="Vor- und Nachname" class="min-h-[48px] w-full px-3.5 py-2.5 rounded-sm bg-surface-container text-on-surface-container font-body text-body-md border border-outline-strong placeholder:text-on-surface-muted focus:border-graphite focus:ring-2 focus:ring-graphite/20 focus:outline-none">
          </label>

          <label class="flex flex-col gap-1.5">
            <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">Telefon *</span>
            <input type="tel" name="telefon" inputmode="tel" required placeholder="040 ..." class="min-h-[48px] w-full px-3.5 py-2.5 rounded-sm bg-surface-container text-on-surface-container font-body text-body-md border border-outline-strong placeholder:text-on-surface-muted focus:border-graphite focus:ring-2 focus:ring-graphite/20 focus:outline-none">
          </label>

          <label class="flex flex-col gap-1.5">
            <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">E-Mail</span>
            <input type="email" name="email" inputmode="email" placeholder="name@beispiel.de" class="min-h-[48px] w-full px-3.5 py-2.5 rounded-sm bg-surface-container text-on-surface-container font-body text-body-md border border-outline-strong placeholder:text-on-surface-muted focus:border-graphite focus:ring-2 focus:ring-graphite/20 focus:outline-none">
          </label>

          <label class="flex flex-col gap-1.5">
            <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">Fahrzeug (Marke, Modell, Baujahr)</span>
            <input type="text" name="fahrzeug" placeholder="z. B. VW Golf 7, 2016" class="min-h-[48px] w-full px-3.5 py-2.5 rounded-sm bg-surface-container text-on-surface-container font-body text-body-md border border-outline-strong placeholder:text-on-surface-muted focus:border-graphite focus:ring-2 focus:ring-graphite/20 focus:outline-none">
          </label>

          <label class="flex flex-col gap-1.5">
            <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">Kennzeichen (optional)</span>
            <input type="text" name="kennzeichen" placeholder="z. B. HH AB 1234" class="min-h-[48px] w-full px-3.5 py-2.5 rounded-sm bg-surface-container text-on-surface-container font-body text-body-md border border-outline-strong placeholder:text-on-surface-muted focus:border-graphite focus:ring-2 focus:ring-graphite/20 focus:outline-none">
          </label>

          <label class="flex flex-col gap-1.5">
            <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">Was soll gemacht werden? *</span>
            <textarea name="anliegen" rows="4" required placeholder="Kurze Beschreibung Ihres Anliegens" class="w-full px-3.5 py-2.5 rounded-sm bg-surface-container text-on-surface-container font-body text-body-md border border-outline-strong placeholder:text-on-surface-muted focus:border-graphite focus:ring-2 focus:ring-graphite/20 focus:outline-none"></textarea>
          </label>

          <label class="flex flex-col gap-1.5">
            <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface">Wunschtermin (optional)</span>
            <input type="text" name="wunschtermin" placeholder="z. B. Donnerstag vormittags" class="min-h-[48px] w-full px-3.5 py-2.5 rounded-sm bg-surface-container text-on-surface-container font-body text-body-md border border-outline-strong placeholder:text-on-surface-muted focus:border-graphite focus:ring-2 focus:ring-graphite/20 focus:outline-none">
          </label>

          <label class="flex items-start gap-3 min-h-[48px] py-1 cursor-pointer">
            <input type="checkbox" name="datenschutz" required class="mt-1 w-5 h-5 rounded-sm border-outline-strong text-graphite focus:ring-graphite shrink-0">
            <span data-design-text-token="body-md" class="font-body text-body-md text-on-surface-muted">
              Ich habe die Datenschutzerklärung gelesen und stimme der Verarbeitung meiner Daten zu.
            </span>
          </label>

          <button type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" class="inline-flex items-center justify-center min-h-[48px] w-full px-5 py-3 rounded-sm bg-safety-orange text-on-safety-orange hover:bg-safety-orange-hover hover:text-on-safety-orange-hover transition-colors duration-state-change ease-state-change">
            <span data-design-text-token="label-lg" class="font-label text-label-lg">Anfrage senden</span>
          </button>

          <div id="form-feedback-mobile" class="hidden p-4 rounded-sm bg-success text-on-success font-body text-body-md" role="status">
            Vielen Dank! Ihre Terminanfrage wurde entgegengenommen.
          </div>
        </form>
      </div>
    </section>

  </main>

  <!-- 10. FOOTER -->
  <footer class="bg-graphite text-on-graphite border-t border-outline-dark px-4 py-8">
    <div class="flex flex-col gap-4">
      <div class="flex flex-col gap-1">
        <span data-design-text-token="title-lg" class="font-title text-title-lg text-on-graphite">Kfz-Werkstatt Janusz Kotlowski</span>
        <p data-design-text-token="body-md" class="font-body text-body-md text-on-graphite-muted">Billbrookdeich 60, 22113 Hamburg</p>
      </div>
      <div class="flex flex-col gap-1">
        <a href="tel:+494089728599" class="font-body text-body-md text-on-graphite-muted underline tabular-nums">Tel.: 040 89 72 85 99</a>
        <p data-design-text-token="body-md" class="font-body text-body-md text-on-graphite-muted">Mo–Sa 08:00–18:00 Uhr · So geschlossen</p>
      </div>
      <div class="flex items-center gap-6 pt-2 border-t border-outline-dark">
        <a id="impressum" href="#impressum" class="min-h-[48px] inline-flex items-center font-body text-body-md text-on-graphite-muted underline">Impressum</a>
        <a id="datenschutz" href="#datenschutz" class="min-h-[48px] inline-flex items-center font-body text-body-md text-on-graphite-muted underline">Datenschutz</a>
      </div>
    </div>
  </footer>

  <!-- MOBILE STICKY BOTTOM BAR (2 equal buttons >= 48px) -->
  <nav aria-label="Schnellzugriff Mobil" class="fixed bottom-0 inset-x-0 z-50 bg-graphite border-t border-outline-dark p-2.5 grid grid-cols-2 gap-2.5">
    <a href="tel:+494089728599" class="inline-flex items-center justify-center gap-2 min-h-[48px] px-3 py-2.5 rounded-sm bg-safety-orange text-on-safety-orange hover:bg-safety-orange-hover hover:text-on-safety-orange-hover transition-colors duration-state-change ease-state-change">
      <span class="material-symbols-outlined text-[20px]" aria-hidden="true">call</span>
      <span data-design-text-token="label-lg" class="font-label text-label-lg">Anrufen</span>
    </a>
    <a href="#termin-anfragen" class="inline-flex items-center justify-center gap-2 min-h-[48px] px-3 py-2.5 rounded-sm bg-graphite-elevated text-on-graphite-elevated border border-outline-dark hover:bg-surface-container hover:text-on-surface-container transition-colors duration-state-change ease-state-change">
      <span class="material-symbols-outlined text-[20px]" aria-hidden="true">calendar_month</span>
      <span data-design-text-token="label-lg" class="font-label text-label-lg">Termin anfragen</span>
    </a>
  </nav>

  <script>
    (function () {
      var form = document.getElementById('termin-form-mobile');
      var feedback = document.getElementById('form-feedback-mobile');
      if (form && feedback) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          feedback.classList.remove('hidden');
          form.reset();
        });
      }
    })();
  </script>


</body></html>