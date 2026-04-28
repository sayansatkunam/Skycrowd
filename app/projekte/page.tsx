import Reveal from "@/components/Reveal"
import PropertyCard from "@/components/PropertyCard"
import { PROPERTIES } from "@/lib/data"
import { meta } from "@/lib/seo"

export const metadata = meta({
  title: "Referenzen & Projekte — Vermittelte Immobilien | Skycrowd AG",
  description: "Auswahl unserer erfolgreich vermittelten Liegenschaften. Mehrfamilienhäuser, Wohn- und Geschäftshäuser, Eigentumswohnungen.",
  path: "/projekte",
})

export default function Page() {
  return (
    <>
      <section className="bg-cream pt-24 lg:pt-32 pb-12">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Referenzen</p>
            <h1 className="font-serif font-light text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.97] mb-7 max-w-4xl">Vermittelt. Verkauft. <em className="italic">Vertraut.</em></h1>
            <p className="text-ink-muted text-lg max-w-2xl leading-relaxed">Eine Auswahl unserer Referenzen aus den letzten Jahren. Jedes Mandat wurde mit derselben Sorgfalt geführt.</p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 lg:pb-32 bg-cream">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PROPERTIES.map((p, i) => (
            <Reveal key={p.id} delay={i * 60}>
              <PropertyCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
