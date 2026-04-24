import Link from "next/link"
import Image from "next/image"
import { CONTACT } from "@/lib/data"

export default function Footer() {
  const y = new Date().getFullYear()
  return (
    <footer className="bg-navy">
      {/* CTA strip */}
      <div className="border-b border-white/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div className="max-w-md">
            <p className="label text-green-DEFAULT mb-3">Ihr nächster Schritt</p>
            <h2 className="font-serif font-light text-white text-3xl md:text-4xl leading-tight">
              Immobilie bewerten lassen.<br />Kostenlos & unverbindlich.
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <Link href="/kontakt" className="btn-primary">Jetzt Bewertung anfragen</Link>
            <Link href={`tel:${CONTACT.phoneRaw}`} className="btn-ghost">{CONTACT.phone}</Link>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <Image src="/logo.png" alt="Skycrowd" width={130} height={27} className="h-6 w-auto brightness-0 invert mb-5 opacity-80" />
          <p className="text-white/45 text-[13px] leading-relaxed mb-5">Ankauf, Verkauf & Finanzierung von Immobilien in der Schweiz.</p>
          <address className="not-italic space-y-1.5 text-[12px] text-white/40">
            <p>{CONTACT.address}</p>
            <p>{CONTACT.city}, Schweiz</p>
            <a href={`tel:${CONTACT.phoneRaw}`} className="block hover:text-green-DEFAULT transition-colors">{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`} className="block hover:text-green-DEFAULT transition-colors">{CONTACT.email}</a>
          </address>
        </div>

        {[
          { title: "Leistungen", links: [
            ["/immobilien-verkaufen","Immobilien verkaufen"],
            ["/immobilien-kaufen","Immobilien kaufen"],
            ["/finanzierung","Finanzierung"],
            ["/mehrfamilienhaeuser","Mehrfamilienhäuser"],
            ["/wohnungen","Wohnungen"],
            ["/hypothekenrechner","Hypothekenrechner"],
          ]},
          { title: "Unternehmen", links: [
            ["/","Home"],
            ["/ueber-uns","Über uns"],
            ["/projekte","Projekte"],
            ["/ratgeber","Ratgeber"],
            ["/marktanalyse","Marktanalyse"],
            ["/kontakt","Kontakt"],
          ]},
          { title: "Standorte Bern", links: [
            ["/standorte/koeniz","Köniz"],
            ["/standorte/liebefeld","Liebefeld"],
            ["/standorte/bern","Bern"],
            ["/standorte/belp","Belp"],
            ["/standorte/ostermundigen","Ostermundigen"],
            ["/standorte/zuerich","Zürich"],
          ]},
        ].map((col) => (
          <div key={col.title}>
            <h4 className="text-[10px] font-medium tracking-[0.18em] uppercase text-white/30 mb-5">{col.title}</h4>
            <ul className="space-y-2.5">
              {col.links.map(([href, label]) => (
                <li key={href}><Link href={href} className="text-[13px] text-white/50 hover:text-green-DEFAULT transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 border-t border-white/8 flex flex-col sm:flex-row justify-between gap-3">
        <p className="text-[11px] text-white/30">© {y} Skycrowd Immobilien. Alle Rechte vorbehalten.</p>
        <div className="flex gap-5">
          <Link href="/datenschutz" className="text-[11px] text-white/30 hover:text-white/60 transition-colors">Datenschutz</Link>
          <Link href="/impressum" className="text-[11px] text-white/30 hover:text-white/60 transition-colors">Impressum</Link>
        </div>
      </div>
    </footer>
  )
}
