import Link from "next/link"
import Reveal from "@/components/Reveal"
import { STANDORTE } from "@/lib/data"
import { meta } from "@/lib/seo"

export const metadata = meta({
  title: "Marktanalyse Schweiz — Aktuelle Immobilienpreise | Skycrowd AG",
  description: "Aktuelle Immobilienpreise und Marktanalysen für Bern, Köniz, Liebefeld und weitere Regionen. Datenbasiert, fundiert, regional.",
  path: "/marktanalyse",
})

export default function Page() {
  return (
    <>
      <section className="bg-cream pt-24 lg:pt-32 pb-12">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Marktanalyse</p>
            <h1 className="font-serif font-light text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.97] mb-7 max-w-4xl">Preise, die <em className="italic">aktuell</em> sind.</h1>
            <p className="text-ink-muted text-lg max-w-2xl leading-relaxed">Aktuelle Marktpreise nach Region. Kein Bauchgefühl — datenbasiert aufbereitet.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-line">
            {STANDORTE.map(s => (
              <Link key={s.slug} href={`/standorte/${s.slug}`} className="bg-white p-7 lg:p-9 hover:bg-cream transition-colors h-full block group">
                <h3 className="font-serif text-2xl font-light mb-2 group-hover:text-brand transition-colors">{s.name}</h3>
                <p className="text-[11px] text-ink-mute2 mb-5">{s.kanton}</p>
                <div className="space-y-2 text-[12px] text-ink-muted mb-5">
                  <div className="flex justify-between"><span>EFH</span><span className="text-ink">{s.markt.efh}</span></div>
                  <div className="flex justify-between"><span>Wohnung</span><span className="text-ink">{s.markt.whg}</span></div>
                  <div className="flex justify-between"><span>MFH</span><span className="text-ink">{s.markt.mfh}</span></div>
                </div>
                <span className="text-[11px] text-brand font-medium">Region öffnen →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
