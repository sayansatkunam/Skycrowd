import Link from "next/link"
import Reveal from "@/components/Reveal"
import Bewertungstool from "@/components/Bewertungstool"
import FAQ from "@/components/FAQ"
import { meta, faqSchema } from "@/lib/seo"

export const metadata = meta({
  title: "Immobilienbewertung kostenlos online — Skycrowd AG",
  description: "Kostenlose Online-Immobilienbewertung in 60 Sekunden. Datenbasierte Markteinschätzung für die Schweiz. Vertraulich, unverbindlich, präzise.",
  path: "/bewertung",
})

const FAQS = [
  { q: "Wie funktioniert die Online-Bewertung?", a: "Sie geben uns Eckdaten zu Lage, Fläche, Baujahr und Zustand. Wir kombinieren diese mit Vergleichstransaktionen, hedonischen Modellen und Marktwissen — und senden Ihnen innerhalb von 24 Stunden eine fundierte Bewertung." },
  { q: "Ist die Bewertung wirklich kostenlos?", a: "Ja. Online-Bewertung und Erstgespräch sind komplett kostenlos und unverbindlich. Auch ein Folgegespräch bleibt kostenfrei — Konditionen werden erst bei einem Mandatsabschluss vereinbart." },
  { q: "Wie genau ist die Bewertung?", a: "Eine Online-Bewertung liefert eine seriöse Markt-Indikation in einem Korridor von typischerweise +/- 5–8 %. Für eine punktgenaue Bewertung (z. B. für Bank, Erbteilung, Scheidung) führen wir eine ausführliche Detailbewertung mit Begehung durch." },
  { q: "Was passiert mit meinen Daten?", a: "Ihre Angaben werden ausschliesslich für die Bewertung verwendet. Keine Weitergabe an Dritte, keine Werbeansprache. Volle nDSG-/DSGVO-Konformität — siehe Datenschutzerklärung." },
]

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(FAQS)) }} />

      <section className="bg-cream pt-24 lg:pt-32 pb-12">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Online-Bewertung</p>
            <h1 className="font-serif font-light text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.97] mb-7 max-w-4xl">In 60 Sekunden zur <em className="italic">fundierten</em> Markteinschätzung.</h1>
            <p className="text-ink-muted text-lg max-w-2xl leading-relaxed">Datenbasierte Online-Bewertung. Diskret, unverbindlich, schnell. Innerhalb von 24 Stunden auf Ihrem Schreibtisch.</p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 lg:pb-32 bg-cream">
        <div className="max-w-[800px] mx-auto px-5 lg:px-10">
          <Bewertungstool />
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-10">
          <div className="grid md:grid-cols-3 gap-px bg-line">
            {[
              { n: "01", t: "Eckdaten erfassen", d: "5 Schritte. Objektart, Lage, Fläche, Zustand, Anliegen." },
              { n: "02", t: "Daten-Abgleich", d: "Vergleichbare Transaktionen aus unserer Datenbank und hedonische Modelle." },
              { n: "03", t: "Bewertung in 24 h", d: "Persönlich aufbereitete Markteinschätzung per E-Mail." },
            ].map(s => (
              <div key={s.n} className="bg-white p-9">
                <p className="font-mono text-[10px] tracking-[0.18em] text-ink-mute2 mb-7">{s.n}</p>
                <h3 className="font-serif text-2xl font-light mb-3">{s.t}</h3>
                <p className="text-[13px] text-ink-muted leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-cream">
        <div className="max-w-[900px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Häufige Fragen</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] mb-14">Zur Bewertung.</h2>
          </Reveal>
          <FAQ items={FAQS} />
        </div>
      </section>
    </>
  )
}
