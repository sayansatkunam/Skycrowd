import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ARTICLES, TEAM } from "@/lib/data"
import { articleSchema, faqSchema } from "@/lib/seo"
import FAQ from "@/components/FAQ"

export async function generateStaticParams() {
  return ARTICLES.map(a => ({ slug: a.slug }))
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const a = ARTICLES.find(x => x.slug === slug)
  if (!a) return {}
  return { title: `${a.title} | Skycrowd Ratgeber`, description: a.excerpt }
}
export default async function Art({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const art = ARTICLES.find(a => a.slug === slug)
  if (!art) notFound()
  const author = TEAM.find(t => t.slug === art.author)
  const related = ARTICLES.filter(a => a.slug !== slug).slice(0, 3)
  const schema = articleSchema({ title: art.title, excerpt: art.excerpt, date: art.date, slug: art.slug, author: art.author })
  const fSchema = art.faq.length ? faqSchema(art.faq) : null

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {fSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(fSchema) }} />}

      <section className="bg-navy pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,201,122,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,201,122,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-2 mb-6 text-[12px]">
            <Link href="/ratgeber" className="text-white/40 hover:text-white transition-colors">Ratgeber</Link>
            <span className="text-white/25">›</span>
            <span className="text-green-DEFAULT">{art.category}</span>
          </div>
          <h1 className="font-serif font-light text-white text-3xl md:text-5xl leading-tight mb-6">{art.title}</h1>
          {author && (
            <div className="flex items-center gap-3">
              <img src={author.image} alt={author.name} className="w-9 h-9 rounded-full object-cover" />
              <div>
                <p className="text-white/80 text-[13px] font-medium">{author.name}</p>
                <p className="text-white/40 text-[11px]">{author.credentials} · {art.readMin} Min. Lesezeit</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-3 gap-12">
          <article className="lg:col-span-2 prose-article">
            <p className="text-[1.05rem] text-stone-600 font-light leading-relaxed mb-8 border-l-2 border-green-DEFAULT pl-5">{art.excerpt}</p>
            {art.body.map((section, i) => (
              <div key={i}>
                <h2>{section.h}</h2>
                <p>{section.p}</p>
              </div>
            ))}
            {art.faq.length > 0 && (
              <div className="mt-12">
                <h2>Häufige Fragen</h2>
                <FAQ items={art.faq} />
              </div>
            )}
            <div className="mt-12 bg-navy p-8 not-prose">
              <h3 className="font-serif text-2xl font-light text-white mb-3">Persönliche Beratung anfragen</h3>
              <p className="text-white/55 text-[13px] mb-5">Unser Team beantwortet Ihre Fragen kostenlos und individuell.</p>
              <Link href="/kontakt" className="btn-primary">Kostenlose Beratung</Link>
            </div>
          </article>

          <aside>
            <div className="bg-cream border border-stone-100 p-6 sticky top-24 space-y-6">
              {author && (
                <div>
                  <p className="text-[10px] text-stone-400 uppercase tracking-[0.15em] mb-3">Autor</p>
                  <div className="flex items-center gap-3 mb-3">
                    <img src={author.image} alt={author.name} className="w-10 h-10 rounded-full object-cover grayscale" />
                    <div>
                      <p className="text-[13px] font-medium text-navy">{author.name}</p>
                      <p className="text-[11px] text-stone-400">{author.credentials}</p>
                    </div>
                  </div>
                  <p className="text-[12px] text-stone-500 leading-relaxed">{author.bio.slice(0, 100)}…</p>
                </div>
              )}
              <div className="border-t border-stone-200 pt-5">
                <p className="text-[10px] text-stone-400 uppercase tracking-[0.15em] mb-4">Weitere Artikel</p>
                <div className="space-y-3">
                  {related.map(r => (
                    <Link key={r.slug} href={`/ratgeber/${r.slug}`} className="block group">
                      <span className="text-[10px] text-green-DEFAULT uppercase tracking-wider">{r.category}</span>
                      <p className="text-[13px] text-navy mt-0.5 group-hover:text-green-DEFAULT transition-colors leading-snug">{r.title}</p>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="border-t border-stone-200 pt-5">
                <a href="tel:+41794277279" className="btn-primary w-full justify-center text-[12px]">+41 79 427 72 79</a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
