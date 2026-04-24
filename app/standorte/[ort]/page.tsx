import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { STANDORTE, PROPERTIES, ARTICLES } from "@/lib/data"
import { localBusinessSchema } from "@/lib/seo"
import PropCard from "@/components/PropCard"

export async function generateStaticParams() {
  return STANDORTE.map(s => ({ ort: s.ort }))
}
export async function generateMetadata({ params }: { params: Promise<{ ort: string }> }): Promise<Metadata> {
  const { ort } = await params
  const s = STANDORTE.find(x => x.ort === ort)
  if (!s) return {}
  return { title: s.title, description: s.metaDesc }
}
export default async function StandortPage({ params }: { params: Promise<{ ort: string }> }) {
  const { ort } = await params
  const s = STANDORTE.find(x => x.ort === ort)
  if (!s) notFound()
  const schema = localBusinessSchema(s.name, s.name)
  const relArt = ARTICLES.filter(a => a.category === "Standort" || a.category === "Marktanalyse").slice(0, 2)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="bg-navy pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,201,122,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,201,122,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          {s.priority === 1 && <p className="label text-green-DEFAULT mb-3">Unser Heimmarkt</p>}
          <p className="label mb-3">{s.kanton}</p>
          <h1 className="font-serif font-light text-white text-5xl md:text-6xl leading-tight">Immobilien<br /><em className="text-green-DEFAULT">{s.name}</em></h1>
          <p className="text-white/55 mt-5 max-w-lg text-[14px] leading-relaxed">{s.description ?? s.metaDesc}</p>
          <div className="mt-8 flex gap-3">
            <Link href="/kontakt" className="btn-primary">Beratung in {s.name}</Link>
            <Link href="/hypothekenrechner" className="btn-ghost">Hypothek berechnen</Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="label mb-4">Lokale Expertise</p>
            <h2 className="font-serif font-light text-navy text-4xl mb-4">Der Markt {s.name}</h2>
            <div className="divider" />
            <p className="text-stone-600 text-[14px] leading-relaxed mt-5 mb-6">{s.intro}</p>
            <div className="bg-cream border border-stone-100 p-6 mb-8">
              <h3 className="font-medium text-navy text-[13px] mb-2 uppercase tracking-wide">Aktuelle Marktlage</h3>
              <p className="text-stone-500 text-[13px] leading-relaxed">{s.markt}</p>
            </div>
            <ul className="space-y-3 mb-8">
              {s.highlights.map(h => (
                <li key={h} className="flex items-center gap-3 text-[13px] text-stone-600">
                  <svg className="w-4 h-4 text-green-DEFAULT flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  {h}
                </li>
              ))}
            </ul>
            {s.orte && (
              <div>
                <p className="text-[11px] text-stone-400 uppercase tracking-[0.15em] mb-3">Teilgebiete & Quartiere</p>
                <div className="flex flex-wrap gap-2">
                  {s.orte.map(o => (
                    <span key={o} className="px-3 py-1.5 border border-stone-200 text-[12px] text-stone-600">{o}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-5">
            <div className="bg-navy p-8">
              <h3 className="font-serif text-2xl font-light text-white mb-3">Kostenlose Beratung für {s.name}</h3>
              <p className="text-white/55 text-[13px] leading-relaxed mb-6">Kauf, Verkauf oder Finanzierung – wir sind Ihr lokaler Experte.</p>
              <Link href="/kontakt" className="btn-primary w-full justify-center block">Jetzt Beratung anfragen</Link>
            </div>
            <div className="border border-stone-100 p-6">
              <h3 className="font-medium text-navy text-[14px] mb-4">Leistungen in {s.name}</h3>
              <div className="space-y-2">
                {[
                  ["/immobilien-verkaufen", `Immobilie in ${s.name} verkaufen`],
                  ["/immobilien-kaufen", `Immobilie in ${s.name} kaufen`],
                  ["/finanzierung", "Finanzierungs- & Hypothekarberatung"],
                  ["/hypothekenrechner", "Hypothekenrechner nutzen"],
                ].map(([href, label]) => (
                  <Link key={href} href={href} className="flex items-center justify-between py-2.5 border-b border-stone-50 text-[13px] text-stone-600 hover:text-navy group">
                    {label}
                    <svg className="w-4 h-4 text-stone-300 group-hover:text-green-DEFAULT transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <h2 className="font-serif font-light text-navy text-3xl mb-8">Unsere Referenzen</h2>
          <div className="grid md:grid-cols-3 gap-5 mb-8">
            {PROPERTIES.slice(0, 3).map(p => <PropCard key={p.id} p={p} />)}
          </div>
          <Link href="/projekte" className="btn-secondary">Alle Projekte ansehen</Link>
        </div>
      </section>
    </>
  )
}
