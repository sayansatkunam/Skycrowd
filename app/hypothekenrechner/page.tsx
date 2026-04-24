import type { Metadata } from "next"
import Link from "next/link"
import HypothekRechner from "@/components/HypothekRechner"
import FAQ from "@/components/FAQ"
import { faqSchema } from "@/lib/seo"

const faqs = [
  { q: "Wie viel Eigenkapital brauche ich für eine Hypothek in der Schweiz?", a: "Mindestens 20% des Kaufpreises. Davon dürfen maximal 10% aus der 2. Säule (Pensionskasse) stammen. Die restlichen 10% müssen sogenannte harte Eigenmittel sein (Ersparnisse, Wertschriften, 3. Säule)." },
  { q: "Was bedeutet Tragbarkeit beim Hypothekarkredit?", a: "Die Tragbarkeit stellt sicher, dass Sie sich die Hypothek auch bei höheren Zinsen leisten können. Die Bank kalkuliert mit einem theoretischen Zinssatz von 5%. Ihre gesamten Wohnkosten (Zins, Amortisation, Nebenkosten) dürfen dann maximal 33% Ihres Bruttoeinkommens betragen." },
  { q: "Was ist der Unterschied zwischen direkter und indirekter Amortisation?", a: "Bei der direkten Amortisation zahlen Sie die Hypothek schrittweise zurück. Bei der indirekten Amortisation zahlen Sie in die 3. Säule ein und lösen die Hypothek am Ende auf einen Schlag mit dem angesparten Kapital ab – mit Steuervorteilen." },
  { q: "Was ist ein guter Hypothekarzinssatz in der Schweiz 2026?", a: "2026 liegen Festhypotheken (5 Jahre) bei ca. 1.6–2.2%, je nach Anbieter und Bonität. SARON-Hypotheken sind variabel und lagen 2026 bei ca. 0.8–1.1%. Unser Team berät Sie zu den aktuellen Konditionen." },
]

export const metadata: Metadata = {
  title: "Hypothekenrechner Schweiz 2026 – SARON, Tragbarkeit & SNB-Stresstest | Skycrowd",
  description: "Kostenloser Hypothekenrechner nach Schweizer Tragbarkeitsregeln. Berechnen Sie SARON vs. Festhypothek, Eigenkapital und SNB-Stresstest.",
  other: { "script:ld+json": JSON.stringify(faqSchema(faqs)) },
}
export default function HypoPage() {
  return (
    <>
      <section className="bg-navy pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,201,122,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,201,122,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <p className="label text-green-DEFAULT mb-5">Finanzierung planen</p>
          <h1 className="font-serif font-light text-white text-5xl md:text-6xl">Hypotheken<em className="text-green-DEFAULT">rechner</em><br />Schweiz 2026</h1>
          <p className="text-white/55 mt-5 max-w-md text-[14px]">SARON, Festhypothek, Tragbarkeit und SNB-Stresstest – alles auf einen Blick.</p>
        </div>
      </section>
      <section className="py-16 bg-cream">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <HypothekRechner />
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { t: "20 % Eigenkapital", d: "Mindestens 20% des Kaufpreises müssen als Eigenkapital eingebracht werden. Maximal 10% darf aus der 2. Säule stammen." },
              { t: "33 % Tragbarkeit", d: "Alle Wohnkosten (Zins + Amortisation + Nebenkosten) dürfen max. 33% des Bruttoeinkommens betragen – gerechnet mit 5% Kalkulationszins." },
              { t: "15 Jahre Amortisation", d: "Die Hypothek muss bis zur Pensionierung oder spätestens in 15 Jahren auf 65% des Belehnungswertes reduziert werden." },
            ].map(c => (
              <div key={c.t} className="border-l-2 border-green-DEFAULT pl-5">
                <h3 className="font-medium text-navy mb-2 text-[15px]">{c.t}</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
          <div className="mb-16">
            <h2 className="font-serif text-3xl font-light text-navy mb-8">Häufige Fragen zur Hypothek</h2>
            <FAQ items={faqs} />
          </div>
          <div className="bg-navy p-10 text-center">
            <h2 className="font-serif text-3xl font-light text-white mb-3">Persönliche Finanzierungsberatung</h2>
            <p className="text-white/55 text-[14px] mb-6">Jede Situation ist einzigartig. Unser Finanzierungsexperte Sayan Satkunam berät Sie individuell.</p>
            <Link href="/kontakt" className="btn-primary">Kostenlose Beratung anfragen</Link>
          </div>
        </div>
      </section>
    </>
  )
}
