import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import Reveal from "@/components/Reveal"
import { STANDORTE } from "@/lib/data"
import { meta } from "@/lib/seo"

interface Params { ort: string }

export async function generateStaticParams() {
  return STANDORTE.map(s => ({ ort: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { ort } = await params
  const s = STANDORTE.find(x => x.slug === ort)
  if (!s) return {}
  return meta({ title: s.title, description: s.metaDesc, path: `/standorte/${s.slug}` })
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { ort } = await params
  const s = STANDORTE.find(x => x.slug === ort)
  if (!s) notFound()

  return (
    <>
      <section className="relative bg-ink text-white pt-24 lg:pt-36 pb-24 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image src={s.image} alt={s.name} fill className="object-cover opacity-30" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink to-ink/40" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-cream/70 mb-6">— Standort · {s.kanton}</p>
            <h1 className="font-serif font-light text-[clamp(2.4rem,5.5vw,5rem)] leading-[0.97] max-w-4xl">Immobilien<br/><em className="italic">{s.name}</em></h1>
            <p className="mt-7 text-cream/85 text-lg lg:text-xl max-w-3xl leading-relaxed font-light">{s.intro}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 grid lg:grid-cols-3 gap-px bg-line">
          <div className="bg-white p-9">
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand mb-5">— Einfamilienhäuser</p>
            <p className="font-serif text-3xl font-light text-ink">{s.markt.efh}</p>
          </div>
          <div className="bg-white p-9">
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand mb-5">— Eigentumswohnungen</p>
            <p className="font-serif text-3xl font-light text-ink">{s.markt.whg}</p>
          </div>
          <div className="bg-white p-9">
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand mb-5">— Mehrfamilienhäuser</p>
            <p className="font-serif text-3xl font-light text-ink">{s.markt.mfh}</p>
          </div>
        </div>
        <p className="max-w-[1400px] mx-auto px-5 lg:px-10 text-[13px] text-ink-muted italic pt-6">{s.marktNote}</p>
      </section>

      <section className="py-24 bg-cream">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 grid lg:grid-cols-2 gap-12">
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Quartiere & Lagen</p>
            <h2 className="font-serif font-light text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.1] mb-7">Was {s.name} so besonders macht.</h2>
            <ul className="space-y-2.5">
              {s.highlights.map(h => (
                <li key={h} className="flex gap-3 text-[14px] text-ink"><span className="text-brand mt-1">→</span><span>{h}</span></li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-9 h-fit">
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand mb-5">— Quartiere</p>
            <div className="flex flex-wrap gap-2">
              {s.quartiere.map(q => (
                <span key={q} className="px-3 py-1.5 bg-cream text-[12px] text-ink">{q}</span>
              ))}
            </div>
            <div className="mt-7 grid grid-cols-2 gap-5 text-[12px]">
              <div>
                <p className="text-ink-mute2">Einwohner</p>
                <p className="font-serif text-2xl text-ink">{s.population.toLocaleString("de-CH")}</p>
              </div>
              <div>
                <p className="text-ink-mute2">Fläche</p>
                <p className="font-serif text-2xl text-ink">{s.area} km²</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-brand text-white">
        <div className="max-w-[900px] mx-auto px-5 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-serif font-light text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] mb-7">Bewertung Ihrer Immobilie in {s.name}.</h2>
            <p className="text-white/85 text-lg mb-10 max-w-xl mx-auto leading-relaxed">Aktueller Marktwert in 24 Stunden — kostenlos und unverbindlich.</p>
            <Link href="/bewertung" className="inline-flex items-center bg-white text-brand px-8 py-4 text-[13px] font-medium hover:bg-cream transition-colors">Kostenlose Bewertung starten</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
