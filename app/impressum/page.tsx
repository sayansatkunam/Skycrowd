import { meta } from "@/lib/seo"
import { COMPANY, CONTACT, TEAM } from "@/lib/data"

export const metadata = meta({
  title: "Impressum — Skycrowd AG",
  description: "Impressum der Skycrowd AG, Köniz. Handelsregister, UID, Kontakt und rechtliche Angaben.",
  path: "/impressum",
})

export default function Page() {
  return (
    <section className="bg-white pt-24 lg:pt-32 pb-24">
      <div className="max-w-[800px] mx-auto px-5 lg:px-10 prose-skycrowd">
        <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Rechtliches</p>
        <h1 className="font-serif font-light text-4xl lg:text-5xl mb-12">Impressum</h1>

        <h2>Anbieterin</h2>
        <p>
          <strong>{COMPANY.legal}</strong><br/>
          {CONTACT.street}<br/>
          {CONTACT.zip} {CONTACT.city}<br/>
          Schweiz
        </p>

        <h2>Kontakt</h2>
        <p>
          Telefon: <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a><br/>
          E-Mail: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </p>

        <h2>Handelsregister & Identifikation</h2>
        <p>
          Rechtsform: {COMPANY.rechtsform}<br/>
          Rechtssitz: {COMPANY.rechtssitz}<br/>
          Handelsregister: Handelsregisteramt des Kantons Bern<br/>
          Handelsregister-Nr.: {COMPANY.hr}<br/>
          UID: {COMPANY.uid}<br/>
          Eingetragen seit: {COMPANY.hrSeit}<br/>
          Aktienkapital: {COMPANY.kapital} (vollständig liberiert)
        </p>

        <h2>Verwaltungsrat</h2>
        <p>
          {TEAM[0].name}, von Köniz, in Niederwangen b. Bern (Köniz) — Präsident des Verwaltungsrates, mit Einzelunterschrift<br/>
          {TEAM[1].name}, von Köniz, in Bern — Mitglied des Verwaltungsrates, mit Einzelunterschrift
        </p>

        <h2>Aufsichtsbehörde</h2>
        <p>Die Skycrowd AG untersteht keiner spezifischen branchenbezogenen Aufsicht im Sinne einer Bewilligungspflicht. Ihre Tätigkeit als Liegenschaftsvermittlerin und Beraterin im Hypothekarbereich erfolgt im Rahmen der allgemeinen schweizerischen Rechtsordnung sowie — soweit einschlägig — gemäss Geldwäschereigesetz (GwG) und den Vorgaben der entsprechenden Selbstregulierungsorganisation (SRO).</p>

        <h2>Haftungsausschluss</h2>
        <p>Die Inhalte dieser Website wurden mit grösstmöglicher Sorgfalt erstellt. Wir übernehmen jedoch keine Gewähr für die Richtigkeit, Vollständigkeit und Aktualität der bereitgestellten Inhalte. Insbesondere stellen die auf dieser Website enthaltenen Marktdaten, Bewertungsindikationen und Berechnungen lediglich unverbindliche Erstindikationen dar und ersetzen weder eine individuelle Bewertung noch eine Bankenprüfung oder eine Beratung im Einzelfall.</p>

        <p>Die Haftung für Schäden, die durch die Nutzung der auf dieser Website angebotenen Inhalte entstehen, ist — soweit gesetzlich zulässig — ausgeschlossen. Dies gilt nicht für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit sowie für vorsätzlich oder grobfahrlässig verursachte Schäden.</p>

        <h2>Verlinkungen</h2>
        <p>Verweise und Links zu Webseiten Dritter liegen ausserhalb unseres Verantwortungsbereichs. Wir haben keinen Einfluss auf den Inhalt dieser Seiten und übernehmen daher keine Gewähr für deren Richtigkeit, Vollständigkeit oder Verfügbarkeit. Für den Inhalt der verlinkten Seiten sind ausschliesslich deren Betreiber verantwortlich.</p>

        <h2>Urheberrecht</h2>
        <p>Sämtliche auf dieser Website veröffentlichten Inhalte (Texte, Bilder, Grafiken, Layout, Logo) sind urheberrechtlich geschützt. Jegliche Vervielfältigung, Verbreitung, öffentliche Wiedergabe oder anderweitige Nutzung — auch auszugsweise — bedarf der vorgängigen schriftlichen Zustimmung der Skycrowd AG.</p>

        <h2>Anwendbares Recht und Gerichtsstand</h2>
        <p>Es gilt ausschliesslich Schweizer Recht. Gerichtsstand für alle Streitigkeiten aus oder im Zusammenhang mit der Nutzung dieser Website ist Bern, Schweiz.</p>

        <p className="text-[12px] text-ink-mute2 mt-12 pt-8 border-t border-line">Stand: 1. Januar 2026 · {COMPANY.legal}</p>
      </div>
    </section>
  )
}
