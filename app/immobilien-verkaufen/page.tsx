import type { Metadata } from "next"
import Link from "next/link"
export const metadata: Metadata = { title: "Immobilien verkaufen Schweiz – Professionell & Diskret | Skycrowd", description: "Verkaufen Sie Ihre Immobilie in der Schweiz zum besten Preis. Mit eidg. Bewertungsexperte, professioneller Vermarktung und persönlicher Begleitung bis zum Notartermin." }
export default function Page() {
  return (
    <>
      <section className="bg-navy pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,201,122,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,201,122,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <h1 className="font-serif font-light text-white text-5xl md:text-6xl" dangerouslySetInnerHTML={{ __html: "Immobilien <em class='text-green-DEFAULT'>verkaufen</em>" }} />
          <p className="text-white/55 mt-5 max-w-lg text-[14px] leading-relaxed">Mit eidgenössisch anerkannter Bewertungsexpertise erzielen wir für Ihre Liegenschaft den optimalen Marktpreis – diskret, professionell und persönlich.</p>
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
                <h3 className="font-medium text-navy mb-2 text-[15px]">Kostenlose Bewertung</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">Präzise Marktwertermittlung nach anerkannten Schweizer Methoden durch unseren eidg. Bewerter.</p>
              </div>
              <div key="02" className="border border-stone-100 bg-white p-8">
                <p className="font-serif text-5xl font-light text-stone-100 mb-4">02</p>
                <h3 className="font-medium text-navy mb-2 text-[15px]">Verkaufsstrategie</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">Zielpreis, Zielgruppe, Vermarktungskanäle – individuell auf Ihre Liegenschaft zugeschnitten.</p>
              </div>
              <div key="03" className="border border-stone-100 bg-white p-8">
                <p className="font-serif text-5xl font-light text-stone-100 mb-4">03</p>
                <h3 className="font-medium text-navy mb-2 text-[15px]">Professionelles Dossier</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">Hochwertige Fotos, präzise Grundrisse und vollständige Verkaufsunterlagen.</p>
              </div>
              <div key="04" className="border border-stone-100 bg-white p-8">
                <p className="font-serif text-5xl font-light text-stone-100 mb-4">04</p>
                <h3 className="font-medium text-navy mb-2 text-[15px]">Aktive Vermarktung</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">Homegate, ImmoScout24 und unser Off-Market-Netzwerk – maximale Käuferreichweite.</p>
              </div>
              <div key="05" className="border border-stone-100 bg-white p-8">
                <p className="font-serif text-5xl font-light text-stone-100 mb-4">05</p>
                <h3 className="font-medium text-navy mb-2 text-[15px]">Besichtigungen & Verhandlung</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">Wir organisieren und führen Besichtigungen, prüfen Kaufinteressenten und verhandeln für Sie.</p>
              </div>
              <div key="06" className="border border-stone-100 bg-white p-8">
                <p className="font-serif text-5xl font-light text-stone-100 mb-4">06</p>
                <h3 className="font-medium text-navy mb-2 text-[15px]">Notartermin & Übergabe</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">Begleitung bis zur Unterzeichnung beim Notar und Schlüsselübergabe.</p>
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
