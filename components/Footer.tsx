import Link from "next/link"
import Logo from "./Logo"
import { CONTACT, COMPANY } from "@/lib/data"

export default function Footer() {
  const y = new Date().getFullYear()
  return (
    <footer className="bg-ink text-white">
      {/* Top CTA banner */}
      <div className="border-b border-white/8">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 lg:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-brand-300 mb-4">Ihr nächster Schritt</p>
            <h2 className="font-serif font-light text-white text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05]">
              Marktwert in<br /><em className="text-brand-300">60 Sekunden.</em>
            </h2>
            <p className="text-white/55 text-[14px] leading-relaxed mt-5 max-w-md">Kostenlos, unverbindlich und sofort. Im Anschluss erhalten Sie eine detaillierte Analyse.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 md:justify-end">
            <Link href="/bewertung" className="btn-light"><span>Sofort-Bewertung starten</span></Link>
            <a href={`tel:${CONTACT.phoneRaw}`} className="inline-flex items-center justify-center gap-2 bg-transparent text-white border border-white/30 px-6 py-3.5 text-[13px] font-medium hover:bg-white/10 transition-colors">{CONTACT.phone}</a>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-6 gap-y-10">
        <div className="col-span-2">
          <Logo light className="h-7 w-auto mb-6" />
          <p className="text-white/55 text-[13px] leading-relaxed mb-6 max-w-xs">Ihr Immobilien-Partner für Ankauf, Verkauf und Finanzierung in Köniz, Liebefeld und der Schweiz.</p>
          <address className="not-italic space-y-1.5 text-[12px] text-white/50">
            <p className="font-medium text-white/75">{COMPANY.legal}</p>
            <p>{CONTACT.street}</p>
            <p>{CONTACT.zip} {CONTACT.city}</p>
            <p className="pt-2 space-y-0.5">
              <a href={`tel:${CONTACT.phoneRaw}`} className="block text-white/65 hover:text-brand-300 transition-colors">{CONTACT.phone}</a>
              <a href={`mailto:${CONTACT.email}`} className="block text-white/65 hover:text-brand-300 transition-colors">{CONTACT.email}</a>
            </p>
          </address>
        </div>

        {[
          { title: "Leistungen", links: [
            ["/immobilien-verkaufen", "Verkaufen"],
            ["/immobilien-kaufen", "Kaufen"],
            ["/finanzierung", "Finanzierung"],
            ["/mehrfamilienhaeuser", "MFH-Investments"],
          ]},
          { title: "Tools", links: [
            ["/bewertung", "Sofort-Bewertung"],
            ["/hypothekenrechner", "Hypothekenrechner"],
            ["/marktanalyse", "Marktanalyse"],
            ["/ratgeber", "Ratgeber"],
          ]},
          { title: "Standorte", links: [
            ["/standorte/koeniz", "Köniz"],
            ["/standorte/liebefeld", "Liebefeld"],
            ["/standorte/bern", "Bern"],
            ["/standorte/zuerich", "Zürich"],
            ["/standorte/zug", "Zug"],
          ]},
          { title: "Unternehmen", links: [
            ["/ueber-uns", "Über uns"],
            ["/projekte", "Referenzen"],
            ["/marktindex", "🟢 Marktindex"],
            ["/kontakt", "Kontakt"],
          ]},
        ].map(col => (
          <div key={col.title}>
            <h4 className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/35 mb-5">{col.title}</h4>
            <ul className="space-y-3">
              {col.links.map(([href, label]) => (
                <li key={href}><Link href={href} className="text-[13px] text-white/55 hover:text-brand-300 transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/8">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-7 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-white/30 font-mono tracking-wide">© {y} {COMPANY.legal} · UID {COMPANY.uid}</p>
          <div className="flex gap-6">
            <Link href="/datenschutz" className="text-[11px] text-white/35 hover:text-white/70 transition-colors">Datenschutz</Link>
            <Link href="/impressum" className="text-[11px] text-white/35 hover:text-white/70 transition-colors">Impressum</Link>
            <Link href="/agb" className="text-[11px] text-white/35 hover:text-white/70 transition-colors">AGB</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
