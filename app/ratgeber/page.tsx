import type { Metadata } from "next"
import Link from "next/link"
import { ARTICLES, TEAM } from "@/lib/data"

export const metadata: Metadata = {
  title: "Immobilien Ratgeber Schweiz 2026 – Kauf, Verkauf, Hypothek | Skycrowd",
  description: "Expertenwissen zu Immobilienkauf, Verkauf, Finanzierung und Marktanalyse in der Schweiz. Artikel verfasst von eidg. Immobilienfachleuten.",
}
export default function Ratgeber() {
  const cats = [...new Set(ARTICLES.map(a => a.category))]
  return (
    <>
      <section className="bg-navy pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,201,122,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,201,122,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <p className="label text-green-DEFAULT mb-5">Ratgeber & Wissen</p>
          <h1 className="font-serif font-light text-white text-5xl md:text-6xl">Immobilien-Wissen<br /><em className="text-green-DEFAULT">aus Expertenhand</em></h1>
          <p className="text-white/55 mt-5 max-w-md text-[14px] leading-relaxed">Alle Artikel werden von eidg. anerkannten Immobilienfachleuten verfasst und regelmässig aktualisiert.</p>
        </div>
      </section>

      {/* Author intro */}
      <section className="py-10 bg-white border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-wrap gap-8">
          {TEAM.map(t => (
            <div key={t.slug} className="flex items-center gap-4">
              <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full object-cover grayscale" />
              <div>
                <p className="text-[13px] font-medium text-navy">{t.name}</p>
                <p className="text-[11px] text-stone-400">{t.credentials}</p>
              </div>
            </div>
          ))}
          <div className="flex items-center gap-2 text-[12px] text-stone-400 ml-auto">
            <svg className="w-4 h-4 text-green-DEFAULT" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            Alle Artikel von Fachexperten geprüft
          </div>
        </div>
      </section>

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ARTICLES.map(a => {
              const author = TEAM.find(t => t.slug === a.author)
              return (
                <Link key={a.slug} href={`/ratgeber/${a.slug}`} className="group bg-white border border-stone-100 p-8 card-hover block flex flex-col">
                  <span className="label text-green-DEFAULT">{a.category}</span>
                  <h2 className="font-serif text-lg font-light text-navy mt-3 mb-3 leading-snug group-hover:text-green-DEFAULT transition-colors flex-1">{a.title}</h2>
                  <p className="text-stone-500 text-[12px] leading-relaxed mb-5">{a.excerpt}</p>
                  {author && (
                    <div className="flex items-center gap-2.5 mb-4">
                      <img src={author.image} alt={author.name} className="w-6 h-6 rounded-full object-cover grayscale" />
                      <span className="text-[11px] text-stone-400">{author.name} · {author.credentials.split("–")[0].trim()}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-[11px] text-stone-400 border-t border-stone-100 pt-4">
                    <span>{a.readMin} Min.</span>
                    <span className="text-green-DEFAULT group-hover:translate-x-1 transition-transform inline-block font-medium">Lesen →</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
