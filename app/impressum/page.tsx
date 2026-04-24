import type { Metadata } from "next"
export const metadata: Metadata = { title: "Impressum | Skycrowd", robots: { index: false, follow: false } }
export default function Impressum() {
  return (
    <>
      <section className="bg-navy pt-28 pb-16"><div className="max-w-4xl mx-auto px-6 lg:px-10"><h1 className="font-serif text-white text-4xl font-light">Impressum</h1></div></section>
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 prose-article">
          <h2>Angaben gemäss OR Art. 944</h2>
          <p><strong>Skycrowd Immobilien</strong><br />Schwarzenburgstrasse 127<br />3097 Liebefeld, Schweiz</p>
          <p>Telefon: +41 79 427 72 79<br />E-Mail: info@skycrowd.ch<br />Web: www.skycrowd.ch</p>
          <h2>Verantwortlich</h2>
          <p>Sayan Satkunam & Sanji Satkunam</p>
          <h2>Haftungsausschluss</h2>
          <p>Die Inhalte dieser Website wurden mit grösster Sorgfalt erstellt. Eine Gewähr für Richtigkeit und Vollständigkeit wird nicht übernommen.</p>
          <p className="text-[12px] text-stone-400">Stand: April 2026</p>
        </div>
      </section>
    </>
  )
}
