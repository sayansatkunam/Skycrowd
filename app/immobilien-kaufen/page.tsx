import Link from "next/link"
import Image from "next/image"
import Reveal from "@/components/Reveal"
import FAQ from "@/components/FAQ"
import { meta, faqSchema } from "@/lib/seo"

export const metadata = meta({
  title: "Immobilie kaufen Schweiz — Off-Market-Zugang | Skycrowd AG",
  description: "Kaufen Sie Ihre Wunschimmobilie mit Skycrowd. Zugang zu Objekten, die nicht öffentlich inseriert sind. Persönliche Begleitung, ehrliche Beratung.",
  path: "/immobilien-kaufen",
})

const FAQS = [
  { q: "Was ist der Vorteil eines Käufer-Mandats?", a: "Statt selbst auf Plattformen zu suchen, formulieren wir Ihre Suchkriterien präzise und gleichen unser Off-Market-Netzwerk und aktive Inserate ab. Sie sparen Wochen Recherche und erhalten frühzeitig Zugang zu noch nicht inserierten Objekten." },
  { q: "Welche Regionen deckt Skycrowd ab?", a: "Schwerpunkt ist der Grossraum Bern (Köniz, Liebefeld, Bern, Belp). Bei Mehrfamilienhäusern und Premium-Objekten sind wir schweizweit tätig — mit Spezialisten-Netzwerk in Zürich, Zug und der Westschweiz." },
  { q: "Wann lohnt sich Off-Market für Käufer?", a: "Wenn Sie ungestört, in Ruhe und ohne Bieterwettbewerb kaufen wollen. Off-Market-Objekte werden gezielt einem kleinen Käuferkreis angeboten — ohne Plattformhektik." },
  { q: "Begleitet Skycrowd auch die Finanzierung?", a: "Ja. Auf Wunsch verbinden wir den Kauf mit einer unabhängigen Finanzierungsstrategie über unser Bankenpartnernetz — alles aus einer Hand." },
]

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(FAQS)) }} />

      <section className="relative bg-ink text-white pt-24 lg:pt-36 pb-24 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=2400&q=80&auto=format&fit=crop" alt="" fill className="object-cover opacity-30" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink to-ink/40" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-cream/70 mb-6">— Leistung 02 / Kaufen</p>
            <h1 className="font-serif font-light text-[clamp(2.4rem,5.5vw,5rem)] leading-[0.97] max-w-4xl">Ihre Immobilie. <em className="italic">Bevor</em> sie inseriert wird.</h1>
            <p className="mt-7 text-cream/85 text-lg lg:text-xl max-w-2xl leading-relaxed font-light">Mit einem Käufer-Mandat erhalten Sie früh Zugang zu Objekten ausserhalb der Plattformen — vom Erstwohnsitz bis zur Renditeliegenschaft.</p>
            <div className="mt-10"><Link href="/kontakt" className="inline-flex items-center bg-white text-ink px-7 py-4 text-[13px] font-medium hover:bg-cream transition-colors">Käufer-Mandat anfragen <span className="ml-2">→</span></Link></div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-10">
          <div className="grid md:grid-cols-3 gap-px bg-line">
            {[
              { t: "Off-Market-Zugang", d: "Wir kennen Eigentümer und Family Offices, die diskret verkaufen wollen — Plattformen sehen diese Objekte nie." },
              { t: "Suchprofil-Matching", d: "Sie definieren Lage, Budget, Typ und Must-Haves. Wir gleichen täglich automatisiert und manuell ab." },
              { t: "Verhandlung mit Augenmass", d: "Wir verhandeln nüchtern und im Sinn der Substanz — ohne Showdown, ohne Drama." },
            ].map(c => (
              <div key={c.t} className="bg-white p-9">
                <h3 className="font-serif text-2xl font-light mb-4">{c.t}</h3>
                <p className="text-[13px] text-ink-muted leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-cream">
        <div className="max-w-[900px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Häufige Fragen</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] mb-14">Antworten zum Kaufprozess.</h2>
          </Reveal>
          <FAQ items={FAQS} />
        </div>
      </section>
    </>
  )
}
