import type { Metadata } from "next"
export const metadata: Metadata = { title: "Datenschutzerklärung | Skycrowd", robots: { index: false, follow: false } }
export default function Datenschutz() {
  return (
    <>
      <section className="bg-navy pt-28 pb-16"><div className="max-w-4xl mx-auto px-6 lg:px-10"><h1 className="font-serif text-white text-4xl font-light">Datenschutzerklärung</h1></div></section>
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 prose-article">
          <h2>1. Verantwortliche Stelle</h2>
          <p>Skycrowd Immobilien, Schwarzenburgstrasse 127, 3097 Liebefeld, info@skycrowd.ch</p>
          <h2>2. Datenerhebung</h2>
          <p>Beim Besuch unserer Website werden technisch notwendige Daten (IP-Adresse, Browser, Besuchszeit) temporär gespeichert. Formulardaten werden ausschliesslich zur Bearbeitung Ihrer Anfrage genutzt.</p>
          <h2>3. Cookies</h2>
          <p>Wir verwenden ausschliesslich technisch notwendige Cookies sowie ein Cookie für Ihre Cookie-Präferenz (localStorage). Keine Drittanbieter-Tracking-Cookies ohne Ihre Zustimmung.</p>
          <h2>4. Ihre Rechte (DSG / DSGVO)</h2>
          <p>Auskunft, Berichtigung, Löschung, Einschränkung – Anfragen an info@skycrowd.ch.</p>
          <p className="text-[12px] text-stone-400">Stand: April 2026</p>
        </div>
      </section>
    </>
  )
}
