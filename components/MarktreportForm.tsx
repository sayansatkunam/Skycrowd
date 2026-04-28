"use client"
import { useState } from "react"

const REGIONEN = [
  "Bern-Mittelland","Köniz / Liebefeld","Belp & Aaretal","Stadt Bern","Ostermundigen / Muri",
  "Seeland & Biel","Berner Oberland","Schweiz – Übersicht",
]

export default function MarktreportForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [region, setRegion] = useState("Bern-Mittelland")
  const [profil, setProfil] = useState("eigentuemer")
  const [consent, setConsent] = useState(false)
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const submit = async () => {
    setError(""); setLoading(true)
    try {
      const r = await fetch("/api/marktreport", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, region, profil, consent }) })
      if (!r.ok) throw new Error("Fehler beim Senden")
      setDone(true)
    } catch (e: unknown) { setError(e instanceof Error ? e.message : "Unbekannter Fehler") }
    finally { setLoading(false) }
  }

  if (done) return (
    <div className="bg-white border border-line p-8 lg:p-10 text-center">
      <div className="w-12 h-12 bg-brand-50 mx-auto flex items-center justify-center mb-5">
        <svg className="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" /></svg>
      </div>
      <h3 className="font-serif text-2xl mb-2">Anmeldung bestätigt</h3>
      <p className="text-ink-muted text-[13px] max-w-sm mx-auto">Sie erhalten den nächsten Skycrowd-Marktreport für {region} per E-Mail. Quartalsweise Versendung.</p>
    </div>
  )

  return (
    <div className="bg-white border border-line p-7 lg:p-10">
      <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand mb-2">— Skycrowd Marktreport</p>
      <h3 className="font-serif text-2xl lg:text-3xl mb-3">Quartalsweise Marktdaten direkt in Ihr Postfach.</h3>
      <p className="text-ink-muted text-[13px] mb-6 leading-relaxed">Aktuelle Preisentwicklung, Transaktionsvolumen und Markt-Indikatoren für Ihre Region. Datenbasiert, kostenfrei, jederzeit kündbar.</p>
      <div className="space-y-3">
        <input className="input-x" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input type="email" className="input-x" placeholder="E-Mail" value={email} onChange={e => setEmail(e.target.value)} />
        <select className="input-x" value={region} onChange={e => setRegion(e.target.value)}>
          {REGIONEN.map(r => <option key={r}>{r}</option>)}
        </select>
        <div className="grid grid-cols-3 gap-2">
          {[{v:"eigentuemer",l:"Eigentümer"},{v:"kaeufer",l:"Käufer"},{v:"investor",l:"Investor"}].map(p => (
            <button key={p.v} onClick={() => setProfil(p.v)} className={`py-2.5 text-[12px] border transition-all ${profil === p.v ? "border-brand bg-brand-50 text-brand" : "border-line hover:border-brand"}`}>{p.l}</button>
          ))}
        </div>
        <label className="flex items-start gap-2.5 text-[12px] text-ink-muted leading-relaxed pt-2 cursor-pointer">
          <input type="checkbox" className="mt-0.5 accent-brand" checked={consent} onChange={e => setConsent(e.target.checked)} />
          <span>Ich stimme der Datenbearbeitung gemäss <a href="/datenschutz" className="underline hover:text-brand">Datenschutzerklärung</a> zu. Abmeldung jederzeit möglich.</span>
        </label>
      </div>
      {error && <p className="text-red-600 text-[12px] mt-3">{error}</p>}
      <button onClick={submit} disabled={!name || !email || !consent || loading} className="btn-primary mt-5 w-full">{loading ? "Wird gesendet …" : "Marktreport abonnieren"}</button>
    </div>
  )
}
