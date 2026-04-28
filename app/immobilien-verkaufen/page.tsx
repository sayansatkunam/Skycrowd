import Link from "next/link"
import Image from "next/image"
import Reveal from "@/components/Reveal"
import FAQ from "@/components/FAQ"
import { meta, faqSchema, serviceSchema } from "@/lib/seo"

export const metadata = meta({
  title: "Immobilien verkaufen Schweiz — Premium-Vermittlung | Skycrowd AG",
  description: "Diskreter Verkauf von Premium-Immobilien im Raum Bern und schweizweit. Off-Market-Option, professionelle Bewertung, vorqualifizierter Käuferkreis.",
  path: "/immobilien-verkaufen",
})

const FAQS = [
  { q: "Wie wird der Verkaufspreis bestimmt?", a: "Auf Basis vergleichbarer Transaktionen (hedonisch), Sachwert und Ertragswert. Wir kombinieren datenbasierte Modelle mit lokaler Marktkenntnis und legen den realistischen Marktpreis-Korridor offen — keine geschönten Wunschpreise." },
  { q: "Was ist Off-Market-Verkauf konkret?", a: "Statt öffentlicher Inserate sprechen wir gezielt vorqualifizierte Käufer aus unserem Netzwerk an. Diskret, ohne öffentliche Aufmerksamkeit — geeignet bei sensiblen Lebenssituationen, Premium-Objekten oder wenn Ruhe vor Schaufenster wichtig ist." },
  { q: "Wie lange dauert ein typischer Verkaufsprozess?", a: "Vom Mandat bis zum Notarvertrag in der Regel 2–6 Monate, je nach Objekt, Lage und Vermarktungsstrategie. Off-Market-Mandate werden oft in 4–10 Wochen abgeschlossen." },
  { q: "Wer übernimmt was im Verkaufsprozess?", a: "Wir: Bewertung, Dokumentation, professionelle Visualisierung, Käuferansprache, Verhandlung, Begleitung bis zum Notar. Sie: nur strategische Entscheidungen — alles Operative liegt bei uns." },
  { q: "Was kostet die Beauftragung?", a: "Erstgespräch und Bewertung sind kostenlos und unverbindlich. Konditionen für ein Verkaufsmandat besprechen wir transparent im persönlichen Gespräch — abhängig von Objekt, Komplexität und Strategie." },
]

const STEPS = [
  { n: "01", t: "Kostenlose Erstbewertung", d: "Online-Indikation in 60 Sekunden, ergänzt durch ausführliche Bewertung mit Vergleichsobjekten und Marktanalyse Ihrer Region." },
  { n: "02", t: "Mandat & Strategie", d: "Wir definieren gemeinsam Verkaufsstrategie, Zielpreis, Vermarktungs­kanäle und Zeithorizont. Sie behalten die volle Kontrolle." },
  { n: "03", t: "Aufbereitung & Vermarktung", d: "Professionelle Fotografie, Grundrisse, Verkaufsdossier. Off-Market-Ansprache des qualifizierten Käuferkreises oder gezielte Plattformpräsenz." },
  { n: "04", t: "Verhandlung & Abschluss", d: "Wir filtern Anfragen, organisieren Besichtigungen mit ernsthaften Interessenten und führen die Verhandlung. Bis zum Notarvertrag — und darüber hinaus." },
]

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(FAQS)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema("Immobilien verkaufen", "Premium-Vermittlung mit Off-Market-Option für Immobilieneigentümer in der Schweiz", "/immobilien-verkaufen")) }} />

      <section className="relative bg-ink text-white pt-24 lg:pt-36 pb-24 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2400&q=80&auto=format&fit=crop" alt="" fill className="object-cover opacity-30" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink to-ink/40" />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-cream/70 mb-6">— Leistung 01 / Verkaufen</p>
            <h1 className="font-serif font-light text-[clamp(2.4rem,5.5vw,5rem)] leading-[0.97] max-w-4xl">Ihr Verkauf, mit der <em className="italic">Sorgfalt</em> einer Privatbank.</h1>
            <p className="mt-7 text-cream/85 text-lg lg:text-xl max-w-2xl leading-relaxed font-light">Diskrete Vermarktung, fundierte Bewertung, klare Kommunikation. Vom Erstgespräch bis zur Schlüsselübergabe begleiten wir Sie persönlich.</p>
            <div className="mt-10"><Link href="/bewertung" className="inline-flex items-center bg-white text-ink px-7 py-4 text-[13px] font-medium hover:bg-cream transition-colors">Kostenlose Bewertung starten <span className="ml-2">→</span></Link></div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Vier Schritte</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] mb-16 max-w-3xl">Ein Prozess, der Sie entlastet.</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-line">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="bg-white p-7 lg:p-9 h-full">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-ink-mute2 mb-7">{s.n}</p>
                  <h3 className="font-serif text-2xl font-light mb-4">{s.t}</h3>
                  <p className="text-[13px] text-ink-muted leading-relaxed">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-cream">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Off-Market</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] mb-7">Wenn Diskretion <em className="italic">nicht verhandelbar</em> ist.</h2>
            <p className="text-ink-muted text-lg leading-relaxed mb-7">Manche Immobilien gehören nicht ins Schaufenster. Trennung, Erbgang, Premium-Objekte oder einfach das Bedürfnis nach Ruhe — wir bringen Ihre Liegenschaft direkt zum passenden Käufer, ohne öffentliche Inserate.</p>
            <ul className="space-y-3">
              {["Vorqualifizierter Käuferkreis","Keine öffentlichen Inserate","Gezielte Ansprache, geringer Streuverlust","Diskrete Besichtigungen mit ernsthaften Interessenten"].map(b => (
                <li key={b} className="flex gap-3 text-[14px] text-ink"><span className="text-brand mt-1">→</span><span>{b}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150}>
            <div className="aspect-[4/5] bg-line overflow-hidden">
              <Image src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=88&auto=format&fit=crop" alt="Premium Immobilie" width={1000} height={1250} className="w-full h-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[900px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Häufige Fragen</p>
            <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] mb-14">Antworten zum Verkaufsprozess.</h2>
          </Reveal>
          <FAQ items={FAQS} />
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-brand text-white">
        <div className="max-w-[900px] mx-auto px-5 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-serif font-light text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] mb-7">Bereit, den ersten Schritt zu gehen?</h2>
            <p className="text-white/85 text-lg mb-10 max-w-xl mx-auto leading-relaxed">Wir hören zuerst zu. Erstes Gespräch vertraulich, unverbindlich, ohne Verpflichtung.</p>
            <Link href="/bewertung" className="inline-flex items-center bg-white text-brand px-8 py-4 text-[13px] font-medium hover:bg-cream transition-colors">Kostenlose Bewertung starten</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
