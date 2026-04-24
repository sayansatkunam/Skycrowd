import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { TEAM, CONTACT } from "@/lib/data"

export const metadata: Metadata = {
  title: "Über uns – Sanji & Sayan Satkunam | Skycrowd Immobilien",
  description: "Lernen Sie das Team von Skycrowd kennen. Sanji Satkunam ist eidg. Immobilienbewerter, Sayan Satkunam Experte für Banking & Finance. 25+ Jahre kombinierte Erfahrung.",
}

export default function UeberUns() {
  return (
    <>
      <section className="bg-navy pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,201,122,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,201,122,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <p className="label text-green-DEFAULT mb-5">Über uns</p>
          <h1 className="font-serif font-light text-white text-5xl md:text-6xl max-w-2xl leading-tight">
            Professionalität,<br />Herzlichkeit &<br /><em className="text-green-DEFAULT">Transparenz.</em>
          </h1>
          <p className="text-white/55 mt-6 max-w-md text-[14px] leading-relaxed">Zwei Experten, ein Ziel: Ihr Immobilienerfolg in der Schweiz.</p>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-2 gap-10">
          <div className="bg-navy p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 border-b border-l border-green-DEFAULT/10" />
            <p className="label text-green-DEFAULT mb-4">Mission</p>
            <h2 className="font-serif text-3xl font-light text-white mb-6">Unsere Mission</h2>
            <p className="text-white/65 text-[14px] leading-relaxed">Unsere Mission ist es, Exzellenz im Bereich Immobilien- und Finanzdienstleistungen neu zu definieren. Wir bieten massgeschneiderte Lösungen, die unsere Kunden befähigen, selbstbewusste und fundierte Entscheidungen zu treffen – mit Transparenz und Integrität in jeder Phase.</p>
          </div>
          <div className="bg-cream border border-stone-100 p-10">
            <p className="label mb-4">Vision</p>
            <h2 className="font-serif text-3xl font-light text-navy mb-6">Unsere Vision</h2>
            <p className="text-stone-500 text-[14px] leading-relaxed">Den Massstab für Exzellenz im Schweizer Immobilienmarkt zu setzen. Wir streben danach, der vertrauenswürdige Name zu sein, an den sich Privatpersonen und Unternehmen wenden – für Kauf, Verkauf und Finanzierung ihrer wichtigsten Vermögenswerte.</p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <p className="label mb-4">Unser Team</p>
            <h2 className="font-serif font-light text-navy text-4xl md:text-5xl">Ihre Experten</h2>
            <div className="w-9 h-px bg-green-DEFAULT mx-auto mt-4" />
          </div>
          <div className="space-y-20">
            {TEAM.map((m, i) => (
              <div key={m.slug} className={`grid md:grid-cols-2 gap-14 items-center ${i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""}`}>
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  <div className="relative aspect-[4/5] max-w-sm mx-auto overflow-hidden bg-stone-100">
                    <Image src={m.image} alt={m.name} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <p className="font-serif text-2xl text-white font-light">{m.name}</p>
                      <p className="text-green-DEFAULT text-[12px] font-medium mt-1">{m.role}</p>
                    </div>
                  </div>
                </div>
                <div className={i % 2 === 1 ? "md:order-1" : ""}>
                  <p className="label text-green-DEFAULT mb-2">{m.credentials}</p>
                  <h3 className="font-serif text-3xl font-light text-navy mb-1">{m.name}</h3>
                  <p className="text-stone-400 text-[13px] mb-8">{m.specialization} · {m.yearsExp}+ Jahre Erfahrung</p>
                  <p className="text-stone-600 text-[14px] leading-relaxed mb-8">{m.bio}</p>
                  <div className="mb-8">
                    <h4 className="text-[11px] font-medium text-navy uppercase tracking-[0.15em] mb-4">Schwerpunkte</h4>
                    <ul className="space-y-2">
                      {m.focus.map(f => (
                        <li key={f} className="flex items-center gap-3 text-[13px] text-stone-600">
                          <div className="w-1.5 h-1.5 bg-green-DEFAULT rounded-full flex-shrink-0" />{f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a href={`tel:${m.phoneRaw}`} className="btn-secondary">{m.phone}</a>
                    <a href={`mailto:${m.email}`} className="btn-secondary">{m.email}</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-navy text-center">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="font-serif text-4xl font-light text-white mb-4">Lernen Sie uns persönlich kennen</h2>
          <p className="text-white/55 text-[14px] mb-8">Kostenloses Erstgespräch – unverbindlich, persönlich, vertraulich.</p>
          <Link href="/kontakt" className="btn-primary">Gespräch anfragen</Link>
        </div>
      </section>
    </>
  )
}
