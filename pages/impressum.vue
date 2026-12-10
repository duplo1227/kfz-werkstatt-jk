<script setup lang="ts">
import { business } from '~/data/business'

const { public: { siteUrl } } = useRuntimeConfig()
useSeoMeta({ title: `Impressum | ${business.name}`, description: `Impressum der ${business.name}, ${business.street}, ${business.zip} ${business.city}.` })
useHead({ link: [{ rel: 'canonical', href: `${siteUrl}/impressum` }] })
</script>

<template>
  <LegalPage title="Impressum">
    <!-- Felder mit [AUSFÜLLEN] vor dem Livegang ergänzen und rechtlich prüfen lassen. -->
    <h2>Angaben gemäß § 5 DDG</h2>
    <address>
      {{ business.name }}<br>
      Inhaber: <span class="fill">[AUSFÜLLEN: Vor- und Nachname]</span><br>
      Rechtsform: <span class="fill">[AUSFÜLLEN: z. B. Einzelunternehmen]</span><br>
      {{ business.street }}<br>
      {{ business.zip }} {{ business.city }}
    </address>

    <h2>Kontakt</h2>
    <p>
      Telefon: <a :href="business.phoneHref">{{ business.phoneDisplay }}</a><br>
      E-Mail: <span class="fill">[AUSFÜLLEN: E-Mail-Adresse]</span>
    </p>

    <h2>Umsatzsteuer-ID</h2>
    <p>
      Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:<br>
      <span class="fill">[AUSFÜLLEN: USt-IdNr.]</span>
    </p>

    <h2>Handwerksrechtliche Angaben</h2>
    <p>
      Eintragung in die Handwerksrolle bei:<br>
      <span class="fill">[AUSFÜLLEN: Handwerkskammer, z. B. Handwerkskammer Hamburg, Holstenwall 12, 20355 Hamburg]</span><br>
      Betriebsnummer: <span class="fill">[AUSFÜLLEN]</span>
    </p>
    <p>
      Berufsbezeichnung: <span class="fill">[AUSFÜLLEN: z. B. Kraftfahrzeugtechniker-Meister]</span>, verliehen in Deutschland.<br>
      Berufsrechtliche Regelungen: Gesetz zur Ordnung des Handwerks (Handwerksordnung), abrufbar unter
      <a href="https://www.gesetze-im-internet.de/hwo/" target="_blank" rel="noopener">gesetze-im-internet.de</a>.
    </p>

    <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
    <p>
      <span class="fill">[AUSFÜLLEN: Vor- und Nachname]</span><br>
      {{ business.street }}, {{ business.zip }} {{ business.city }}
    </p>

    <h2>Verbraucherstreitbeilegung</h2>
    <p>
      Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
    </p>
  </LegalPage>
</template>
