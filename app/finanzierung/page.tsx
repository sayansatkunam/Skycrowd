import type { Metadata } from "next"
import Link from "next/link"
export const metadata: Metadata = { title: "Immobilienfinanzierung Schweiz – SARON, Festhypothek & Beratung | Skycrowd", description: "Individuelle Hypothekarlösungen für Ihre Immobilie in der Schweiz. SARON, Festhypothek, Tragbarkeit – persönliche Beratung von Banking & Finance Experten." }
export default function Page() {
  return (
    <>
      <section className="bg-navy pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,201,122,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,201,122,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <h1 className="font-serif font-light text-white text-5xl md:text-6xl" dangerouslySetInnerHTML={{ __html: "Finanzierung & <em class='text-green-DEFAULT'>Hypothek</em>" }} />
          <p className="text-white/55 mt-5 max-w-lg text-[14px] leading-relaxed">Mit über 10 Jahren Bankenerfahrung strukturieren wir Ihre Immobilienfinanzierung optimal – SARON, Festhypothek oder Kombination, angepasst an Ihre Situation.</p>
          <div className="mt-8 flex gap-3">
            <Link href="/kontakt" className="btn-primary">Kostenlose Beratung</Link>
          </div>
        </div>
      </section>
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-xl mb-14">
            <p className="label mb-4">Unser Prozess</p>
            <h2 className="font-serif font-light text-navy text-4xl">In 6 Schritten zum Erfolg</h2>
            <div className="divider" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div key="01" className="border border-stone-100 bg-white p-8">
                <p className="font-serif text-5xl font-light text-stone-100 mb-4">01</p>
                <h3 className="font-medium text-navy mb-2 text-[15px]">Finanzierungsanalyse</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">Eigenkapital, Einkommen, Tragbarkeit – wir analysieren Ihre Ausgangslage präzise.</p>
              </div>
              <div key="02" className="border border-stone-100 bg-white p-8">
                <p className="font-serif text-5xl font-light text-stone-100 mb-4">02</p>
                <h3 className="font-medium text-navy mb-2 text-[15px]">Produktauswahl</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">SARON oder Festhypothek? Wir erklären die Unterschiede und empfehlen die optimale Strategie.</p>
              </div>
              <div key="03" className="border border-stone-100 bg-white p-8">
                <p className="font-serif text-5xl font-light text-stone-100 mb-4">03</p>
                <h3 className="font-medium text-navy mb-2 text-[15px]">Bankvergleich</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">Wir kennen die Konditionen der wichtigsten Schweizer Hypothekargeber und handeln für Sie.</p>
              </div>
              <div key="04" className="border border-stone-100 bg-white p-8">
                <p className="font-serif text-5xl font-light text-stone-100 mb-4">04</p>
                <h3 className="font-medium text-navy mb-2 text-[15px]">Amortisationsplanung</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">Direkte vs. indirekte Amortisation – wir optimieren Ihre Steuer- und Liquiditätssituation.</p>
              </div>
              <div key="05" className="border border-stone-100 bg-white p-8">
                <p className="font-serif text-5xl font-light text-stone-100 mb-4">05</p>
                <h3 className="font-medium text-navy mb-2 text-[15px]">3. Säule & Pensionskasse</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">Integration von WEF-Bezügen und 3. Säule in die Gesamtfinanzierung.</p>
              </div>
              <div key="06" className="border border-stone-100 bg-white p-8">
                <p className="font-serif text-5xl font-light text-stone-100 mb-4">06</p>
                <h3 className="font-medium text-navy mb-2 text-[15px]">Umsetzung & Begleitung</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">Von der ersten Anfrage bis zur Hypothekarzusage – wir begleiten Sie persönlich.</p>
              </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-navy text-center">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="font-serif text-4xl font-light text-white mb-4">Jetzt loslegen</h2>
          <p className="text-white/55 text-[14px] mb-8">Kostenloses Erstgespräch – unverbindlich und vertraulich.</p>
          <Link href="/kontakt" className="btn-primary">Anfrage stellen</Link>
        </div>
      </section>
    </>
  )
}
