import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import Reveal from "@/components/Reveal"
import FAQ from "@/components/FAQ"
import { ARTICLES, TEAM } from "@/lib/data"
import { meta, articleSchema, faqSchema } from "@/lib/seo"

interface Params { slug: string }

export async function generateStaticParams() {
  return ARTICLES.map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const a = ARTICLES.find(x => x.slug === slug)
  if (!a) return {}
  return meta({ title: a.title, description: a.excerpt, path: `/ratgeber/${slug}`, image: a.image })
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const article = ARTICLES.find(x => x.slug === slug)
  if (!article) notFound()
  const author = TEAM.find(t => t.slug === article.author)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema(article)) }} />
      {article.faq && article.faq.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(article.faq)) }} />}

      <section className="bg-cream pt-24 lg:pt-32 pb-16">
        <div className="max-w-[800px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— {article.category} · {article.readMin} Min. Lesezeit</p>
            <h1 className="font-serif font-light text-[clamp(2.2rem,4.5vw,4rem)] leading-[1.05] mb-7">{article.title}</h1>
            <p className="text-ink-muted text-lg leading-relaxed">{article.excerpt}</p>
            <div className="flex items-center gap-4 mt-8 pt-8 border-t border-line">
              {author && (<>
                <Image src={author.image} alt={author.name} width={48} height={48} className="rounded-full bg-line" />
                <div>
                  <p className="text-[13px] text-ink">{author.name}</p>
                  <p className="text-[11px] text-ink-mute2">{author.role} · {new Date(article.date).toLocaleDateString("de-CH", { day: "2-digit", month: "long", year: "numeric" })}</p>
                </div>
              </>)}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-10 py-12">
          <Image src={article.image} alt={article.title} width={1800} height={1000} className="w-full h-auto" priority />
        </div>
      </section>

      <article className="bg-white pb-24">
        <div className="max-w-[760px] mx-auto px-5 lg:px-10 prose-skycrowd">
          {article.body.map((b, i) => (
            <div key={i}>
              <h2>{b.h}</h2>
              <p>{b.p}</p>
            </div>
          ))}
        </div>
      </article>

      {article.faq && article.faq.length > 0 && (
        <section className="py-24 bg-cream">
          <div className="max-w-[800px] mx-auto px-5 lg:px-10">
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Häufige Fragen</p>
            <h2 className="font-serif font-light text-3xl mb-10">Antworten zum Thema.</h2>
            <FAQ items={article.faq} />
          </div>
        </section>
      )}

      {article.related && article.related.length > 0 && (
        <section className="py-24 bg-white border-t border-line">
          <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
            <h2 className="font-serif font-light text-3xl mb-10">Weitere Beiträge.</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {article.related.slice(0, 3).map(r => {
                const ra = ARTICLES.find(a => a.slug === r)
                if (!ra) return null
                return (
                  <Link key={r} href={`/ratgeber/${r}`} className="block group">
                    <div className="overflow-hidden bg-line aspect-[4/3] mb-4">
                      <Image src={ra.image} alt={ra.title} width={800} height={600} className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700" />
                    </div>
                    <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand mb-2">— {ra.category}</p>
                    <h3 className="font-serif text-xl font-light leading-tight group-hover:text-brand transition-colors">{ra.title}</h3>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      <section className="py-24 bg-brand text-white">
        <div className="max-w-[800px] mx-auto px-5 lg:px-10 text-center">
          <h2 className="font-serif font-light text-3xl mb-5">Konkrete Frage zu Ihrer Situation?</h2>
          <p className="text-white/85 mb-8">Vertrauliches Erstgespräch — kostenlos und unverbindlich.</p>
          <Link href="/kontakt" className="inline-flex items-center bg-white text-brand px-7 py-3.5 text-[13px] font-medium hover:bg-cream transition-colors">Beratung anfragen</Link>
        </div>
      </section>
    </>
  )
}
