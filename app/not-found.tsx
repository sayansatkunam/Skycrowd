import Link from "next/link"
export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-cream">
      <div className="max-w-[600px] mx-auto px-5 text-center">
        <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Fehler 404</p>
        <h1 className="font-serif font-light text-5xl lg:text-7xl leading-[0.97] mb-7">Seite nicht gefunden.</h1>
        <p className="text-ink-muted text-lg mb-10 leading-relaxed">Die gesuchte Seite existiert nicht (mehr). Vielleicht hilft die Startseite weiter.</p>
        <Link href="/" className="inline-flex items-center bg-brand text-white px-7 py-4 text-[13px] font-medium hover:bg-brand-500 transition-colors">Zur Startseite</Link>
      </div>
    </section>
  )
}
