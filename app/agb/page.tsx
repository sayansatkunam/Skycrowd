import { meta } from "@/lib/seo"
import { COMPANY, CONTACT } from "@/lib/data"

export const metadata = meta({
  title: "Allgemeine Geschäftsbedingungen — Skycrowd AG",
  description: "Allgemeine Geschäftsbedingungen (AGB) der Skycrowd AG für Vermittlungs- und Beratungsleistungen.",
  path: "/agb",
})

export default function Page() {
  return (
    <section className="bg-white pt-24 lg:pt-32 pb-24">
      <div className="max-w-[800px] mx-auto px-5 lg:px-10 prose-skycrowd">
        <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Rechtliches</p>
        <h1 className="font-serif font-light text-4xl lg:text-5xl mb-3">Allgemeine Geschäftsbedingungen</h1>
        <p className="text-[12px] text-ink-mute2 mb-12">Stand: 1. Januar 2026 · Version 1.0</p>

        <h2>1. Geltungsbereich</h2>
        <p>1.1 Diese Allgemeinen Geschäftsbedingungen (nachfolgend &laquo;AGB&raquo;) regeln das Vertragsverhältnis zwischen der {COMPANY.legal}, {CONTACT.full} (nachfolgend &laquo;Skycrowd&raquo;) und der Auftraggeberin oder dem Auftraggeber (nachfolgend &laquo;Kunde&raquo;) im Zusammenhang mit der Erbringung von Dienstleistungen durch Skycrowd.</p>
        <p>1.2 Abweichende, entgegenstehende oder ergänzende AGB des Kunden werden nur Vertragsbestandteil, wenn Skycrowd ihrer Geltung ausdrücklich schriftlich zustimmt.</p>

        <h2>2. Leistungsumfang</h2>
        <p>2.1 Skycrowd erbringt insbesondere folgende Dienstleistungen:</p>
        <ul>
          <li>Vermittlung von Liegenschaften (Verkauf und Kauf)</li>
          <li>Marktwertanalysen und Bewertungen von Immobilien</li>
          <li>Beratung im Bereich Hypothekarfinanzierung und Investitionen</li>
          <li>Begleitung bei Sanierungs- und Bauprojekten</li>
        </ul>
        <p>2.2 Der konkrete Leistungsumfang ergibt sich aus dem jeweiligen schriftlichen Mandatsvertrag oder einer schriftlichen Auftragsbestätigung.</p>

        <h2>3. Online-Bewertungen und unverbindliche Indikationen</h2>
        <p>3.1 Die auf der Website kostenlos angebotenen Online-Bewertungen sowie sämtliche Berechnungen (z. B. Hypothekenrechner, Tragbarkeitsrechner) stellen ausschliesslich unverbindliche Markt-Indikationen dar und ersetzen weder eine fachliche Detailbewertung noch eine bankseitige Tragbarkeitsprüfung.</p>
        <p>3.2 Skycrowd übernimmt keine Gewähr für die Richtigkeit, Aktualität oder Vollständigkeit dieser Indikationen. Eine Haftung für Entscheidungen oder Massnahmen, die ausschliesslich auf solchen Online-Indikationen beruhen, ist ausgeschlossen.</p>

        <h2>4. Vertragsabschluss</h2>
        <p>4.1 Anfragen über die Website oder das Kontaktformular stellen kein verbindliches Angebot dar, sondern eine Aufforderung zur Abgabe eines Angebots durch Skycrowd.</p>
        <p>4.2 Ein verbindlicher Vertrag kommt erst durch Unterzeichnung eines schriftlichen Mandatsvertrags zustande.</p>
        <p>4.3 Vor Vertragsabschluss erbrachte Leistungen (Erstgespräch, Online-Bewertung) gelten als unverbindliche Vorleistungen ohne Vergütungsanspruch.</p>

        <h2>5. Mitwirkungspflichten des Kunden</h2>
        <p>5.1 Der Kunde stellt Skycrowd alle für die Mandatserfüllung erforderlichen Informationen und Unterlagen rechtzeitig, vollständig und wahrheitsgemäss zur Verfügung.</p>
        <p>5.2 Änderungen, die die Mandatserfüllung beeinflussen können (z. B. Verkaufsentscheidung, Preisvorstellung, Liegenschaftsmängel), sind unverzüglich mitzuteilen.</p>
        <p>5.3 Der Kunde sichert zu, zur Erteilung des Mandats berechtigt zu sein (z. B. Eigentum oder Verfügungsmacht über die Liegenschaft, Vorliegen der erforderlichen Vollmachten bei Miteigentum).</p>

        <h2>6. Vergütung</h2>
        <p>6.1 Die Vergütung von Skycrowd richtet sich nach dem im Mandatsvertrag schriftlich vereinbarten Honorarmodell. Es kann sich um eine Erfolgs-, Pauschal- oder Aufwandsvergütung handeln. Das anwendbare Modell wird vor Mandatsabschluss transparent besprochen und schriftlich festgehalten.</p>
        <p>6.2 Sämtliche Honorare verstehen sich exklusive der gesetzlichen Mehrwertsteuer.</p>
        <p>6.3 Auslagen und Drittkosten (z. B. Notar, Grundbuch, professionelle Fotografie, Inseratekosten) gelten als gesondert vereinbart und werden separat in Rechnung gestellt, sofern im Mandatsvertrag nicht ausdrücklich anders geregelt.</p>
        <p>6.4 Rechnungen sind innert 30 Tagen nach Rechnungsstellung ohne Abzug zur Zahlung fällig.</p>

        <h2>7. Vertraulichkeit</h2>
        <p>7.1 Skycrowd verpflichtet sich, alle ihr im Rahmen des Mandats anvertrauten Informationen vertraulich zu behandeln und nur im Rahmen der Mandatserfüllung zu verwenden.</p>
        <p>7.2 Die Vertraulichkeitspflicht gilt auch nach Beendigung des Mandats unbefristet weiter.</p>
        <p>7.3 Skycrowd ist berechtigt, Drittparteien (z. B. Notare, Banken, Gutachter) im Rahmen der Mandatserfüllung beizuziehen, sofern dies sachlich notwendig ist und der Kunde dem zugestimmt hat.</p>

        <h2>8. Haftung</h2>
        <p>8.1 Skycrowd haftet bei Vorsatz und grober Fahrlässigkeit nach den gesetzlichen Bestimmungen.</p>
        <p>8.2 Die Haftung für leichte Fahrlässigkeit ist — soweit gesetzlich zulässig — auf das vorhersehbare, vertragstypische Mass beschränkt. Eine Haftung für entgangenen Gewinn, indirekte Schäden oder Folgeschäden wird ausdrücklich ausgeschlossen.</p>
        <p>8.3 Die Haftung für Hilfspersonen ist im Rahmen von Art. 101 OR auf Vorsatz und grobe Fahrlässigkeit beschränkt.</p>
        <p>8.4 Die Haftungsbeschränkungen gelten nicht bei einer Verletzung des Lebens, des Körpers oder der Gesundheit.</p>

        <h2>9. Beendigung des Mandats</h2>
        <p>9.1 Das Mandatsverhältnis kann jederzeit durch beide Parteien schriftlich beendet werden, sofern der Mandatsvertrag nichts anderes vorsieht.</p>
        <p>9.2 Bei Beendigung steht Skycrowd die anteilige Vergütung der bis dahin erbrachten Leistungen zu.</p>

        <h2>10. Datenschutz</h2>
        <p>Die Bearbeitung von Personendaten erfolgt nach Massgabe der gesonderten <a href="/datenschutz">Datenschutzerklärung</a>, welche integrierender Bestandteil dieser AGB ist.</p>

        <h2>11. Schlussbestimmungen</h2>
        <p>11.1 Sollte eine Bestimmung dieser AGB unwirksam oder undurchführbar sein, wird die Wirksamkeit der übrigen Bestimmungen davon nicht berührt. An die Stelle der unwirksamen Bestimmung tritt eine zulässige Regelung, die dem wirtschaftlichen Zweck der unwirksamen Bestimmung am nächsten kommt.</p>
        <p>11.2 Änderungen oder Ergänzungen dieser AGB bedürfen der Schriftform.</p>
        <p>11.3 Skycrowd kann diese AGB jederzeit ändern. Änderungen werden den Kunden in geeigneter Form mitgeteilt und gelten als angenommen, sofern der Kunde nicht innert 30 Tagen schriftlich widerspricht.</p>

        <h2>12. Anwendbares Recht und Gerichtsstand</h2>
        <p>12.1 Es gilt ausschliesslich Schweizer Recht unter Ausschluss kollisionsrechtlicher Bestimmungen sowie unter Ausschluss des Übereinkommens der Vereinten Nationen über Verträge über den internationalen Warenkauf (CISG).</p>
        <p>12.2 Ausschliesslicher Gerichtsstand für sämtliche Streitigkeiten aus oder im Zusammenhang mit dem Mandatsverhältnis ist Bern, Schweiz. Zwingende gesetzliche Gerichtsstände bleiben vorbehalten.</p>

        <p className="text-[12px] text-ink-mute2 mt-12 pt-8 border-t border-line">{COMPANY.legal} · {CONTACT.full} · UID {COMPANY.uid}</p>
      </div>
    </section>
  )
}
