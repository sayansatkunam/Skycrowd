import Link from "next/link"
import Image from "next/image"
import Reveal from "@/components/Reveal"
import FAQ from "@/components/FAQ"
import { meta, faqSchema } from "@/lib/seo"

export const metadata = meta({
  title: "Mehrfamilienhäuser Schweiz — Investoren-Spezialist | Skycrowd AG",
  description: "Diskrete Vermittlung von Mehrfamilienhäusern und Renditeliegenschaften. Investoren-Netzwerk, Ertragswertanalyse, Off-Market-Mandate.",
  path: "/mehrfamilienhaeuser",
})

const FAQS = [
  { q: "Welche MFH-Grössen vermittelt Skycrowd?", a: "Vom 4-Familien-Haus bis zu Portfolios mit über 50 Einheiten. Schwerpunkt sind Renditeobjekte zwischen CHF 2 Mio. und CHF 30 Mio." },
  { q: "Welche Bewertungsmethode wird angewendet?", a: "Primär die Ertragswertmethode (kapitalisierte Nettomieteinnahmen). Ergänzend Sachwertanalyse zur Plausibilisierung. Bei Sanierungspotenzial: DCF-Modell." },
  { q: "Off-Market oder öffentliche Vermarktung?", a: "Bei MFH oft Off-Market — institutionelle Käufer schätzen Diskretion und Direktansprache. Wir wählen die Strategie objektspezifisch." },
  { q: "Wie ist das Investoren-Netzwerk strukturiert?", a: "Family Offices, private Investoren, Pensionskassen, Immobilienfonds. Vorqualifiziert nach Anlageklasse, Region und Ticketgrösse." },
]

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(FAQS)) }} />

      <section className="relative bg-ink text-white pt-24 lg:pt-36 pb-24 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=2400&q=80&auto=format&fit=crop" alt="" fill className="object-cover opacity-30" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink to-ink/40" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-cream/70 mb-6">— Spezialisierung</p>
            <h1 className="font-serif font-light text-[clamp(2.4rem,5.5vw,5rem)] leading-[0.97] max-w-4xl">Mehrfamilienhäuser. <em className="italic">Substanz, nicht Spekulation.</em></h1>
            <p className="mt-7 text-cream/85 text-lg lg:text-xl max-w-2xl leading-relaxed font-light">Vermittlung von Renditeliegenschaften für institutionelle und private Investoren. Diskret, datenbasiert, mit Banking-Hintergrund.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-line">
            {[
              { t: "Ertragswertanalyse", d: "Detaillierte Analyse Mieterspiegel, Leerstandsrisiko, Sanierungsbedarf, Marktmiete vs. Ist-Miete." },
              { t: "Investoren-Netzwerk", d: "Direktzugang zu vorqualifizierten Käufern: Family Offices, Pensionskassen, private Investoren." },
              { t: "Verkaufsstrategie", d: "Off-Market oder gezielte Bieterverfahren — abhängig von Objekt, Markt und Verkäuferpriorität." },
              { t: "Due-Diligence-Begleitung", d: "Wir bereiten alle DD-Unterlagen sauber auf und begleiten Käufer bis zum Notarvertrag." },
              { t: "Portfolio-Mandate", d: "Auch grössere Bestände: strukturierter Verkauf einzelner Objekte oder als Paket." },
              { t: "Internationale Investoren", d: "Erfahrung mit ausländischen Investoren (Lex Koller-Konformität sichergestellt)." },
            ].map(c => (
              <div key={c.t} className="bg-white p-7 lg:p-9 h-full">
                <h3 className="font-serif text-2xl font-light mb-4">{c.t}</h3>
                <p className="text-[13px] text-ink-muted leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-cream">
        <div className="max-w-[900px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Häufige Fragen</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] mb-14">Antworten zu MFH-Mandaten.</h2>
          </Reveal>
          <FAQ items={FAQS} />
        </div>
      </section>
    </>
  )
}
