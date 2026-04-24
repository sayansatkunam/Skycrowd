import type { Metadata } from "next"
import { CONTACT, TEAM } from "@/lib/data"
import ContactForm from "./ContactForm"

export const metadata: Metadata = {
  title: "Kontakt – Kostenlose Immobilienberatung | Skycrowd Immobilien",
  description: "Nehmen Sie Kontakt auf. Wir beraten Sie kostenlos und unverbindlich zu Kauf, Verkauf und Finanzierung Ihrer Immobilie in der Schweiz.",
}
export default function Kontakt() {
  return (
    <>
      <section className="bg-navy pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,201,122,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,201,122,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <p className="label text-green-DEFAULT mb-5">Kontakt</p>
          <h1 className="font-serif font-light text-white text-5xl md:text-6xl">Sprechen wir.<br /><em className="text-green-DEFAULT">Kostenlos.</em></h1>
          <p className="text-white/55 mt-5 text-[14px]">Wir antworten innerhalb von 24 Stunden – persönlich und vertraulich.</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-serif text-3xl font-light text-navy mb-10">Direkter Kontakt</h2>
            <div className="space-y-8 mb-12">
              {[
                { icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z", label: "Telefon", val: CONTACT.phone, href: `tel:${CONTACT.phoneRaw}` },
                { icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", label: "E-Mail", val: CONTACT.email, href: `mailto:${CONTACT.email}` },
                { icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z", label: "Adresse", val: `${CONTACT.address}, ${CONTACT.city}`, href: CONTACT.mapsUrl },
              ].map(c => (
                <div key={c.label} className="flex gap-5">
                  <div className="w-11 h-11 border border-stone-200 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4.5 h-4.5 text-green-DEFAULT" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={c.icon} /></svg>
                  </div>
                  <div>
                    <p className="text-[11px] text-stone-400 uppercase tracking-[0.15em] mb-0.5">{c.label}</p>
                    <a href={c.href} target={c.label === "Adresse" ? "_blank" : undefined} rel="noopener noreferrer" className="text-navy font-medium text-[15px] hover:text-green-DEFAULT transition-colors">{c.val}</a>
                  </div>
                </div>
              ))}
            </div>

            {/* Team quick contacts */}
            <div className="border-t border-stone-100 pt-8">
              <p className="text-[11px] text-stone-400 uppercase tracking-[0.15em] mb-5">Direkt zu Ihrem Experten</p>
              <div className="space-y-4">
                {TEAM.map(m => (
                  <div key={m.slug} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-stone-100 rounded-full overflow-hidden flex-shrink-0">
                      <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-navy">{m.name}</p>
                      <p className="text-[11px] text-stone-400">{m.specialization}</p>
                    </div>
                    <a href={`tel:${m.phoneRaw}`} className="ml-auto text-[12px] text-green-DEFAULT font-medium hover:underline">{m.phone}</a>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 bg-cream border border-stone-100 p-6">
              <p className="text-[11px] text-stone-400 uppercase tracking-[0.15em] mb-3">Öffnungszeiten</p>
              <div className="space-y-2 text-[13px]">
                <div className="flex justify-between"><span className="text-stone-600">Montag – Freitag</span><span className="font-medium text-navy">08:00 – 18:30 Uhr</span></div>
                <div className="flex justify-between"><span className="text-stone-600">Samstag</span><span className="font-medium text-navy">Nach Vereinbarung</span></div>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
