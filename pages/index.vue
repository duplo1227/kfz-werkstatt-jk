<script setup lang="ts">
import { business } from '~/data/business'
import { faq } from '~/data/faq'

const { public: { siteUrl } } = useRuntimeConfig()

const title = 'Kfz-Werkstatt Billbrook | Kotlowski – Hamburg'
const description = 'Freie Kfz-Werkstatt in Hamburg-Billbrook: Inspektion, Reparatur, Bremsen & mehr für alle Marken. Mo–Sa 8–18 Uhr. Jetzt Termin anfragen: 040 89 72 85 99'

useSeoMeta({
  title,
  description,
  ogType: 'website',
  ogLocale: 'de_DE',
  ogSiteName: business.name,
  ogTitle: title,
  ogDescription: description,
  ogUrl: `${siteUrl}/`,
  // ogImage: `${siteUrl}/og-image.jpg`, // TODO: add a 1200×630 photo once real images exist
  twitterCard: 'summary',
})

const autoRepair = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  '@id': `${siteUrl}/#business`,
  'name': business.name,
  'url': `${siteUrl}/`,
  'telephone': business.phoneIntl,
  'address': {
    '@type': 'PostalAddress',
    'streetAddress': business.street,
    'postalCode': business.zip,
    'addressLocality': business.city,
    'addressRegion': 'Hamburg',
    'addressCountry': 'DE',
  },
  'geo': { '@type': 'GeoCoordinates', ...business.geo },
  'openingHoursSpecification': [{
    '@type': 'OpeningHoursSpecification',
    'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    'opens': '08:00',
    'closes': '18:00',
  }],
  'areaServed': business.areaServed.map(name => ({ '@type': 'Place', name })),
  'hasMap': business.googleMapsProfile,
}

const faqPage = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  'mainEntity': faq.map(f => ({
    '@type': 'Question',
    'name': f.question,
    'acceptedAnswer': { '@type': 'Answer', 'text': f.answer },
  })),
}

useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}/` }],
  script: [
    { type: 'application/ld+json', innerHTML: JSON.stringify(autoRepair) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(faqPage) },
  ],
})
</script>

<template>
  <div>
    <SiteHero />
    <SiteServices />
    <SiteBenefits />
    <SiteSteps />
    <SiteReviews />
    <SiteFaq />
    <SiteLocation />
    <SiteContactForm />
  </div>
</template>
