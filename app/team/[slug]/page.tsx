import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import Reveal from "@/components/Reveal"
import { TEAM } from "@/lib/data"
import { meta } from "@/lib/seo"

interface Params { slug: string }

export async function generateStaticParams() {
  return TEAM.map(t => ({ slug: t.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const t = TEAM.find(x => x.slug === slug)
  if (!t) return {}
  return meta({ title: `${t.name} — ${t.role} | Skycrowd AG`, description: t.bio.slice(0, 160), path: `/team/${slug}`, image: t.image })
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const m = TEAM.find(x => x.slug === slug)
  if (!m) notFound()

  return (
    <>
      <section className="bg-cream pt-24 lg:pt-32 pb-24">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-10 grid md:grid-cols-[280px_1fr] gap-12 items-start">
          <Reveal>
            <div className="aspect-square overflow-hidden bg-line">
              <Image src={m.image} alt={m.name} width={600} height={600} className="w-full h-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— {m.role}</p>
            <h1 className="font-serif font-light text-[clamp(2.2rem,4.5vw,4rem)] leading-[1.05] mb-3">{m.name}</h1>
            <p className="text-ink-muted text-lg mb-7">{m.title} · {m.spec}</p>
            <p className="font-serif text-2xl font-light italic text-brand leading-snug border-l-2 border-brand pl-5 mb-7">"{m.quote}"</p>
            <div className="flex flex-wrap gap-5 text-[13px] text-ink-muted pt-5 border-t border-line">
              <a href={`tel:${m.phoneRaw}`} className="hover:text-brand">{m.phone}</a>
              <a href={`mailto:${m.email}`} className="hover:text-brand">{m.email}</a>
              <span>Sprachen: {m.languages.join(" · ")}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-[760px] mx-auto px-5 lg:px-10">
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Hintergrund</p>
          <h2 className="font-serif font-light text-3xl mb-7">Über {m.name.split(" ")[0]}</h2>
          <p className="text-ink-muted text-lg leading-relaxed mb-10">{m.bio}</p>
          <h3 className="font-serif text-xl mb-5">Schwerpunkte</h3>
          <ul className="space-y-2.5">
            {m.focus.map(f => (
              <li key={f} className="flex gap-3 text-[14px] text-ink"><span className="text-brand mt-1">→</span><span>{f}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 bg-cream">
        <div className="max-w-[760px] mx-auto px-5 lg:px-10">
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Familie & Vision</p>
          <h2 className="font-serif font-light text-3xl mb-7">Zwei Brüder, eine Vision.</h2>
          <p className="text-ink-muted text-lg leading-relaxed mb-5">Sayan und Sajeevan Satkunam haben Skycrowd 2025 in Köniz gegründet. Was die beiden Brüder verbindet: Banking-Disziplin, Markterfahrung und der Anspruch, Immobilientransaktionen mit der Sorgfalt zu führen, die das Vermögen ihrer Mandanten verdient.</p>
          <p className="text-ink-muted text-lg leading-relaxed">Sayan steht für die finanzwirtschaftliche Seite — Hypothekarstrategien, Bewertungslogik, Investorenperspektive. Sajeevan bringt operative Tiefe — Marktwertanalyse, Verkaufsführung, Bauleitung bei Sanierungsprojekten. Diese Komplementarität ist kein Marketing-Konstrukt, sondern Familienstruktur. Sie merken es im ersten Gespräch.</p>
        </div>
      </section>
    </>
  )
}
