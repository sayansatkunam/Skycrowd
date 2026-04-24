import type { Metadata } from 'next'
import { TEAM } from './data'

export const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://skycrowd.ch'

export function meta(p: {
  title: string; description: string; path?: string; noIndex?: boolean
}): Metadata {
  const url = `${BASE_URL}${p.path || ''}`
  return {
    title: p.title,
    description: p.description,
    metadataBase: new URL(BASE_URL),
    alternates: { canonical: url },
    openGraph: {
      title: p.title, description: p.description,
      url, siteName: 'Skycrowd Immobilien',
      images: [{ url: `${BASE_URL}/og.jpg`, width: 1200, height: 630 }],
      locale: 'de_CH', type: 'website',
    },
    robots: p.noIndex ? { index: false, follow: false } : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  }
}

export function orgSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'Skycrowd Immobilien',
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    description: 'Ihr Immobilien-Partner in der Schweiz. Ankauf, Verkauf & Finanzierung.',
    telephone: '+41794277279',
    email: 'info@skycrowd.ch',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Schwarzenburgstrasse 127',
      addressLocality: 'Liebefeld',
      postalCode: '3097',
      addressCountry: 'CH',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 46.9273, longitude: 7.4082 },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '08:00', closes: '18:30' },
    ],
    areaServed: ['Köniz', 'Liebefeld', 'Bern', 'Zürich', 'Basel', 'Zug'],
    sameAs: [],
    employee: TEAM.map(t => t.schema),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '12',
      bestRating: '5',
    },
  }
}

export function articleSchema(article: {
  title: string; excerpt: string; date: string; slug: string; author: string
}) {
  const author = TEAM.find(t => t.slug === article.author)
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    dateModified: article.date,
    url: `${BASE_URL}/ratgeber/${article.slug}`,
    author: author ? {
      '@type': 'Person',
      name: author.name,
      jobTitle: author.credentials,
      url: `${BASE_URL}/team/${author.slug}`,
    } : undefined,
    publisher: {
      '@type': 'Organization',
      name: 'Skycrowd Immobilien',
      logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.png` },
    },
  }
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function localBusinessSchema(name: string, city: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: `Skycrowd Immobilien ${name}`,
    url: `${BASE_URL}/standorte/${name.toLowerCase()}`,
    telephone: '+41794277279',
    address: {
      '@type': 'PostalAddress',
      addressLocality: city,
      addressCountry: 'CH',
    },
    areaServed: name,
  }
}
