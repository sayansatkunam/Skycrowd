"use client"
import { useState } from "react"

type Step = 1 | 2 | 3 | 4 | 5
interface Form {
  type: string; ort: string; plz: string; flaeche: string; zimmer: string; baujahr: string;
  zustand: string; intent: string; name: string; email: string; phone: string; consent: boolean
}

export default function Bewertungstool() {
  const [step, setStep] = useState<Step>(1)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [form, setForm] = useState<Form>({
    type: "", ort: "", plz: "", flaeche: "", zimmer: "", baujahr: "",
    zustand: "", intent: "", name: "", email: "", phone: "", consent: false,
  })
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm({ ...form, [k]: v })
  const next = () => setStep(s => Math.min(5, s + 1) as Step)
  const back = () => setStep(s => Math.max(1, s - 1) as Step)

  const submit = async () => {
    setError(""); setLoading(true)
    try {
      const r = await fetch("/api/bewertung", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) })
      if (!r.ok) throw new Error("Fehler beim Senden")
      setSubmitted(true)
    } catch (e: unknown) { setError(e instanceof Error ? e.message : "Unbekannter Fehler") }
    finally { setLoading(false) }
  }

  if (submitted) return (
    <div className="bg-white p-10 lg:p-14 border border-line text-center">
      <div className="w-14 h-14 bg-brand-50 mx-auto flex items-center justify-center mb-6">
        <svg className="w-7 h-7 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" /></svg>
      </div>
      <h3 className="font-serif text-3xl mb-3">Vielen Dank, {form.name.split(" ")[0]}.</h3>
      <p className="text-ink-muted max-w-md mx-auto leading-relaxed">Wir prüfen Ihre Angaben und melden uns innerhalb von 24 Stunden mit einer fundierten Einschätzung. Bei Hochpriorität direkt per Telefon.</p>
    </div>
  )

  return (
    <div className="bg-white border border-line p-7 lg:p-12">
      <div className="flex items-center gap-1.5 mb-8">
        {[1,2,3,4,5].map(n => (
          <div key={n} className={`h-1 flex-1 transition-all ${n <= step ? "bg-brand" : "bg-line"}`} />
        ))}
      </div>
      <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand mb-2">— Schritt {step} / 5</p>

      {step === 1 && (<>
        <h3 className="font-serif text-2xl lg:text-3xl mb-6">Was möchten Sie bewerten lassen?</h3>
        <div className="grid grid-cols-2 gap-2.5">
          {["Einfamilienhaus","Eigentumswohnung","Mehrfamilienhaus","Bauland","Renditeliegenschaft","Geschäftsliegenschaft"].map(t => (
            <button key={t} onClick={() => { set("type", t); next() }} className={`p-4 text-left text-[13px] border transition-all ${form.type === t ? "border-brand bg-brand-50" : "border-line hover:border-brand"}`}>{t}</button>
          ))}
        </div>
      </>)}

      {step === 2 && (<>
        <h3 className="font-serif text-2xl lg:text-3xl mb-6">Wo befindet sich die Liegenschaft?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input className="input-x md:col-span-1" placeholder="PLZ" value={form.plz} onChange={e => set("plz", e.target.value)} />
          <input className="input-x md:col-span-2" placeholder="Ort / Gemeinde" value={form.ort} onChange={e => set("ort", e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-3 mt-3">
          <input className="input-x" placeholder="Wohnfläche (m²)" value={form.flaeche} onChange={e => set("flaeche", e.target.value)} />
          <input className="input-x" placeholder="Zimmerzahl" value={form.zimmer} onChange={e => set("zimmer", e.target.value)} />
        </div>
        <div className="flex gap-3 mt-7">
          <button onClick={back} className="btn-text">Zurück</button>
          <button onClick={next} disabled={!form.ort || !form.plz} className="btn-primary ml-auto">Weiter</button>
        </div>
      </>)}

      {step === 3 && (<>
        <h3 className="font-serif text-2xl lg:text-3xl mb-6">Objektzustand</h3>
        <input className="input-x mb-3" placeholder="Baujahr" value={form.baujahr} onChange={e => set("baujahr", e.target.value)} />
        <p className="text-[12px] text-ink-mute2 mb-2 mt-3">Aktueller Zustand</p>
        <div className="grid grid-cols-2 gap-2.5">
          {["Neuwertig / saniert","Gepflegt / gut","Renovationsbedarf","Sanierungsbedürftig"].map(z => (
            <button key={z} onClick={() => set("zustand", z)} className={`p-3 text-left text-[12px] border transition-all ${form.zustand === z ? "border-brand bg-brand-50" : "border-line hover:border-brand"}`}>{z}</button>
          ))}
        </div>
        <div className="flex gap-3 mt-7">
          <button onClick={back} className="btn-text">Zurück</button>
          <button onClick={next} disabled={!form.zustand || !form.baujahr} className="btn-primary ml-auto">Weiter</button>
        </div>
      </>)}

      {step === 4 && (<>
        <h3 className="font-serif text-2xl lg:text-3xl mb-6">Was ist Ihr Anliegen?</h3>
        <div className="space-y-2">
          {[
            { v: "verkauf", l: "Ich plane einen Verkauf", d: "Marktwert für Verkaufsentscheidung" },
            { v: "refi", l: "Hypothek / Refinanzierung", d: "Beleihungswert für Bank" },
            { v: "info", l: "Reine Wertinformation", d: "Vermögensplanung, Erbteilung, Scheidung" },
          ].map(o => (
            <button key={o.v} onClick={() => set("intent", o.v)} className={`w-full p-4 text-left border transition-all ${form.intent === o.v ? "border-brand bg-brand-50" : "border-line hover:border-brand"}`}>
              <div className="text-[13px] font-medium text-ink">{o.l}</div>
              <div className="text-[11px] text-ink-mute2 mt-1">{o.d}</div>
            </button>
          ))}
        </div>
        <div className="flex gap-3 mt-7">
          <button onClick={back} className="btn-text">Zurück</button>
          <button onClick={next} disabled={!form.intent} className="btn-primary ml-auto">Weiter</button>
        </div>
      </>)}

      {step === 5 && (<>
        <h3 className="font-serif text-2xl lg:text-3xl mb-3">Ihre Kontaktdaten</h3>
        <p className="text-[13px] text-ink-muted mb-6">Wir senden Ihnen die fundierte Bewertung innerhalb von 24 Stunden zu.</p>
        <div className="space-y-3">
          <input className="input-x" placeholder="Vor- und Nachname" value={form.name} onChange={e => set("name", e.target.value)} />
          <input type="email" className="input-x" placeholder="E-Mail" value={form.email} onChange={e => set("email", e.target.value)} />
          <input type="tel" className="input-x" placeholder="Telefon (optional)" value={form.phone} onChange={e => set("phone", e.target.value)} />
          <label className="flex items-start gap-2.5 text-[12px] text-ink-muted leading-relaxed pt-2 cursor-pointer">
            <input type="checkbox" className="mt-0.5 accent-brand" checked={form.consent} onChange={e => set("consent", e.target.checked)} />
            <span>Ich stimme der Bearbeitung meiner Daten gemäss <a href="/datenschutz" className="underline hover:text-brand">Datenschutzerklärung</a> zu (Art. 6 DSG / Art. 6 DSGVO).</span>
          </label>
        </div>
        {error && <p className="text-red-600 text-[12px] mt-3">{error}</p>}
        <div className="flex gap-3 mt-7">
          <button onClick={back} className="btn-text">Zurück</button>
          <button onClick={submit} disabled={!form.name || !form.email || !form.consent || loading} className="btn-primary ml-auto">{loading ? "Wird gesendet …" : "Bewertung anfordern"}</button>
        </div>
      </>)}
    </div>
  )
}
