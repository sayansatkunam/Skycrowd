import type { MetadataRoute } from "next"
import { ARTICLES, STANDORTE, TEAM } from "@/lib/data"

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://skycrowd.ch"

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date().toISOString()
  const staticPages = [
    "", "/immobilien-verkaufen", "/immobilien-kaufen", "/finanzierung", "/mehrfamilienhaeuser",
    "/bewertung", "/hypothekenrechner", "/marktreport", "/marktanalyse", "/marktindex",
    "/projekte", "/ratgeber", "/ueber-uns", "/kontakt",
    "/impressum", "/datenschutz", "/agb",
  ].map(p => ({ url: `${SITE}${p}`, lastModified: today, changeFrequency: "weekly" as const, priority: p === "" ? 1.0 : 0.8 }))

  const articles = ARTICLES.filter(a => a != null).map(a => ({ url: `${SITE}/ratgeber/${a.slug}`, lastModified: a.updated || a.date, changeFrequency: "monthly" as const, priority: 0.7 }))
  const standorte = STANDORTE.map(s => ({ url: `${SITE}/standorte/${s.slug}`, lastModified: today, changeFrequency: "monthly" as const, priority: 0.85 }))
  const team = TEAM.map(t => ({ url: `${SITE}/team/${t.slug}`, lastModified: today, changeFrequency: "yearly" as const, priority: 0.5 }))

  return [...staticPages, ...articles, ...standorte, ...team]
}
