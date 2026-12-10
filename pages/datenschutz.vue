<script setup lang="ts">
import { business } from '~/data/business'

const { public: { siteUrl } } = useRuntimeConfig()
useSeoMeta({ title: `Datenschutzerklärung | ${business.name}`, description: `Datenschutzerklärung der ${business.name}: Hosting, Kontaktformular, keine Cookies, kein Tracking.` })
useHead({ link: [{ rel: 'canonical', href: `${siteUrl}/datenschutz` }] })
</script>

<template>
  <LegalPage title="Datenschutzerklärung">
    <!-- Vorlage – Felder mit [AUSFÜLLEN] ergänzen und vor dem Livegang rechtlich prüfen lassen. -->
    <p>
      Der Schutz Ihrer persönlichen Daten ist uns wichtig. Nachfolgend informieren wir Sie darüber, welche Daten beim Besuch dieser Website
      verarbeitet werden. Kurz zusammengefasst: Diese Website verwendet <strong>keine Cookies</strong>, <strong>kein Tracking</strong> und
      bindet <strong>keine Inhalte von Drittanbietern</strong> ein.
    </p>

    <h2>1. Verantwortlicher</h2>
    <address>
      {{ business.name }}<br>
      Inhaber: <span class="fill">[AUSFÜLLEN: Vor- und Nachname]</span><br>
      {{ business.street }}, {{ business.zip }} {{ business.city }}<br>
      Telefon: <a :href="business.phoneHref">{{ business.phoneDisplay }}</a><br>
      E-Mail: <span class="fill">[AUSFÜLLEN: E-Mail-Adresse]</span>
    </address>

    <h2>2. Hosting und Server-Logfiles</h2>
    <p>
      Diese Website wird gehostet bei: <span class="fill">[AUSFÜLLEN: Name und Anschrift des Hosters]</span>.
      Beim Aufruf der Website verarbeitet der Server automatisch technisch notwendige Daten in sogenannten Server-Logfiles:
    </p>
    <ul>
      <li>IP-Adresse des anfragenden Geräts</li>
      <li>Datum und Uhrzeit des Zugriffs</li>
      <li>aufgerufene Seite bzw. Datei und übertragene Datenmenge</li>
      <li>Browsertyp und -version, Betriebssystem, Referrer-URL</li>
    </ul>
    <p>
      Die Verarbeitung erfolgt zur Auslieferung der Website und zur Gewährleistung von Stabilität und Sicherheit auf Grundlage von
      Art. 6 Abs. 1 lit. f DSGVO. Die Logfiles werden nach <span class="fill">[AUSFÜLLEN: z. B. 7]</span> Tagen gelöscht.
      Mit dem Hoster besteht ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO.
    </p>

    <h2>3. Kontaktformular</h2>
    <p>
      Wenn Sie uns über das Formular „Termin anfragen“ kontaktieren, verarbeiten wir die von Ihnen eingegebenen Daten
      (Name, Telefonnummer, Ihr Anliegen sowie freiwillig E-Mail-Adresse, Fahrzeug, Kennzeichen und Wunschtermin),
      um Ihre Anfrage zu bearbeiten und einen Termin mit Ihnen abzustimmen.
    </p>
    <p>
      Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Anbahnung eines Auftrags) sowie Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO,
      die Sie jederzeit mit Wirkung für die Zukunft widerrufen können.
    </p>
    <p>
      Die Angaben werden ausschließlich per E-Mail an uns übermittelt und nicht in einer Datenbank auf dem Webserver gespeichert.
      Für den E-Mail-Versand nutzen wir <span class="fill">[AUSFÜLLEN: E-Mail-Anbieter]</span>.
      Wir löschen Ihre Anfrage, sobald sie erledigt ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
      Zum Schutz vor Missbrauch wird Ihre IP-Adresse kurzzeitig (höchstens 15 Minuten) im Arbeitsspeicher des Servers vorgehalten,
      um zu häufige Anfragen zu begrenzen; sie wird nicht dauerhaft gespeichert.
    </p>

    <h2>4. Kontakt per Telefon oder E-Mail</h2>
    <p>
      Wenn Sie uns anrufen oder eine E-Mail schreiben, verarbeiten wir Ihre Angaben zur Bearbeitung Ihres Anliegens
      (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO).
    </p>

    <h2>5. Schriftarten</h2>
    <p>
      Die auf dieser Website verwendete Schriftart „Barlow Condensed“ sowie alle Bilder und Symbole sind lokal auf unserem Server gespeichert.
      Beim Seitenaufruf wird keine Verbindung zu Servern von Google oder anderen Drittanbietern hergestellt.
    </p>

    <h2>6. Keine Cookies, kein Tracking</h2>
    <p>
      Diese Website setzt keine Cookies und verwendet keine Analyse-, Tracking- oder Werbedienste.
      Es werden keine Karten, Videos oder Social-Media-Inhalte von Drittanbietern eingebettet.
    </p>

    <h2>7. Links zu Google Maps</h2>
    <p>
      Die Schaltfläche „Anfahrt planen“, die Kartengrafik und der Link „Alle Bewertungen bei Google ansehen“ sind einfache Links. Erst wenn Sie darauf klicken,
      wird Google Maps in einem neuen Tab geöffnet; ab dann gelten die Datenschutzbestimmungen von Google
      (<a href="https://policies.google.com/privacy" target="_blank" rel="noopener">policies.google.com/privacy</a>).
    </p>

    <h2>8. Ihre Rechte</h2>
    <p>Sie haben jederzeit das Recht auf:</p>
    <ul>
      <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
      <li>Berichtigung (Art. 16 DSGVO) und Löschung (Art. 17 DSGVO)</li>
      <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
      <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
      <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
      <li>Widerruf einer erteilten Einwilligung (Art. 7 Abs. 3 DSGVO)</li>
    </ul>
    <p>
      Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim
      Hamburgischen Beauftragten für Datenschutz und Informationsfreiheit.
    </p>

    <p>Stand: <span class="fill">[AUSFÜLLEN: Monat Jahr]</span></p>
  </LegalPage>
</template>
