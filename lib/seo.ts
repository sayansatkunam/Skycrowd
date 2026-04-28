import type { Metadata } from 'next'
import { TEAM, CONTACT, COMPANY } from './data'

export const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://skycrowd.ch'

export function meta(p: { title: string; description: string; path?: string; image?: string; noIndex?: boolean }): Metadata {
  const url = `${BASE_URL}${p.path || ''}`
  const img = p.image || `${BASE_URL}/og.png`
  return {
    title: p.title, description: p.description,
    metadataBase: new URL(BASE_URL),
    alternates: { canonical: url },
    openGraph: {
      title: p.title, description: p.description, url,
      siteName: 'Skycrowd Immobilien',
      images: [{ url: img, width: 1200, height: 630, alt: p.title }],
      locale: 'de_CH', type: 'website',
    },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description, images: [img] },
    robots: p.noIndex ? { index: false, follow: false } : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  }
}

export function orgSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    '@id': `${BASE_URL}/#organization`,
    name: COMPANY.legal,
    alternateName: COMPANY.short,
    url: BASE_URL,
    logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.png`, width: 200, height: 60 },
    description: 'Immobilien-Partner in der Schweiz: Ankauf, Verkauf und Finanzierung von Mehrfamilienhäusern, Wohnungen und Renditeobjekten in Bern, Köniz und Liebefeld.',
    telephone: CONTACT.phoneRaw,
    email: CONTACT.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT.street,
      addressLocality: CONTACT.city,
      postalCode: CONTACT.zip,
      addressRegion: 'Bern',
      addressCountry: 'CH',
    },
    geo: { '@type': 'GeoCoordinates', latitude: CONTACT.geo.lat, longitude: CONTACT.geo.lng },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00', closes: '18:30',
    }],
    areaServed: ['Köniz', 'Liebefeld', 'Bern', 'Belp', 'Ostermundigen', 'Muri bei Bern', 'Zürich', 'Zug'],
    knowsAbout: ['Immobilienbewertung', 'Mehrfamilienhaus-Verkauf', 'Hypothek SARON', 'Festhypothek', 'Off-Market Deals', 'Renditeobjekte'],
    employee: TEAM.map(t => ({
      '@type': 'Person',
      name: t.name,
      jobTitle: t.title,
      telephone: t.phoneRaw,
      email: t.email,
      image: t.image,
      knowsAbout: t.focus,
    })),
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '5.0', reviewCount: '12', bestRating: '5' },
  }
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem', position: i + 1, name: it.name, item: `${BASE_URL}${it.url}`,
    })),
  }
}

export function articleSchema(a: { title: string; excerpt: string; date: string; updated: string; slug: string; author: string; image?: string }) {
  const author = TEAM.find(t => t.slug === a.author)
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    dateModified: a.updated || a.date,
    url: `${BASE_URL}/ratgeber/${a.slug}`,
    image: a.image ? [a.image] : [`${BASE_URL}/og.png`],
    author: author ? {
      '@type': 'Person', name: author.name, jobTitle: author.title,
      url: `${BASE_URL}/team/${author.slug}`, image: author.image,
    } : undefined,
    publisher: {
      '@type': 'Organization', name: COMPANY.legal,
      logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.png`, width: 200, height: 60 },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE_URL}/ratgeber/${a.slug}` },
  }
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question', name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function localBusinessSchema(s: { name: string; slug: string; metaDesc: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: `${COMPANY.legal} – ${s.name}`,
    url: `${BASE_URL}/standorte/${s.slug}`,
    description: s.metaDesc,
    telephone: CONTACT.phoneRaw,
    email: CONTACT.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT.street, addressLocality: CONTACT.city,
      postalCode: CONTACT.zip, addressCountry: 'CH',
    },
    areaServed: { '@type': 'City', name: s.name },
  }
}

export function serviceSchema(name: string, desc: string, slug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: name,
    description: desc,
    provider: { '@id': `${BASE_URL}/#organization` },
    areaServed: ['Köniz', 'Liebefeld', 'Bern', 'Schweiz'],
    url: `${BASE_URL}/${slug}`,
  }
}
