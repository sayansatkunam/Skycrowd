import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import Reveal from "@/components/Reveal"
import FAQ from "@/components/FAQ"
import ArticleIllustration from "@/components/ArticleIllustration"
import { ARTICLES, TEAM } from "@/lib/data"
import { meta, articleSchema, faqSchema } from "@/lib/seo"

interface Params { slug: string }

export async function generateStaticParams() {
  return ARTICLES
    .filter((a): a is NonNullable<typeof a> => a != null && typeof a.slug === "string")
    .map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const a = ARTICLES.find(a => a?.slug === slug)
  if (!a) return {}
  return meta({ title: a.title, description: a.excerpt, path: `/ratgeber/${slug}`, image: a.image })
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const article = ARTICLES.find(a => a?.slug === slug)
  if (!article) notFound()
  const author = TEAM.find(t => t?.slug === article.author)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema(article)) }} />
      {article.faq && article.faq.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(article.faq)) }} />}

      {/* Hero */}
      <section className="bg-cream pt-24 lg:pt-32 pb-0">
        <div className="max-w-[800px] mx-auto px-5 lg:px-10 pb-12">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— {article.category} · {article.readMin} Min. Lesezeit</p>
            <h1 className="font-serif font-light text-[clamp(2.2rem,4.5vw,4rem)] leading-[1.05] mb-7">{article.title}</h1>
            <p className="text-ink-muted text-lg leading-relaxed">{article.excerpt}</p>
            {author && (
              <div className="flex items-center gap-4 mt-8 pt-8 border-t border-line">
                <Image src={author.image} alt={author.name} width={48} height={48} className="rounded-full bg-line object-cover" />
                <div>
                  <p className="text-[13px] font-medium text-ink">{author.name}</p>
                  <p className="text-[11px] text-ink-mute2">{author.role} · {new Date(article.date).toLocaleDateString("de-CH", { day: "2-digit", month: "long", year: "numeric" })}</p>
                </div>
              </div>
            )}
          </Reveal>
        </div>

        {/* SVG illustration */}
        <div className="max-w-[1100px] mx-auto px-5 lg:px-10">
          <div className="w-full overflow-hidden border border-line-soft bg-cream" style={{aspectRatio:"800/420"}}>
            <ArticleIllustration slug={article.slug} className="w-full h-full" />
          </div>
        </div>
      </section>

      {/* Body */}
      <article className="bg-white pt-16 pb-24">
        <div className="max-w-[760px] mx-auto px-5 lg:px-10 prose-skycrowd">
          {article.body.map((b, i) => (
            <div key={i} className="mb-8">
              <h2 className="font-serif font-light text-2xl lg:text-3xl mb-4 text-ink">{b.h}</h2>
              <p className="text-ink-muted leading-relaxed">{b.p}</p>
            </div>
          ))}
        </div>
      </article>

      {/* FAQ */}
      {article.faq && article.faq.length > 0 && (
        <section className="py-24 bg-cream">
          <div className="max-w-[800px] mx-auto px-5 lg:px-10">
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Häufige Fragen</p>
            <h2 className="font-serif font-light text-3xl mb-10">Antworten zum Thema.</h2>
            <FAQ items={article.faq} />
          </div>
        </section>
      )}

      {/* Related */}
      {article.related && article.related.length > 0 && (
        <section className="py-24 bg-white border-t border-line">
          <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-4">— Weiterlesen</p>
            <h2 className="font-serif font-light text-3xl mb-10">Verwandte Beiträge.</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {article.related.slice(0, 3).map(r => {
                const ra = ARTICLES.find(a => a?.slug === r)
                if (!ra) return null
                return (
                  <Link key={r} href={`/ratgeber/${r}`} className="block group">
                    <div className="overflow-hidden bg-cream border border-line-soft aspect-[16/9] mb-4 group-hover:border-brand/30 transition-colors">
                      <ArticleIllustration slug={ra.slug} className="w-full h-full group-hover:scale-[1.02] transition-transform duration-500" />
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

      {/* CTA */}
      <section className="py-24 bg-brand text-white">
        <div className="max-w-[800px] mx-auto px-5 lg:px-10 text-center">
          <h2 className="font-serif font-light text-3xl mb-5">Konkrete Frage zu Ihrer Situation?</h2>
          <p className="text-white/85 mb-8 text-[15px]">Vertrauliches Erstgespräch — kostenlos und unverbindlich.</p>
          <Link href="/kontakt" className="inline-flex items-center bg-white text-brand px-8 py-4 text-[13px] font-medium hover:bg-cream transition-colors">Beratung anfragen</Link>
        </div>
      </section>
    </>
  )
}
