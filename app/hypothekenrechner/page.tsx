import Reveal from "@/components/Reveal"
import HypothekRechner from "@/components/HypothekRechner"
import FAQ from "@/components/FAQ"
import { meta, faqSchema } from "@/lib/seo"

export const metadata = meta({
  title: "Hypothekenrechner Schweiz — Tragbarkeit & Stresstest | Skycrowd",
  description: "Berechnen Sie Tragbarkeit, Belehnung und kalkulatorischen Stresstest Ihrer Hypothek in Echtzeit. Kostenlos, ohne Anmeldung.",
  path: "/hypothekenrechner",
})

const FAQS = [
  { q: "Wie wird die Tragbarkeit berechnet?", a: "Banken kalkulieren mit einem theoretischen Zinssatz von ~5 % (Stresstest), unabhängig vom aktuellen Marktzins. Plus Amortisation (bis 65 % Belehnung in 15 Jahren) und 1 % Unterhalt. Diese Wohnkosten dürfen maximal ein Drittel des Bruttoeinkommens betragen." },
  { q: "Was ist der kalkulatorische Stresstest?", a: "Ein bankeninterner Sicherheitsmechanismus: Auch wenn der aktuelle Marktzins bei 1 % liegt, wird die Tragbarkeit mit ~5 % gerechnet. So wird sichergestellt, dass Sie Ihre Hypothek auch bei einem Zinsanstieg tragen können." },
  { q: "Was ist der Belehnungswert?", a: "Der Anteil der Hypothek am Verkehrswert der Immobilie. Maximal 80 % bei Erstwohnsitz, davon werden 15 % innert 15 Jahren auf 65 % amortisiert (zweite Hypothek)." },
  { q: "Ist diese Berechnung verbindlich?", a: "Nein — sie ist eine kalkulatorische Indikation. Banken prüfen nach institutsspezifischen Kriterien (Bonität, Stabilität des Einkommens, Reserven, Region). Für eine verbindliche Tragbarkeitsprüfung kontaktieren Sie uns." },
]

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(FAQS)) }} />

      <section className="bg-cream pt-24 lg:pt-32 pb-12">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Hypothekenrechner</p>
            <h1 className="font-serif font-light text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.97] mb-7 max-w-4xl">Tragbarkeit. Belehnung. <em className="italic">Stresstest.</em></h1>
            <p className="text-ink-muted text-lg max-w-2xl leading-relaxed">Echtzeit-Berechnung mit Schweizer Standards. Kostenlos, ohne Anmeldung.</p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 lg:pb-32 bg-cream">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <HypothekRechner />
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[900px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Häufige Fragen</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] mb-14">Zur Tragbarkeit.</h2>
          </Reveal>
          <FAQ items={FAQS} />
        </div>
      </section>
    </>
  )
}
