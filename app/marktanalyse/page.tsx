import type { Metadata } from "next"
import Link from "next/link"
export const metadata: Metadata = {
  title: "Immobilienmarkt Schweiz 2026 – Analyse, Preise & Prognosen | Skycrowd",
  description: "Aktuelle Marktdaten, Preisentwicklung und Experteneinschätzungen für den Schweizer Immobilienmarkt 2026. Fokus: Bern, Köniz, Zürich, Zug.",
}
export default function Marktanalyse() {
  return (
    <>
      <section className="bg-navy pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,201,122,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,201,122,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <p className="label text-green-DEFAULT mb-5">Marktanalyse</p>
          <h1 className="font-serif font-light text-white text-5xl md:text-6xl">Schweizer Immobilienmarkt<br /><em className="text-green-DEFAULT">2026</em></h1>
        </div>
      </section>
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {[
              { v: "38 %", l: "Eigentümerquote CH", s: "Tiefste in Europa – hohe Kaufnachfrage" },
              { v: "~CHF 80 Mrd.", l: "Transaktionsvolumen/Jahr", s: "Stabile, wachsende Marktgrösse" },
              { v: "CHF 1.1 Bio.", l: "Ausstehende Hypotheken", s: "Solides, reguliertes Wachstum" },
            ].map(s => (
              <div key={s.l} className="bg-navy p-8 text-center">
                <p className="font-serif text-4xl font-light text-green-DEFAULT mb-3">{s.v}</p>
                <p className="text-white font-medium text-[14px] mb-1">{s.l}</p>
                <p className="text-white/40 text-[12px]">{s.s}</p>
              </div>
            ))}
          </div>
          <div className="max-w-3xl">
            <p className="label mb-4">Überblick 2026</p>
            <h2 className="font-serif font-light text-navy text-4xl mb-5">Stabil & resilient</h2>
            <div className="divider" />
            <div className="prose-article mt-6">
              <p>Der Schweizer Immobilienmarkt hat sich trotz des globalen Zinsanstiegs 2022/23 als ausserordentlich resilient erwiesen. Nach einer leichten Preiskorrektur in 2024 zeigt der Markt 2025/26 wieder Stabilisierung und moderate Erholung.</p>
              <p>Die SNB-Zinssenkungen 2025 haben die Nachfrage nach Wohneigentum belebt. SARON-Hypotheken sind aktuell deutlich unter der Tragbarkeitsgrenze von 5%, was den Einstieg erleichtert. Mehrfamilienhäuser bleiben begehrte Renditeobjekte mit stabilen Erträgen.</p>
              <p>Regionale Unterschiede sind stark: Köniz und Liebefeld profitieren von anhaltend hoher Nachfrage bei limitiertem Neubauangebot. Zürich und Zug bleiben Hochpreismärkte mit internationaler Nachfrage.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-navy text-center">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="font-serif text-4xl font-light text-white mb-4">Lokale Markteinschätzung anfragen</h2>
          <p className="text-white/55 text-[14px] mb-8">Individuelle Analyse für Ihre Region und Liegenschaft.</p>
          <Link href="/kontakt" className="btn-primary">Jetzt anfragen</Link>
        </div>
      </section>
    </>
  )
}
