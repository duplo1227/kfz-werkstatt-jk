export interface Service { icon: string, title: string, text: string }

export const services: Service[] = [
  { icon: 'fact_check', title: 'Inspektion & Wartung', text: 'Regelmäßige Durchsicht nach Herstellervorgabe inklusive Serviceheft-Eintrag.' },
  { icon: 'album', title: 'Bremsen', text: 'Prüfung und Austausch von Bremsscheiben, Belägen und Bremsflüssigkeit.' },
  { icon: 'oil_barrel', title: 'Ölwechsel', text: 'Schneller Öl- und Filterwechsel mit freigegebenen Markenölen.' },
  { icon: 'troubleshoot', title: 'Fehlerdiagnose', text: 'Fehlerspeicher auslesen und Ursachen bei Warnleuchten gezielt finden.' },
  { icon: 'air', title: 'Auspuff & Abgasanlage', text: 'Reparatur und Tausch von Endschalldämpfern, Rohren und Katalysatoren.' },
  { icon: 'settings', title: 'Kupplung & Getriebe', text: 'Instandsetzung und Wechsel von Kupplung, Zweimassenschwungrad und Getriebe.' },
  { icon: 'ac_unit', title: 'Klimaservice', text: 'Dichtheitsprüfung, Desinfektion und Auffüllen des Kältemittels.' },
  { icon: 'verified', title: 'HU/AU-Vorbereitung', text: 'Gründlicher Vorab-Check und Beseitigung von Mängeln vor der Hauptuntersuchung.' },
  { icon: 'tire_repair', title: 'Reifenservice', text: 'Saisonaler Räderwechsel, Auswuchten und Montage neuer Reifen.' },
]
