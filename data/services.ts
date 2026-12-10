// Service cards. Icons are copied from the design (24×24 stroke icons).
// TODO: confirm with client – descriptions are placeholder copy.
// TODO: confirm prices with client – `price: null` hides the "ab … €" line.
export interface Service { title: string, desc: string, price: number | null, icon: string }

export const services: Service[] = [
  { title: 'Inspektion & Wartung', desc: 'Nach Herstellervorgaben, Garantie bleibt erhalten', price: null, icon: '<path d="M5 17h14M6 17v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6l2-5h14l2 5v6a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-2"/><circle cx="7.5" cy="14" r="1"/><circle cx="16.5" cy="14" r="1"/><polyline points="9 5 11 7 15 3"/>' },
  { title: 'Bremsen', desc: 'Beläge, Scheiben, Bremsflüssigkeit', price: null, icon: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M18 6.5a9 9 0 0 1 2.5 5.5"/><line x1="12" y1="6" x2="12" y2="7.5"/><line x1="12" y1="16.5" x2="12" y2="18"/>' },
  { title: 'Ölwechsel', desc: 'Inkl. Filter, passendes Öl für Ihr Fahrzeug', price: null, icon: '<path d="M3 13h4l2-3h7l4-2 1 1-4 4v5H5a2 2 0 0 1-2-2v-3z"/><line x1="9" y1="10" x2="9" y2="7"/><line x1="7" y1="7" x2="11" y2="7"/><path d="M20 14c1 1.5 1 3 0 3.5s-2 0-2-1.5 1-2 2-2z"/>' },
  { title: 'Fehlerdiagnose', desc: 'Auslesen des Fehlerspeichers, klare Erklärung', price: null, icon: '<path d="M10.3 4.3L2.8 17.5A1.5 1.5 0 0 0 4.1 19.7h15.8a1.5 1.5 0 0 0 1.3-2.2L13.7 4.3a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><circle cx="12" cy="16" r="0.75"/>' },
  { title: 'Auspuff & Abgasanlage', desc: 'Reparatur und Austausch', price: null, icon: '<path d="M3 12h4l2-4h6l2 4h4"/><rect x="7" y="12" width="10" height="5" rx="2"/><line x1="19" y1="9" x2="21" y2="7"/><line x1="19" y1="15" x2="21" y2="17"/>' },
  { title: 'Kupplung & Getriebe', desc: 'Diagnose und Reparatur', price: null, icon: '<circle cx="10" cy="12" r="4"/><circle cx="10" cy="12" r="1.5"/><circle cx="18" cy="16" r="2.5"/><line x1="10" y1="6" x2="10" y2="8"/><line x1="10" y1="16" x2="10" y2="18"/><line x1="4" y1="12" x2="6" y2="12"/><line x1="14" y1="12" x2="16" y2="12"/>' },
  { title: 'Klimaservice', desc: 'Wartung und Befüllung', price: null, icon: '<rect x="4" y="5" width="16" height="9" rx="2"/><line x1="8" y1="9.5" x2="16" y2="9.5"/><path d="M8 17c0 1.5-1 2.5-1 3"/><path d="M12 17c0 1.5-1 2.5-1 3"/><path d="M16 17c0 1.5-1 2.5-1 3"/>' },
  { title: 'HU/AU-Vorbereitung', desc: 'Check vor dem TÜV-Termin', price: null, icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6"/><polyline points="9.5 12 11.2 13.8 14.8 10.2"/>' },
  // TODO: confirm with client – does the workshop offer tyre storage ("Einlagerung")?
  { title: 'Reifenservice', desc: 'Wechsel, Einlagerung, Auswuchten', price: null, icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/><line x1="12" y1="7" x2="12" y2="10.5"/><line x1="12" y1="13.5" x2="12" y2="17"/><line x1="7" y1="12" x2="10.5" y2="12"/><line x1="13.5" y1="12" x2="17" y2="12"/>' },
]
