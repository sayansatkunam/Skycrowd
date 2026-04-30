import Link from "next/link"
import Image from "next/image"
import ArticleIllustration from "@/components/ArticleIllustration"
import Reveal from "@/components/Reveal"
import PropertyCard from "@/components/PropertyCard"
import FAQ from "@/components/FAQ"
import MarktreportForm from "@/components/MarktreportForm"
import { PROPERTIES, ARTICLES, TESTIMONIALS, STATS, PARTNERS, CONTACT } from "@/lib/data"
import { meta, faqSchema } from "@/lib/seo"

export const metadata = meta({
  title: "Skycrowd AG — Premium Immobilien Bern, Köniz, Liebefeld",
  description: "Premium Immobilienvermittlung, discrete Off-Market-Verkäufe und unabhängige Finanzierungsberatung. Im Raum Bern verwurzelt, schweizweit aktiv.",
  path: "/",
})

const FAQS = [
  { q: "Wie läuft eine Immobilienbewertung bei Skycrowd ab?",
    a: "Sie geben uns Eckdaten zu Lage, Fläche, Baujahr und Zustand. Innerhalb von 24 Stunden erhalten Sie eine fundierte Markteinschätzung auf Basis vergleichbarer Transaktionen, hedonischer Modelle und unserer Marktkenntnis im Raum Bern. Anschliessend besprechen wir Strategie und Zeithorizont in einem persönlichen Gespräch — vertraulich und unverbindlich." },
  { q: "Ist die Bewertung wirklich kostenlos und unverbindlich?",
    a: "Ja. Online-Bewertung und Erstgespräch sind kostenlos. Erst bei einem konkreten Vermarktungsmandat wird ein Mandatsvertrag geschlossen. Sie sind in keiner Phase zu einer Beauftragung verpflichtet." },
  { q: "Was bedeutet Off-Market-Verkauf?",
    a: "Eine Liegenschaft wird gezielt an einen vorqualifizierten Käuferkreis vermittelt — nicht öffentlich auf Plattformen ausgeschrieben. Vorteile: Diskretion, kürzere Verkaufszyklen und Schutz vor unseriösen Anfragen. Geeignet bei sensiblen Lebenssituationen, hochwertigen Objekten oder Verkäufen aus Zeitgründen." },
  { q: "In welchen Regionen ist Skycrowd aktiv?",
    a: "Heimmarkt ist Köniz, Liebefeld, Bern, Belp, Ostermundigen und das gesamte Bern-Mittelland. Bei Mehrfamilienhäusern, Renditeliegenschaften und exklusiven Mandaten arbeiten wir schweizweit, mit Schwerpunkt Bern, Zürich und Zug." },
  { q: "Welche Liegenschaften vermittelt Skycrowd?",
    a: "Eigentumswohnungen, Einfamilien- und Mehrfamilienhäuser, Bauland und Renditeliegenschaften — in allen Preislagen. Spezialisiert sind wir auf Premium-Segment und institutionelle Investoren." },
  { q: "Bietet Skycrowd auch Finanzierungsberatung?",
    a: "Ja. Als unabhängiger Partner verhandeln wir mit über 25 Banken und Versicherungen die optimale Hypothekarstrategie — von SARON über Festhypothek bis zu Tranchen-Mix und Pensionskassenoptimierung." },
]

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(FAQS)) }} />

      {/* HERO */}
      <section className="relative min-h-[88vh] flex items-end overflow-hidden bg-ink">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2400&q=80&auto=format&fit=crop"
            alt="Premium Liegenschaft im Raum Bern"
            fill
            priority
            className="object-cover opacity-65"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-5 lg:px-10 pb-20 lg:pb-28 pt-24 w-full">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-cream/80 mb-6">— Skycrowd AG · Köniz · Gegründet 2025</p>
            <h1 className="font-serif font-light text-white leading-[0.95] text-[clamp(2.6rem,6.5vw,5.5rem)] max-w-5xl">
              Schweizer Immobilien.<br/>
              <em className="font-serif italic text-cream/95">Mit Substanz vermittelt.</em>
            </h1>
            <p className="mt-7 text-cream/85 text-lg lg:text-xl max-w-2xl leading-relaxed font-light">
              Diskreter Verkauf, gezielte Vermittlung und strategische Finanzierungsberatung — im Raum Bern verwurzelt, schweizweit aktiv.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link href="/bewertung" className="inline-flex items-center justify-center bg-white text-ink px-7 py-4 text-[13px] font-medium tracking-wide hover:bg-cream transition-colors">
                Kostenlose Bewertung starten
                <svg className="ml-2 w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </Link>
              <Link href="/projekte" className="inline-flex items-center justify-center border border-white/40 text-white px-7 py-4 text-[13px] font-medium tracking-wide hover:bg-white/10 transition-colors">
                Referenzen ansehen
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="border-y border-line bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 grid grid-cols-2 lg:grid-cols-4 divide-x divide-line">
          {STATS.map(s => (
            <div key={s.label} className="px-5 lg:px-8 py-7 lg:py-10">
              <p className="font-serif text-3xl lg:text-5xl font-light text-brand">{s.value}</p>
              <p className="text-[12px] text-ink-muted mt-2 leading-tight">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INTRO — short */}
      <section className="py-24 lg:py-36 bg-cream">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Wer wir sind</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.05] text-ink">
              Skycrowd ist ein <em className="italic">unabhängiges</em> Schweizer Haus für Immobilien­vermittlung und Finanzierung.
            </h2>
            <p className="mt-7 text-lg text-ink-muted leading-relaxed max-w-2xl">
              Mit Sitz in Köniz arbeiten wir für Eigentümer, Käufer und Investoren, die Substanz, Diskretion und einen klaren Prozess erwarten. Kein Massengeschäft, keine Rabattschlachten, keine Kompromisse beim Mandatsverständnis.
            </p>
            <Link href="/ueber-uns" className="btn-text mt-8 inline-flex">Mehr über Skycrowd <span className="ml-2">→</span></Link>
          </Reveal>
        </div>
      </section>

      {/* LEISTUNGEN — 3 cards */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Leistungen</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] mb-16 max-w-3xl">Drei Säulen. Ein Anspruch: Substanz.</h2>
          </Reveal>
          <div className="grid lg:grid-cols-3 gap-px bg-line">
            {[
              { href: "/immobilien-verkaufen", title: "Verkaufen", lead: "Discrete Vermarktung mit Off-Market-Option, professioneller Inszenierung und vorqualifiziertem Käuferkreis.", num: "01" },
              { href: "/immobilien-kaufen", title: "Kaufen", lead: "Zugang zu Objekten ausserhalb der Plattformen — vom Erstwohnsitz bis zur Renditeliegenschaft.", num: "02" },
              { href: "/finanzierung", title: "Finanzieren", lead: "Unabhängige Hypothekarstrategie. Über 25 Bankenpartner, transparente Konditionsanalyse, langfristig gedacht.", num: "03" },
            ].map((c, i) => (
              <Reveal key={c.href} delay={i * 100}>
                <Link href={c.href} className="block bg-white p-9 lg:p-12 hover:bg-cream transition-colors h-full group">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-ink-mute2 mb-8">{c.num}</p>
                  <h3 className="font-serif text-3xl lg:text-4xl font-light mb-5 group-hover:text-brand transition-colors">{c.title}</h3>
                  <p className="text-ink-muted leading-relaxed mb-8 text-[14px]">{c.lead}</p>
                  <span className="text-[12px] text-brand inline-flex items-center font-medium tracking-wide">Mehr erfahren <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">→</span></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BEWERTUNG CTA */}
      <section className="py-24 lg:py-32 bg-ink text-white">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-10 text-center">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/60 mb-5">— Sofort-Bewertung</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] mb-7">
              In 60 Sekunden zur fundierten <em className="italic">Markteinschätzung</em>.
            </h2>
            <p className="text-cream/75 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Datenbasierte Erstindikation auf Basis vergleichbarer Transaktionen — vertraulich, unverbindlich, innerhalb von 24 Stunden auf Ihrem Schreibtisch.
            </p>
            <Link href="/bewertung" className="inline-flex items-center bg-white text-ink px-8 py-4 text-[13px] font-medium tracking-wide hover:bg-cream transition-colors">
              Bewertung kostenlos starten
              <svg className="ml-2 w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FEATURED PROJEKTE */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
            <Reveal>
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-4">— Auswahl Referenzen</p>
              <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05]">Vermittelt. Verkauft. Vertraut.</h2>
            </Reveal>
            <Link href="/projekte" className="btn-text">Alle Projekte <span className="ml-2">→</span></Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PROPERTIES.slice(0, 3).map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <PropertyCard p={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MARKTREPORT — DIFFERENTIATOR */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Skycrowd Marktreport</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] mb-7">
              Marktdaten, die <em className="italic">vor</em> der nächsten Entscheidung kommen.
            </h2>
            <p className="text-ink-muted text-lg leading-relaxed mb-7">
              Vier Mal im Jahr versenden wir den Skycrowd Marktreport: Preisentwicklung, Transaktions­volumen, Zinsausblick und regionale Indikatoren — datengestützt aufbereitet.
            </p>
            <ul className="space-y-3 mb-2">
              {[
                "Quartalsweise Preisentwicklung nach Region und Segment",
                "Hypothekarzinsen, Spreads und Bankenausblick",
                "Transaktionsvolumen Bern-Mittelland und Schweiz",
                "Konkrete Handlungsoptionen für Eigentümer und Käufer",
              ].map(b => (
                <li key={b} className="flex gap-3 text-[14px] text-ink leading-relaxed">
                  <span className="text-brand mt-1">→</span><span>{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150}>
            <MarktreportForm />
          </Reveal>
        </div>
      </section>

      {/* HEIMMARKT */}
      <section className="py-24 lg:py-32 bg-ink text-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-cream/60 mb-5">— Heimmarkt</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] mb-12 max-w-3xl">Köniz und Liebefeld kennen wir <em className="italic">besser als jede Plattform</em>.</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
            {[
              { o: "Köniz", h: "/standorte/koeniz", n: "01", t: "Hauptsitz · Markt-Tiefe seit Tag 1" },
              { o: "Liebefeld", h: "/standorte/liebefeld", n: "02", t: "Premium-Wohnlagen · Hochwertige Bausubstanz" },
              { o: "Bern", h: "/standorte/bern", n: "03", t: "Stadtwohnungen · Renditeobjekte" },
              { o: "Belp", h: "/standorte/belp", n: "04", t: "Familienhäuser · Aaretal-Lagen" },
            ].map(s => (
              <Link key={s.o} href={s.h} className="bg-ink hover:bg-ink-soft transition-colors p-7 lg:p-9 group">
                <p className="font-mono text-[10px] tracking-[0.18em] text-cream/40 mb-7">{s.n}</p>
                <h3 className="font-serif text-3xl lg:text-4xl font-light mb-3 group-hover:text-cream transition-colors">{s.o}</h3>
                <p className="text-cream/60 text-[13px] leading-relaxed mb-6">{s.t}</p>
                <span className="text-[11px] text-cream inline-flex items-center font-medium tracking-wide">Standort öffnen <span className="ml-1.5 group-hover:translate-x-1 transition-transform">→</span></span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/projekte" className="btn-text text-cream/80 hover:text-white">Alle Standorte <span className="ml-2">→</span></Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Stimmen</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] mb-16 max-w-2xl">Was Mandanten sagen.</h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-px bg-line">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="bg-white p-9 h-full">
                  <p className="font-serif text-2xl font-light leading-snug mb-7">„{t.quote}"</p>
                  <p className="text-[12px] text-ink-muted">{t.author}</p>
                  <p className="text-[11px] text-ink-mute2">{t.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED RATGEBER */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
            <Reveal>
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-4">— Ratgeber</p>
              <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05]">Wissen, das unter dem Strich Geld wert ist.</h2>
            </Reveal>
            <Link href="/ratgeber" className="btn-text">Alle Beiträge <span className="ml-2">→</span></Link>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {ARTICLES.slice(0, 3).map((a, i) => a ? (
              <Reveal key={a.slug} delay={i * 80}>
                <Link href={`/ratgeber/${a.slug}`} className="group block">
                  <div className="overflow-hidden bg-line aspect-[4/3] mb-5">
                    <ArticleIllustration slug={a.slug} className="w-full h-full group-hover:scale-[1.02] transition-transform duration-500" />
                  </div>
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand mb-3">— {a.category}</p>
                  <h3 className="font-serif text-2xl font-light leading-tight group-hover:text-brand transition-colors mb-3">{a.title}</h3>
                  <p className="text-[13px] text-ink-muted leading-relaxed line-clamp-2">{a.excerpt}</p>
                </Link>
              </Reveal>
            ) : null)}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[900px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Häufige Fragen</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] mb-14">Antworten auf Ihre wichtigsten Fragen.</h2>
          </Reveal>
          <FAQ items={FAQS} />
        </div>
      </section>

      {/* PARTNERS */}
      <section className="py-20 bg-cream border-t border-line">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-ink-muted text-center mb-10">— Partner & Netzwerk</p>
          <div className="flex flex-wrap justify-center items-center gap-x-14 gap-y-7 opacity-70">
            {PARTNERS.map(p => (
              <div key={p.name} className="text-ink-muted font-serif text-2xl font-light">{p.name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 lg:py-32 bg-brand text-white">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-serif font-light text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.05] mb-7">Bereit für das <em className="italic">erste Gespräch</em>?</h2>
            <p className="text-white/85 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Vertraulich, unverbindlich und auf Augenhöhe. Wir hören zuerst zu — und entscheiden dann gemeinsam, ob es passt.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/kontakt" className="inline-flex items-center justify-center bg-white text-brand px-8 py-4 text-[13px] font-medium tracking-wide hover:bg-cream transition-colors">
                Termin vereinbaren
              </Link>
              <a href={`tel:${CONTACT.phone.replace(/[^+0-9]/g, "")}`} className="inline-flex items-center justify-center border border-white/40 text-white px-8 py-4 text-[13px] font-medium tracking-wide hover:bg-white/10 transition-colors">
                {CONTACT.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
