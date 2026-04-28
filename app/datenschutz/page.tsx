import { meta } from "@/lib/seo"
import { COMPANY, CONTACT } from "@/lib/data"

export const metadata = meta({
  title: "Datenschutzerklärung — Skycrowd AG",
  description: "Datenschutzerklärung der Skycrowd AG nach revidiertem Schweizer Datenschutzgesetz (revDSG) und EU-DSGVO.",
  path: "/datenschutz",

})

export default function Page() {
  return (
    <section className="bg-white pt-24 lg:pt-32 pb-24">
      <div className="max-w-[800px] mx-auto px-5 lg:px-10 prose-skycrowd">
        <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand mb-5">— Rechtliches</p>
        <h1 className="font-serif font-light text-4xl lg:text-5xl mb-3">Datenschutzerklärung</h1>
        <p className="text-[12px] text-ink-mute2 mb-12">Stand: 1. Januar 2026 · Version 1.0</p>

        <p>Die Skycrowd AG (nachfolgend &laquo;wir&raquo;, &laquo;uns&raquo;) nimmt den Schutz Ihrer Personendaten ernst. Diese Datenschutzerklärung informiert Sie umfassend über die Bearbeitung Ihrer Personendaten gemäss revidiertem Schweizer Datenschutzgesetz (revDSG, in Kraft seit 1. September 2023) und — soweit anwendbar — der EU-Datenschutz-Grundverordnung (DSGVO).</p>

        <h2>1. Verantwortlicher</h2>
        <p>Verantwortlich für die Bearbeitung Ihrer Personendaten ist:</p>
        <p>
          <strong>{COMPANY.legal}</strong><br/>
          {CONTACT.street}<br/>
          {CONTACT.zip} {CONTACT.city}<br/>
          Schweiz<br/><br/>
          E-Mail: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><br/>
          Telefon: <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a><br/>
          UID: {COMPANY.uid} · HR: {COMPANY.hr}
        </p>

        <h2>2. Begriffe</h2>
        <p><strong>Personendaten</strong> sind alle Angaben, die sich auf eine bestimmte oder bestimmbare natürliche Person beziehen (z. B. Name, Adresse, E-Mail, Telefonnummer, IP-Adresse). <strong>Bearbeitung</strong> ist jeder Umgang mit Personendaten, insbesondere das Beschaffen, Speichern, Verwenden, Verändern, Bekanntgeben, Archivieren oder Vernichten.</p>

        <h2>3. Welche Daten wir bearbeiten</h2>
        <p>Wir bearbeiten Personendaten ausschliesslich für die im Folgenden genannten Zwecke und nur, soweit dies erforderlich ist.</p>

        <h3>3.1 Beim Besuch unserer Website</h3>
        <p>Beim blossen Aufruf unserer Website werden automatisch Informationen erfasst, die Ihr Browser an unseren Server übermittelt: IP-Adresse (anonymisiert), Datum und Uhrzeit der Anfrage, übertragene Datenmenge, aufgerufene Seite, Browser-Typ und Version, Betriebssystem, Referrer-URL. Diese Daten werden ausschliesslich für die Sicherstellung des Betriebs und zur statistischen Auswertung anonymisiert verwendet.</p>

        <h3>3.2 Bei Kontaktaufnahme oder Online-Bewertung</h3>
        <p>Wenn Sie unser Kontaktformular oder unsere Online-Bewertung verwenden, bearbeiten wir folgende Daten: Anrede, Vor- und Nachname, E-Mail-Adresse, Telefonnummer (optional), Adressdaten, Angaben zur Liegenschaft (Lage, Fläche, Baujahr, Zustand), Anliegen sowie Inhalt Ihrer Nachricht.</p>

        <h3>3.3 Beim Abonnieren des Marktreports</h3>
        <p>Für den Versand des Skycrowd-Marktreports bearbeiten wir Ihren Namen, E-Mail-Adresse, Region und Profil (Eigentümer, Käufer, Investor). Eine Abmeldung ist jederzeit über den Abmeldelink im jeweiligen Mailing möglich.</p>

        <h3>3.4 Im Rahmen von Mandaten</h3>
        <p>Bei Beauftragung mit einem Vermittlungs- oder Beratungsmandat bearbeiten wir alle für die Vertragserfüllung erforderlichen Daten — insbesondere Eigentumsverhältnisse, Finanzdaten, Kommunikation mit Banken, Notaren und Käufern/Verkäufern.</p>

        <h2>4. Zwecke und Rechtsgrundlagen</h2>
        <p>Wir bearbeiten Personendaten zu folgenden Zwecken:</p>
        <ul>
          <li>Beantwortung von Anfragen und Erbringung unserer Dienstleistungen (Vertragserfüllung)</li>
          <li>Erstellung von Marktwertanalysen und Bewertungen</li>
          <li>Versand des Skycrowd-Marktreports (mit Ihrer Einwilligung)</li>
          <li>Erfüllung gesetzlicher Pflichten (z. B. Geldwäschereigesetz, Buchhaltung)</li>
          <li>Sicherstellung des Betriebs und der Sicherheit unserer Website (berechtigtes Interesse)</li>
          <li>Wahrung berechtigter Interessen (Geltendmachung oder Abwehr rechtlicher Ansprüche)</li>
        </ul>
        <p>Rechtsgrundlagen: Art. 6 Abs. 1 lit. a–f DSGVO (soweit anwendbar) sowie Art. 6 Abs. 6, Art. 31 revDSG.</p>

        <h2>5. Cookies und ähnliche Technologien</h2>
        <p>Unsere Website verwendet Cookies und vergleichbare Technologien. Wir unterscheiden zwischen:</p>
        <ul>
          <li><strong>Notwendige Cookies:</strong> Sind für den Betrieb der Website unverzichtbar (z. B. Sicherheits-Cookies, Sitzungsverwaltung). Werden ohne Einwilligung gesetzt.</li>
          <li><strong>Statistik-Cookies:</strong> Helfen, die Nutzung der Website anonymisiert zu verstehen. Nur mit Ihrer Einwilligung.</li>
          <li><strong>Marketing-Cookies:</strong> Werden für werbliche Zwecke gesetzt. Nur mit Ihrer ausdrücklichen Einwilligung.</li>
        </ul>
        <p>Sie können Ihre Cookie-Einstellungen jederzeit über das Cookie-Banner am unteren Bildschirmrand anpassen oder Cookies in Ihrem Browser blockieren.</p>

        <h2>6. Empfänger und Auftragsbearbeiter</h2>
        <p>Wir geben Personendaten nur weiter, wenn dies zur Erfüllung unserer Aufgaben erforderlich ist und eine Rechtsgrundlage besteht. Empfänger können sein:</p>
        <ul>
          <li>Auftragsbearbeiter (IT-Hosting, E-Mail-Versand) — vertraglich zur Wahrung des Datenschutzes verpflichtet</li>
          <li>Banken, Versicherungen, Notare im Rahmen von Mandaten — nur mit Ihrer Zustimmung</li>
          <li>Behörden bei gesetzlicher Verpflichtung</li>
        </ul>
        <p>Konkret nutzen wir folgende Auftragsbearbeiter:</p>
        <ul>
          <li><strong>Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA</strong> — Hosting der Website. Datenübermittlung in die USA erfolgt auf Grundlage der EU-Standardvertragsklauseln (SCC) und ergänzender Massnahmen.</li>
          <li><strong>Resend Inc., 2261 Market Street #5039, San Francisco, CA 94114, USA</strong> — E-Mail-Versand für Bewertungen, Marktreport und Kontaktanfragen. Datenübermittlung in die USA auf Grundlage der EU-Standardvertragsklauseln.</li>
          <li><strong>Google Fonts (Google Ireland Ltd.)</strong> — Schriftartendarstellung. Schriften werden lokal eingebunden, sodass kein Drittanbieter-Datentransfer beim Seitenaufruf entsteht.</li>
        </ul>

        <h2>7. Datenübermittlung ins Ausland</h2>
        <p>Bei der Nutzung der oben genannten Auftragsbearbeiter werden Personendaten in die USA übermittelt. Die USA verfügen aus Sicht des EDÖB nicht über einen mit der Schweiz/EU vergleichbaren Datenschutz. Die Übermittlung erfolgt deshalb auf Grundlage:</p>
        <ul>
          <li>EU-Standardvertragsklauseln (SCC) gemäss Durchführungsbeschluss (EU) 2021/914</li>
          <li>Schweizer Standardvertragsklauseln (anerkannt durch EDÖB)</li>
          <li>Ergänzender technischer und organisatorischer Massnahmen</li>
        </ul>

        <h2>8. Aufbewahrungsdauer</h2>
        <p>Wir bewahren Personendaten nur so lange auf, wie es für die jeweiligen Zwecke erforderlich ist:</p>
        <ul>
          <li>Anfragen ohne Mandat: Löschung nach max. 24 Monaten ohne weitere Kontaktaufnahme</li>
          <li>Mandatsdaten: 10 Jahre nach Mandatsabschluss (gesetzliche Aufbewahrungsfrist gemäss OR)</li>
          <li>Marktreport-Abonnement: bis zur Abmeldung</li>
          <li>Buchhaltungsunterlagen: 10 Jahre (Art. 958f OR)</li>
        </ul>

        <h2>9. Ihre Rechte</h2>
        <p>Sie haben jederzeit das Recht auf:</p>
        <ul>
          <li><strong>Auskunft</strong> über Ihre bei uns gespeicherten Daten (Art. 25 revDSG, Art. 15 DSGVO)</li>
          <li><strong>Berichtigung</strong> unrichtiger Daten (Art. 32 revDSG, Art. 16 DSGVO)</li>
          <li><strong>Löschung</strong> Ihrer Daten (Art. 32 revDSG, Art. 17 DSGVO)</li>
          <li><strong>Einschränkung</strong> der Bearbeitung (Art. 18 DSGVO)</li>
          <li><strong>Datenherausgabe / Datenportabilität</strong> (Art. 28 revDSG, Art. 20 DSGVO)</li>
          <li><strong>Widerspruch</strong> gegen die Bearbeitung (Art. 30 Abs. 2 lit. b revDSG, Art. 21 DSGVO)</li>
          <li><strong>Widerruf</strong> erteilter Einwilligungen mit Wirkung für die Zukunft</li>
          <li><strong>Beschwerde</strong> bei der zuständigen Aufsichtsbehörde</li>
        </ul>
        <p>Zur Geltendmachung Ihrer Rechte kontaktieren Sie uns über die in Ziffer 1 genannten Angaben. Wir antworten innerhalb von 30 Tagen.</p>

        <h2>10. Aufsichtsbehörde</h2>
        <p>Bei Beschwerden können Sie sich an folgende Aufsichtsbehörde wenden:</p>
        <p>
          <strong>Eidgenössischer Datenschutz- und Öffentlichkeitsbeauftragter (EDÖB)</strong><br/>
          Feldeggweg 1, 3003 Bern<br/>
          Tel.: +41 58 462 43 95<br/>
          <a href="https://www.edoeb.admin.ch" target="_blank" rel="noopener">www.edoeb.admin.ch</a>
        </p>
        <p>Für betroffene Personen aus der EU: zusätzlich die jeweilige nationale Datenschutzbehörde.</p>

        <h2>11. Datensicherheit</h2>
        <p>Wir treffen angemessene technische und organisatorische Massnahmen, um Ihre Personendaten gegen unbefugten Zugriff, Verlust, Missbrauch oder Veränderung zu schützen. Die Übertragung erfolgt verschlüsselt (HTTPS / TLS 1.3). Zugriffsrechte sind nach Need-to-know-Prinzip vergeben und dokumentiert.</p>

        <h2>12. Änderungen dieser Datenschutzerklärung</h2>
        <p>Wir behalten uns vor, diese Datenschutzerklärung anzupassen, um sie an geänderte Rechtslagen oder bei Änderungen unserer Dienstleistungen sowie der Datenverarbeitung zu aktualisieren. Massgebend ist jeweils die auf dieser Website veröffentlichte aktuelle Version.</p>

        <p className="text-[12px] text-ink-mute2 mt-12 pt-8 border-t border-line">{COMPANY.legal} · {CONTACT.full} · UID {COMPANY.uid}</p>
      </div>
    </section>
  )
}
