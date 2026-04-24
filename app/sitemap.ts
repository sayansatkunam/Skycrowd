import type { MetadataRoute } from "next"
import { ARTICLES, STANDORTE } from "@/lib/data"
const B = "https://skycrowd.ch"
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const static_pages = [
    ["", 1.0], ["/ueber-uns", 0.9], ["/projekte", 0.85], ["/kontakt", 0.9],
    ["/immobilien-verkaufen", 0.9], ["/immobilien-kaufen", 0.9], ["/finanzierung", 0.85],
    ["/hypothekenrechner", 0.85], ["/marktanalyse", 0.8], ["/ratgeber", 0.9],
    ["/mehrfamilienhaeuser", 0.8], ["/wohnungen", 0.8], ["/gewerbeimmobilien", 0.75],
  ].map(([p, pr]) => ({ url: `${B}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: pr as number }))

  const art = ARTICLES.map(a => ({ url: `${B}/ratgeber/${a.slug}`, lastModified: new Date(a.date), changeFrequency: "monthly" as const, priority: 0.75 }))
  const st = STANDORTE.map(s => ({ url: `${B}/standorte/${s.ort}`, lastModified: now, changeFrequency: "monthly" as const, priority: s.priority === 1 ? 0.85 : 0.75 }))

  return [...static_pages, ...art, ...st]
}
