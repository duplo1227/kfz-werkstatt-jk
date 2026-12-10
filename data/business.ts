// Central business data – used by components, JSON-LD and legal pages.
export const business = {
  name: 'Kfz-Werkstatt Janusz Kotlowski',
  shortName: 'Kfz-Werkstatt Kotlowski',
  street: 'Billbrookdeich 60',
  zip: '22113',
  city: 'Hamburg',
  district: 'Hamburg-Billbrook',
  phoneDisplay: '040 89 72 85 99',
  phoneHref: 'tel:+494089728599',
  phoneIntl: '+49 40 89728599',
  hoursShort: 'Mo–Sa 08:00–18:00 Uhr · So geschlossen',
  rating: '4,4',
  reviewCount: 'über 140',
  googleMapsProfile: 'https://maps.google.com/?cid=1622612165246466591',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Billbrookdeich+60%2C+22113+Hamburg',
  geo: { latitude: 53.5385398, longitude: 10.084313 },
  areaServed: ['Billbrook', 'Billstedt', 'Rothenburgsort', 'Hamm', 'Horn'],
} as const
