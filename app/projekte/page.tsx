import type { Metadata } from "next"
import Link from "next/link"
import { PROPERTIES } from "@/lib/data"
import PropCard from "@/components/PropCard"

export const metadata: Metadata = {
  title: "Projekte – Erfolgreich vermittelte Immobilien Schweiz | Skycrowd",
  description: "7+ erfolgreich vermittelte Liegenschaften: Mehrfamilienhäuser, Wohnungen und Wohn-/Geschäftshäuser in Bern, Solothurn und der ganzen Schweiz.",
}
export default function Projekte() {
  return (
    <>
      <section className="bg-navy pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,201,122,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,201,122,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <p className="label text-green-DEFAULT mb-5">Referenzen</p>
          <h1 className="font-serif font-light text-white text-5xl md:text-6xl leading-tight">Erfolgreich <em className="text-green-DEFAULT">vermittelt</em></h1>
          <p className="text-white/55 mt-5 max-w-lg text-[14px] leading-relaxed">Eine Auswahl unserer erfolgreich verkauften Immobilien – Qualität, Präzision und Kundenzufriedenheit als Massstab.</p>
        </div>
      </section>
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROPERTIES.map(p => <PropCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>
      <section className="py-20 bg-navy text-center">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="font-serif text-4xl font-light text-white mb-4">Ihre Immobilie als Nächstes?</h2>
          <p className="text-white/55 text-[14px] mb-8">Vertrauen Sie auf unsere Erfahrung. Kostenlose Erstberatung anfragen.</p>
          <Link href="/kontakt" className="btn-primary">Jetzt anfragen</Link>
        </div>
      </section>
    </>
  )
}
