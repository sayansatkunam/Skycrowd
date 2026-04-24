import type { Metadata } from "next"
import Link from "next/link"
export const metadata: Metadata = { title: "Immobilien kaufen & ankaufen Schweiz | Skycrowd Immobilien", description: "Eigenheim oder Renditeobjekt in der Schweiz kaufen – mit Off-Market-Zugang, Marktanalyse und persönlicher Begleitung. Suchauftrag erteilen." }
export default function Page() {
  return (
    <>
      <section className="bg-navy pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,201,122,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,201,122,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <h1 className="font-serif font-light text-white text-5xl md:text-6xl" dangerouslySetInnerHTML={{ __html: "Immobilien <em class='text-green-DEFAULT'>kaufen</em>" }} />
          <p className="text-white/55 mt-5 max-w-lg text-[14px] leading-relaxed">Wir erschliessen für Sie On-Market- und Off-Market-Angebote. Ob Eigenheim, Mehrfamilienhaus oder Renditeobjekt – wir finden die passende Liegenschaft.</p>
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
                <h3 className="font-medium text-navy mb-2 text-[15px]">Bedarfsanalyse</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">Wir definieren gemeinsam Ihre Wünsche, Zielregion, Budget und Renditeerwartungen.</p>
              </div>
              <div key="02" className="border border-stone-100 bg-white p-8">
                <p className="font-serif text-5xl font-light text-stone-100 mb-4">02</p>
                <h3 className="font-medium text-navy mb-2 text-[15px]">Aktive Suche</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">On-Market via Portale und Off-Market über unser exklusives Netzwerk – wir suchen für Sie.</p>
              </div>
              <div key="03" className="border border-stone-100 bg-white p-8">
                <p className="font-serif text-5xl font-light text-stone-100 mb-4">03</p>
                <h3 className="font-medium text-navy mb-2 text-[15px]">Marktwertanalyse</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">Vor jedem Kauf prüfen wir den Marktwert – damit Sie keinen überhöhten Preis zahlen.</p>
              </div>
              <div key="04" className="border border-stone-100 bg-white p-8">
                <p className="font-serif text-5xl font-light text-stone-100 mb-4">04</p>
                <h3 className="font-medium text-navy mb-2 text-[15px]">Besichtigungen</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">Wir koordinieren und begleiten alle Besichtigungen – professionell und zeitsparend.</p>
              </div>
              <div key="05" className="border border-stone-100 bg-white p-8">
                <p className="font-serif text-5xl font-light text-stone-100 mb-4">05</p>
                <h3 className="font-medium text-navy mb-2 text-[15px]">Kaufpreisverhandlung</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">Wir verhandeln im Sinne unserer Käufer – kompetent und mit Marktkenntnis.</p>
              </div>
              <div key="06" className="border border-stone-100 bg-white p-8">
                <p className="font-serif text-5xl font-light text-stone-100 mb-4">06</p>
                <h3 className="font-medium text-navy mb-2 text-[15px]">Finanzierung & Abschluss</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">Finanzierungsoptimierung, Begleitung zum Notar und Übergabe der Schlüssel.</p>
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
