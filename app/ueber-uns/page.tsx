import Link from "next/link"
import Image from "next/image"
import Reveal from "@/components/Reveal"
import { TEAM, COMPANY, CONTACT } from "@/lib/data"
import { meta } from "@/lib/seo"

export const metadata = meta({
  title: "Über Skycrowd AG — Wer wir sind | Skycrowd",
  description: "Skycrowd AG — Schweizer Haus für Immobilienvermittlung und Finanzierung mit Sitz in Köniz. Geführt von zwei Brüdern mit Banking- und Immobilien-Hintergrund.",
  path: "/ueber-uns",
})

export default function Page() {
  return (
    <>
      <section className="bg-cream pt-24 lg:pt-32 pb-24">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Über Skycrowd</p>
            <h1 className="font-serif font-light text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.97] mb-7 max-w-4xl">Ein <em className="italic">unabhängiges</em> Schweizer Haus für Immobilien und Finanzierung.</h1>
            <p className="text-ink-muted text-lg max-w-2xl leading-relaxed">Skycrowd AG wurde 2025 in Köniz gegründet. Geführt von zwei Brüdern, Sayan und Sajeevan Satkunam, mit Banking- und Immobilien-Hintergrund.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Werte</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] mb-16 max-w-3xl">Was uns leitet.</h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-px bg-line">
            {[
              { t: "Substanz statt Volumen", d: "Wenige Mandate, persönlich geführt. Keine Massenproduktion, keine Rabattschlachten — sondern Qualität, die unter dem Strich überzeugt." },
              { t: "Diskretion als Grundhaltung", d: "Was Sie uns anvertrauen, bleibt vertraulich. Off-Market ist kein Marketing-Begriff bei uns, sondern täglich praktizierte Realität." },
              { t: "Banking-Disziplin", d: "Wir kalkulieren konservativ, dokumentieren sauber und kommunizieren präzise. Kein Schönreden, keine geschönten Wunschpreise." },
            ].map(c => (
              <div key={c.t} className="bg-white p-7 lg:p-9 h-full">
                <h3 className="font-serif text-2xl font-light mb-4">{c.t}</h3>
                <p className="text-[13px] text-ink-muted leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-cream">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Geschäftsführung</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] mb-16 max-w-3xl">Wer Skycrowd führt.</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-7">
            {TEAM.map((m, i) => (
              <Reveal key={m.slug} delay={i * 100}>
                <Link href={`/team/${m.slug}`} className="block bg-white border border-line p-7 lg:p-9 hover:border-brand transition-colors group">
                  <div className="flex gap-5 items-start">
                    <Image src={m.image} alt={m.name} width={120} height={120} className="rounded-full bg-line flex-shrink-0" />
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand mb-2">— {m.role}</p>
                      <h3 className="font-serif text-2xl font-light mb-2 group-hover:text-brand transition-colors">{m.name}</h3>
                      <p className="text-[12px] text-ink-mute2 mb-4">{m.title}</p>
                      <p className="text-[13px] text-ink-muted leading-relaxed line-clamp-3">{m.bio}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white border-t border-line">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-10">
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Unternehmen</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-[13px]">
            <div><p className="text-ink-mute2 mb-2">Rechtsform</p><p className="text-ink">{COMPANY.rechtsform}</p></div>
            <div><p className="text-ink-mute2 mb-2">Sitz</p><p className="text-ink">{COMPANY.rechtssitz}</p></div>
            <div><p className="text-ink-mute2 mb-2">UID</p><p className="text-ink font-mono text-[12px]">{COMPANY.uid}</p></div>
            <div><p className="text-ink-mute2 mb-2">HR-Nummer</p><p className="text-ink font-mono text-[12px]">{COMPANY.hr}</p></div>
            <div><p className="text-ink-mute2 mb-2">Eingetragen</p><p className="text-ink">{COMPANY.hrSeit}</p></div>
            <div><p className="text-ink-mute2 mb-2">Aktienkapital</p><p className="text-ink">{COMPANY.kapital}</p></div>
            <div><p className="text-ink-mute2 mb-2">Adresse</p><p className="text-ink">{CONTACT.full}</p></div>
            <div><p className="text-ink-mute2 mb-2">Kontakt</p><p className="text-ink">{CONTACT.email}</p></div>
          </div>
        </div>
      </section>
    </>
  )
}
