import type { Metadata } from "next"
import Link from "next/link"
import { PROPERTIES } from "@/lib/data"
import PropCard from "@/components/PropCard"
export const metadata: Metadata = { title: "Gewerbeimmobilien Schweiz – Kauf, Verkauf & Beratung | Skycrowd", description: "Büros, Läden und gemischte Liegenschaften in der Schweiz. Kompetente Beratung bei Kauf und Verkauf von Gewerbeimmobilien." }
export default function Page() {
  return (
    <>
      <section className="bg-navy pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,201,122,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,201,122,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <h1 className="font-serif font-light text-white text-5xl md:text-6xl" dangerouslySetInnerHTML={{ __html: "Gewerbe<em class='text-green-DEFAULT'>immobilien</em>" }} />
          <p className="text-white/55 mt-5 max-w-md text-[14px]">Büros, Läden und gemischte Liegenschaften in der Schweiz. Kompetente Beratung bei Kauf und Verkauf von Gewerbeimmobilien.</p>
          <div className="mt-8"><Link href="/kontakt" className="btn-primary">Beratung anfragen</Link></div>
        </div>
      </section>
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROPERTIES.map(p => <PropCard key={p.id} p={p} />)}
          </div>
          <div className="mt-10 text-center"><Link href="/kontakt" className="btn-secondary">Anfrage stellen</Link></div>
        </div>
      </section>
    </>
  )
}
