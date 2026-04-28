import Reveal from "@/components/Reveal"
import MarktreportForm from "@/components/MarktreportForm"
import { meta } from "@/lib/seo"

export const metadata = meta({
  title: "Skycrowd Marktreport — Quartalsweise Marktdaten | Skycrowd AG",
  description: "Quartalsweise Marktdaten zur Schweizer Immobilien- und Hypothekenlandschaft. Datengestützt, kostenfrei abonnieren.",
  path: "/marktreport",
})

export default function Page() {
  return (
    <>
      <section className="bg-cream pt-24 lg:pt-32 pb-12">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Skycrowd Marktreport</p>
            <h1 className="font-serif font-light text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.97] mb-7 max-w-4xl">Marktdaten, die <em className="italic">vor</em> der Entscheidung kommen.</h1>
            <p className="text-ink-muted text-lg max-w-2xl leading-relaxed">Vier Mal pro Jahr versenden wir den Skycrowd Marktreport: Preisentwicklung, Transaktionsvolumen, Zinsausblick — datengestützt, regional differenziert, kostenfrei.</p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 lg:pb-32 bg-cream">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 grid lg:grid-cols-2 gap-14 items-start">
          <Reveal>
            <h2 className="font-serif text-3xl font-light mb-6">Was Sie erhalten</h2>
            <ul className="space-y-4 text-ink-muted leading-relaxed">
              {[
                ["Preisentwicklung","Quartalsweise Indizes für Eigentumswohnungen, Einfamilien- und Mehrfamilienhäuser nach Region."],
                ["Transaktionsvolumen","Anzahl Transaktionen, Median-Verkaufszeiten, Marktliquidität — datengestützt aufbereitet."],
                ["Hypothekarzinsen","SARON-Niveau, Festhypotheken-Spreads, Bankenausblick und makroökonomische Einordnung."],
                ["Handlungsoptionen","Konkrete Empfehlungen für Eigentümer, Käufer und Investoren."],
              ].map(([h, d]) => (
                <li key={h} className="border-l-2 border-brand pl-5"><span className="block font-serif text-xl text-ink mb-1">{h}</span><span className="text-[13px]">{d}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150}>
            <MarktreportForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
