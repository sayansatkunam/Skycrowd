import Reveal from "@/components/Reveal"
import ContactForm from "@/components/ContactForm"
import { CONTACT } from "@/lib/data"
import { meta } from "@/lib/seo"

export const metadata = meta({
  title: "Kontakt — Skycrowd AG | Köniz · Niederwangen b. Bern",
  description: "Skycrowd AG aus Köniz. Kontaktieren Sie uns für ein vertrauliches Erstgespräch — telefonisch, per E-Mail oder über das Kontaktformular.",
  path: "/kontakt",
})

export default function Page() {
  return (
    <>
      <section className="bg-cream pt-24 lg:pt-32 pb-12">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Kontakt</p>
            <h1 className="font-serif font-light text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.97] mb-7 max-w-4xl">Sprechen wir <em className="italic">vertraulich</em>.</h1>
            <p className="text-ink-muted text-lg max-w-2xl leading-relaxed">Erstgespräch kostenlos, unverbindlich und ohne Verkaufsdruck. Wir hören zuerst zu — und entscheiden dann gemeinsam, ob es passt.</p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 lg:pb-32 bg-cream">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Direktkontakt</p>
            <h2 className="font-serif font-light text-3xl mb-8">Erreichbar.</h2>
            <div className="space-y-7">
              <div>
                <p className="text-[11px] text-ink-mute2 mb-1">Telefon</p>
                <a href={`tel:${CONTACT.phoneRaw}`} className="font-serif text-2xl text-ink hover:text-brand transition-colors">{CONTACT.phone}</a>
              </div>
              <div>
                <p className="text-[11px] text-ink-mute2 mb-1">E-Mail</p>
                <a href={`mailto:${CONTACT.email}`} className="font-serif text-2xl text-ink hover:text-brand transition-colors">{CONTACT.email}</a>
              </div>
              <div>
                <p className="text-[11px] text-ink-mute2 mb-1">Adresse</p>
                <p className="text-ink">{CONTACT.street}<br/>{CONTACT.zip} {CONTACT.city}</p>
                <p className="text-[12px] text-ink-mute2 mt-1">Rechtssitz: {CONTACT.rechtssitz}</p>
                <a href={CONTACT.maps} target="_blank" rel="noopener" className="text-[12px] text-brand mt-2 inline-block">In Karten öffnen →</a>
              </div>
              <div>
                <p className="text-[11px] text-ink-mute2 mb-1">Öffnungszeiten</p>
                <p className="text-[14px] text-ink">{CONTACT.hours.weekdays}</p>
                <p className="text-[14px] text-ink-muted">{CONTACT.hours.saturday}</p>
                <p className="text-[14px] text-ink-muted">{CONTACT.hours.sunday}</p>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
