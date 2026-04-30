import Link from "next/link"
import ArticleIllustration from "@/components/ArticleIllustration"
import Reveal from "@/components/Reveal"
import { ARTICLES, CATEGORIES } from "@/lib/data"
import { meta } from "@/lib/seo"

export const metadata = meta({
  title: "Ratgeber — Immobilien & Finanzierung Schweiz | Skycrowd AG",
  description: "Fachartikel zu Immobilien-Verkauf, Finanzierung, Bewertung, Marktanalyse und Steuern in der Schweiz. Datenbasiert und praxisnah.",
  path: "/ratgeber",
})

export default function Page() {
  return (
    <>
      <section className="bg-cream pt-24 lg:pt-32 pb-12">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Ratgeber</p>
            <h1 className="font-serif font-light text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.97] mb-7 max-w-4xl">Wissen, das unter dem Strich <em className="italic">Geld wert</em> ist.</h1>
            <p className="text-ink-muted text-lg max-w-2xl leading-relaxed">Fachartikel zu Verkauf, Finanzierung, Bewertung, Marktanalyse und Steuern. Geschrieben von Praktikern, nicht von Marketingabteilungen.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-12 bg-cream border-y border-line">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 flex flex-wrap gap-2">
          {CATEGORIES.map(c => (
            <span key={c.slug} className="px-4 py-2 bg-white text-[12px] text-ink-muted">{c.name}</span>
          ))}
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {ARTICLES.filter(a => a != null).map((a, i) => (
            <Reveal key={a.slug} delay={i * 60}>
              <Link href={`/ratgeber/${a.slug}`} className="group block">
                <div className="overflow-hidden bg-line aspect-[4/3] mb-5">
                  <ArticleIllustration slug={a.slug} className="w-full h-full group-hover:scale-[1.02] transition-transform duration-500" />
                </div>
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand mb-3">— {a.category} · {a.readMin} Min.</p>
                <h3 className="font-serif text-2xl font-light leading-tight group-hover:text-brand transition-colors mb-3">{a.title}</h3>
                <p className="text-[13px] text-ink-muted leading-relaxed line-clamp-2">{a.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
