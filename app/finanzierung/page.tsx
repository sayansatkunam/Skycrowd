import Link from "next/link"
import Image from "next/image"
import Reveal from "@/components/Reveal"
import FAQ from "@/components/FAQ"
import { meta, faqSchema } from "@/lib/seo"

export const metadata = meta({
  title: "Hypothek & Finanzierung Schweiz — Unabhängige Beratung | Skycrowd",
  description: "Unabhängige Finanzierungsberatung. SARON, Festhypothek, Tranchenstrategie. Über 25 Bankenpartner — die optimale Konditionsstruktur für Sie.",
  path: "/finanzierung",
})

const FAQS = [
  { q: "SARON oder Festhypothek?", a: "SARON-Hypotheken sind aktuell günstiger, schwanken aber mit dem Marktzins. Festhypotheken bieten Planungs­sicherheit. Die optimale Wahl hängt von Risikoprofil, Reserven und Zinserwartung ab — wir analysieren das gemeinsam." },
  { q: "Wie viel Eigenkapital benötige ich?", a: "Mindestens 20 % des Kaufpreises, davon mindestens 10 % aus harten Eigenmitteln (Bargeld, Wertschriften, Säule 3a). Pensionskassengelder bis maximal 10 % können ergänzend eingesetzt werden." },
  { q: "Was bedeutet Tragbarkeit?", a: "Banken kalkulieren mit einem theoretischen Zinssatz von ~5 % plus 1 % Unterhalt und Amortisation. Diese Wohnkosten dürfen maximal ein Drittel des Bruttoeinkommens betragen." },
  { q: "Wie viele Banken vergleichen Sie?", a: "Wir arbeiten mit über 25 Bankenpartnern und Versicherungen — Kantonalbanken, UBS, Raiffeisen, Migros Bank, Vaudoise, Helvetia und spezialisierte Hypothekarbanken. So finden wir die beste Kondition für Ihre Situation." },
  { q: "Was kostet die Finanzierungsberatung?", a: "Erstgespräch und Strukturanalyse sind kostenlos. Konditionen für ein Mandat besprechen wir transparent — Vergütungsmodell wird vor Beauftragung schriftlich festgehalten." },
]

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(FAQS)) }} />

      <section className="relative bg-ink text-white pt-24 lg:pt-36 pb-24 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=2400&q=80&auto=format&fit=crop" alt="" fill className="object-cover opacity-25" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink to-ink/40" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-cream/70 mb-6">— Leistung 03 / Finanzieren</p>
            <h1 className="font-serif font-light text-[clamp(2.4rem,5.5vw,5rem)] leading-[0.97] max-w-4xl">Finanzierung mit <em className="italic">Banking-DNA</em>.</h1>
            <p className="mt-7 text-cream/85 text-lg lg:text-xl max-w-2xl leading-relaxed font-light">Über 25 Bankenpartner. Hypothekarstrategie aus erster Hand — von SARON über Tranchenmix bis Pensionskassen-Optimierung. Banker für Banker, nicht Vertrieb.</p>
            <div className="mt-10"><Link href="/hypothekenrechner" className="inline-flex items-center bg-white text-ink px-7 py-4 text-[13px] font-medium hover:bg-cream transition-colors">Tragbarkeit selbst rechnen <span className="ml-2">→</span></Link></div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Strategiefelder</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] mb-16 max-w-3xl">Was wir für Sie übernehmen.</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-line">
            {[
              { t: "Hypothekarstruktur", d: "Optimaler Mix aus SARON und Festhypothek mit gestaffelten Laufzeiten. Diversifikation des Zinsrisikos." },
              { t: "Bankenvergleich", d: "Konditionsanalyse über 25+ Anbieter. Transparente Übersicht der besten Offerten — Sie entscheiden." },
              { t: "Tragbarkeitsplanung", d: "Detaillierte Tragbarkeits- und Stresstest-Analyse. Was passiert bei Zinsanstieg auf 4 %, 5 %, 6 %?" },
              { t: "Pensionskassen-Optimierung", d: "WEF-Bezug, Verpfändung oder Kombination — was steuerlich und langfristig sinnvoll ist." },
              { t: "Verlängerung & Refinanzierung", d: "Frühzeitige Strategie für bestehende Hypotheken. Verlängerung 12–24 Monate vor Ablauf prüfen." },
              { t: "Investorenfinanzierung", d: "Renditeobjekte, Mehrfamilienhäuser, gewerbliche Liegenschaften. Spezialfinanzierungen mit Tilgungsplan." },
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
            <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] mb-14">Antworten zur Finanzierung.</h2>
          </Reveal>
          <FAQ items={FAQS} />
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-brand text-white">
        <div className="max-w-[900px] mx-auto px-5 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-serif font-light text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] mb-7">Bereit für eine ehrliche <em className="italic">Zweitmeinung</em>?</h2>
            <p className="text-white/85 text-lg mb-10 max-w-xl mx-auto leading-relaxed">Wir analysieren Ihre aktuelle Hypothek und zeigen Ihnen, was möglich wäre. Ohne Druck, ohne Verpflichtung.</p>
            <Link href="/kontakt" className="inline-flex items-center bg-white text-brand px-8 py-4 text-[13px] font-medium hover:bg-cream transition-colors">Termin vereinbaren</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
