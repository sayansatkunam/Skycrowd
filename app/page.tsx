import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { PROPERTIES, TEAM, PARTNERS, ARTICLES, STANDORTE, CONTACT } from "@/lib/data"
import PropCard from "@/components/PropCard"

export const metadata: Metadata = {
  title: "Skycrowd Immobilien – Ihr Premium-Partner für Ankauf, Verkauf & Finanzierung in der Schweiz",
  description: "Nachhaltige Werte. Zukunftsorientierte Visionen. Eidg. anerkannte Immobilienbewertung, diskrete Vermarktung und individuelle Finanzierungslösungen – Skycrowd Immobilien.",
}

export default function Home() {
  const featProp = PROPERTIES.slice(0, 3)
  const featArt = ARTICLES.slice(0, 3)

  return (
    <>
      {/* ─── HERO ──────────────────────────────────────────── */}
      <section className="relative min-h-screen bg-navy overflow-hidden flex flex-col">
        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,201,122,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(0,201,122,0.035)_1px,transparent_1px)] bg-[size:72px_72px]" />
        {/* Noise grain */}
        <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjY1IiBudW1PY3RhdmVzPSIzIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIvPjwvc3ZnPg==')]" />
        {/* Left accent */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-green-DEFAULT/30 to-transparent" />

        <div className="relative flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full px-6 lg:px-10 pt-28 pb-0">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left col */}
            <div className="lg:col-span-7">
              <p className="label text-green-DEFAULT mb-8 tracking-[0.25em]">Immobilien Schweiz · Bern · Köniz · Zürich</p>
              <h1 className="font-serif font-light text-white leading-[0.95]">
                <span className="block text-[clamp(3rem,7vw,5.5rem)]">Nachhaltige</span>
                <span className="block text-[clamp(3rem,7vw,5.5rem)] text-green-DEFAULT italic">Werte.</span>
                <span className="block text-[clamp(3rem,7vw,5.5rem)] mt-1">Zukunfts­</span>
                <span className="block text-[clamp(3rem,7vw,5.5rem)]">orientierte</span>
                <span className="block text-[clamp(3rem,7vw,5.5rem)] text-green-DEFAULT italic">Visionen.</span>
              </h1>
            </div>

            {/* Right col */}
            <div className="lg:col-span-5">
              <div className="border-l-2 border-green-DEFAULT pl-7 mb-10">
                <p className="text-white/90 text-[1.05rem] font-light leading-relaxed mb-2">
                  Immobilien – Ankauf, Verkauf & Finanzierung.
                </p>
                <p className="text-white/50 text-[0.9rem] leading-relaxed">
                  Mit eidg. Bewertungsexpertise und bankenseitigem Know-how gestalten wir Ihre Immobilienzukunft.
                </p>
              </div>

              <div className="flex flex-col gap-3 mb-10">
                <Link href="/kontakt" className="btn-primary self-start">
                  Kostenlose Immobilienbewertung
                </Link>
                <Link href="/projekte" className="btn-ghost self-start">
                  Unsere Referenzen ansehen
                </Link>
              </div>

              <div className="flex flex-col gap-2.5">
                <a href={`tel:${CONTACT.phoneRaw}`} className="flex items-center gap-3 text-white/45 hover:text-green-DEFAULT transition-colors text-[13px]">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  {CONTACT.phone}
                </a>
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 text-white/45 hover:text-green-DEFAULT transition-colors text-[13px]">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  {CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative w-full border-t border-white/8 grid grid-cols-2 md:grid-cols-4 mt-16">
          {[
            { n: "15+", l: "Jahre Erfahrung" },
            { n: "7+", l: "Erfolgreich vermittelt" },
            { n: "Eidg.", l: "Bewertungsexperte" },
            { n: "100%", l: "Persönliche Betreuung" },
          ].map((s) => (
            <div key={s.l} className="text-center py-7 border-r border-white/8 last:border-r-0 [&:nth-child(2)]:border-r-0 md:[&:nth-child(2)]:border-r">
              <p className="font-serif text-[2.2rem] font-light text-green-DEFAULT leading-none">{s.n}</p>
              <p className="text-[11px] text-white/40 mt-2 tracking-wide">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── SERVICES ──────────────────────────────────────── */}
      <section className="py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
            <div className="max-w-lg">
              <p className="label mb-4">Unsere Leistungen</p>
              <h2 className="font-serif font-light text-navy text-4xl md:text-5xl leading-tight">
                Ihr vollständiger<br /><em>Immobilien-Partner</em>
              </h2>
              <div className="divider" />
            </div>
            <p className="text-stone-500 text-[14px] leading-relaxed max-w-xs">
              Wir sind der einzige Anbieter in der Region, der Ankauf, Verkauf und Finanzierung aus einer Hand anbietet.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-0 border border-stone-200">
            {[
              {
                num: "01", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
                title: "Immobilien verkaufen",
                desc: "Präzise Bewertung, professionelle Vermarktung und diskrete Käufersuche – vom Erstgespräch bis zum Notartermin.",
                href: "/immobilien-verkaufen",
                cta: "Immobilie bewerten lassen",
              },
              {
                num: "02", icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
                title: "Immobilien kaufen & ankaufen",
                desc: "Eigenheim oder Renditeobjekt: Wir erschliessen On-Market- und Off-Market-Angebote für Sie – auch Mehrfamilienhäuser.",
                href: "/immobilien-kaufen",
                cta: "Suchauftrag erteilen",
              },
              {
                num: "03", icon: "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z",
                title: "Finanzierung & Hypothek",
                desc: "SARON oder Festhypothek, Tragbarkeit, Amortisation – individuelle Lösungen aus 10+ Jahren Banking-Erfahrung.",
                href: "/finanzierung",
                cta: "Finanzierung berechnen",
              },
            ].map((s, i) => (
              <Link key={s.title} href={s.href} className={`group block p-10 border-stone-200 hover:bg-navy transition-colors duration-300 ${i < 2 ? "border-r" : ""}`}>
                <div className="flex items-start justify-between mb-8">
                  <span className="font-serif text-6xl font-light text-stone-100 group-hover:text-white/10 transition-colors leading-none">{s.num}</span>
                  <div className="w-10 h-10 border border-stone-200 group-hover:border-green-DEFAULT flex items-center justify-center transition-colors">
                    <svg className="w-5 h-5 text-green-DEFAULT" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={s.icon} />
                    </svg>
                  </div>
                </div>
                <h3 className="font-serif text-xl font-light text-navy group-hover:text-white transition-colors mb-3">{s.title}</h3>
                <p className="text-stone-500 group-hover:text-white/60 text-[13px] leading-relaxed transition-colors mb-6">{s.desc}</p>
                <span className="text-green-DEFAULT text-[12px] font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                  {s.cta} <span className="text-lg leading-none">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROJECTS ──────────────────────────────────────── */}
      <section className="py-28 bg-navy">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-8">
            <div>
              <p className="label text-green-DEFAULT mb-4">Erfolgreich vermittelt</p>
              <h2 className="font-serif font-light text-white text-4xl md:text-5xl">
                Unsere <em className="text-green-DEFAULT">Referenzen</em>
              </h2>
            </div>
            <Link href="/projekte" className="btn-ghost self-start md:self-auto">Alle Projekte ansehen</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {featProp.map(p => <PropCard key={p.id} p={p} dark />)}
          </div>
        </div>
      </section>

      {/* ─── WHY US ────────────────────────────────────────── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <p className="label mb-4">Warum Skycrowd</p>
              <h2 className="font-serif font-light text-navy text-4xl md:text-5xl leading-tight mb-4">
                Mehr als ein Makler –<br /><em>Ihr Deal-Partner</em>
              </h2>
              <div className="divider" />
              <p className="text-stone-500 text-[14px] leading-relaxed mt-4 mb-10 max-w-md">
                Wir kombinieren eidgenösslich anerkannte Immobilienbewertung mit bankenseitigem Finanzierungswissen. Das macht uns einzigartig im Schweizer Markt.
              </p>
              <div className="space-y-7">
                {[
                  { t: "Eidg. dipl. Immobilienbewerter", d: "Sanji Satkunam ist eidgenössisch anerkannter Bewerter – höchste Fachkompetenz für präzise Marktwertanalysen." },
                  { t: "Banking & Finance Expertise", d: "Sayan Satkunam bringt 10+ Jahre Bankenerfahrung: Hypotheken, Finanzierungsstrategien, Marktanalysen." },
                  { t: "Diskret – persönlich – vor Ort", d: "Kein Callcenter, keine Delegierung. Sie arbeiten direkt mit einem der zwei Gründer zusammen." },
                  { t: "Off-Market-Zugang", d: "Unser Netzwerk erschliesst Angebote, die nie auf Homegate erscheinen. Exklusiv für unsere Kunden." },
                ].map(item => (
                  <div key={item.t} className="flex gap-4">
                    <div className="w-5 h-5 flex-shrink-0 mt-0.5">
                      <svg className="w-5 h-5 text-green-DEFAULT" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-navy text-[14px] mb-1">{item.t}</h4>
                      <p className="text-stone-500 text-[13px] leading-relaxed">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/ueber-uns" className="btn-secondary mt-10">Mehr über uns erfahren</Link>
            </div>

            {/* Quote + mission */}
            <div className="relative">
              <div className="bg-navy p-12 relative overflow-hidden">
                <div className="absolute top-6 right-6 w-24 h-24 border border-green-DEFAULT/10 rounded-full" />
                <div className="absolute -bottom-8 -left-8 w-40 h-40 border border-white/5 rounded-full" />
                <div className="relative">
                  <svg className="w-10 h-10 text-green-DEFAULT/40 mb-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <blockquote className="font-serif text-[1.2rem] font-light text-white/90 leading-relaxed italic mb-8">
                    Unsere Mission ist es, Exzellenz im Immobilienbereich neu zu definieren – mit massgeschneiderten Lösungen, die unsere Kunden befähigen, selbstbewusste und fundierte Entscheidungen zu treffen.
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-px bg-green-DEFAULT" />
                    <span className="text-white/40 text-[12px] tracking-wide">Unsere Mission</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-24 h-24 border border-green-DEFAULT/20 -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── TEAM ──────────────────────────────────────────── */}
      <section className="py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-xl mx-auto mb-16">
            <p className="label mb-4">Unser Team</p>
            <h2 className="font-serif font-light text-navy text-4xl md:text-5xl">Ihre Experten</h2>
            <div className="divider mx-auto" />
            <p className="text-stone-500 text-[14px] leading-relaxed mt-4">Geprägt von Professionalität, Herzlichkeit und gelebter Transparenz.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-10 max-w-3xl mx-auto">
            {TEAM.map(m => (
              <div key={m.slug} className="bg-white border border-stone-100 p-8 group">
                <div className="relative w-24 h-24 mb-6 overflow-hidden">
                  <Image src={m.image} alt={m.name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="mb-1">
                  <span className="label text-green-DEFAULT">{m.credentials}</span>
                </div>
                <h3 className="font-serif text-2xl font-light text-navy mt-1 mb-0.5">{m.name}</h3>
                <p className="text-stone-400 text-[12px] mb-4">{m.specialization}</p>
                <p className="text-stone-500 text-[13px] leading-relaxed mb-5">{m.bio.slice(0, 140)}…</p>
                <div className="flex flex-col gap-1.5">
                  {m.focus.slice(0, 3).map(f => (
                    <div key={f} className="flex items-center gap-2 text-[12px] text-stone-500">
                      <div className="w-1 h-1 bg-green-DEFAULT rounded-full flex-shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-5 border-t border-stone-100">
                  <a href={`tel:${m.phoneRaw}`} className="text-[13px] text-navy font-medium hover:text-green-DEFAULT transition-colors flex items-center gap-2">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    {m.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HYPOTHEK CTA ──────────────────────────────────── */}
      <section className="py-20 bg-green-DEFAULT">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center gap-10 justify-between">
          <div>
            <p className="text-white/70 text-[10px] tracking-[0.22em] uppercase font-medium mb-3">Kostenlos & unverbindlich</p>
            <h2 className="font-serif font-light text-white text-3xl md:text-4xl">Wie viel können Sie sich leisten?</h2>
            <p className="text-white/75 text-[14px] mt-2">SARON, Festhypothek, Tragbarkeit & SNB-Stresstest auf einen Blick.</p>
          </div>
          <Link href="/hypothekenrechner" className="bg-white text-navy font-medium text-[13px] px-8 py-3.5 hover:bg-cream transition-colors flex-shrink-0">
            Hypothekenrechner öffnen →
          </Link>
        </div>
      </section>

      {/* ─── RATGEBER ──────────────────────────────────────── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <p className="label mb-4">Ratgeber & Wissen</p>
              <h2 className="font-serif font-light text-navy text-4xl md:text-5xl">
                Immobilien-Wissen<br /><em>aus Expertenhand</em>
              </h2>
            </div>
            <Link href="/ratgeber" className="btn-secondary self-start md:self-auto">Alle Artikel lesen</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {featArt.map(a => (
              <Link key={a.slug} href={`/ratgeber/${a.slug}`} className="group bg-cream border border-stone-100 p-8 card-hover block">
                <span className="label text-green-DEFAULT">{a.category}</span>
                <h3 className="font-serif text-[1.2rem] font-light text-navy mt-3 mb-3 leading-snug group-hover:text-green-DEFAULT transition-colors">{a.title}</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed mb-6">{a.excerpt}</p>
                <div className="flex items-center justify-between text-[11px] text-stone-400 border-t border-stone-200 pt-4">
                  <span>{a.readMin} Min. Lesezeit</span>
                  <span className="text-green-DEFAULT group-hover:translate-x-1 transition-transform inline-block font-medium">Lesen →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PARTNERS ──────────────────────────────────────── */}
      <section className="py-16 border-y border-stone-100 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="text-center text-[10px] font-medium tracking-[0.22em] uppercase text-stone-400 mb-10">
            Vertrauenswürdige Partner für Immobilien- & Rechtskompetenz
          </p>
          <div className="flex flex-wrap items-center justify-center gap-16">
            {PARTNERS.map(p => (
              <div key={p.alt} className="opacity-40 hover:opacity-80 transition-opacity duration-300">
                <Image src={p.src} alt={p.alt} width={140} height={52} className="h-9 w-auto object-contain grayscale" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STANDORTE ─────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <p className="label mb-4">Lokale Expertise</p>
          <h2 className="font-serif font-light text-navy text-4xl mb-4">Wo wir tätig sind</h2>
          <div className="divider mx-auto" />
          <p className="text-stone-500 text-[14px] mt-4 mb-10 max-w-md mx-auto">Regionale Marktexpertise – von Köniz über Bern bis Zürich.</p>
          <div className="flex flex-wrap justify-center gap-3">
            {STANDORTE.map(s => (
              <Link key={s.ort} href={`/standorte/${s.ort}`}
                className={`px-6 py-3 text-[13px] font-medium border transition-colors duration-200 ${s.priority === 1 ? "border-green-DEFAULT text-green-700 bg-green-50 hover:bg-green-DEFAULT hover:text-white" : "border-stone-200 text-stone-600 hover:border-navy hover:text-navy"}`}>
                {s.name}
                {s.priority === 1 && <span className="ml-2 text-[10px] text-green-DEFAULT">★</span>}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─────────────────────────────────────── */}
      <section className="py-28 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,201,122,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,201,122,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-green-DEFAULT/25 to-transparent" />
        <div className="relative max-w-3xl mx-auto px-6 lg:px-10 text-center">
          <p className="label text-green-DEFAULT mb-6">Jetzt starten</p>
          <h2 className="font-serif font-light text-white text-4xl md:text-6xl leading-tight mb-8">
            Ihre Immobilie in<br /><em className="text-green-DEFAULT">besten Händen.</em>
          </h2>
          <p className="text-white/55 text-[15px] leading-relaxed mb-10 max-w-md mx-auto">
            Kostenlose Erstberatung, diskrete Abwicklung und maximaler Erfolg beim Kauf, Verkauf oder der Finanzierung Ihrer Liegenschaft.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/kontakt" className="btn-primary px-10">Kostenlose Beratung anfragen</Link>
            <Link href={`tel:${CONTACT.phoneRaw}`} className="btn-ghost px-10">{CONTACT.phone}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
