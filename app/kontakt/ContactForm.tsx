"use client"
import { useState } from "react"

export default function ContactForm() {
  const [s, setS] = useState<"idle"|"loading"|"ok"|"err">("idle")
  const [f, setF] = useState({ name:"", email:"", phone:"", anliegen:"", message:"" })
  const ch = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) => setF(x => ({ ...x, [e.target.name]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setS("loading")
    try {
      const r = await fetch("/api/contact", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(f) })
      setS(r.ok ? "ok" : "err")
      if (r.ok) setF({ name:"", email:"", phone:"", anliegen:"", message:"" })
    } catch { setS("err") }
  }

  if (s === "ok") return (
    <div className="flex flex-col items-center justify-center h-64 text-center">
      <div className="w-14 h-14 border border-green-DEFAULT flex items-center justify-center mb-5">
        <svg className="w-7 h-7 text-green-DEFAULT" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
      </div>
      <h3 className="font-serif text-2xl font-light text-navy mb-2">Vielen Dank!</h3>
      <p className="text-stone-500 text-[14px]">Wir melden uns innerhalb von 24 Stunden.</p>
    </div>
  )

  const inp = "w-full border border-stone-200 px-4 py-3 text-[13px] text-navy placeholder:text-stone-400 focus:outline-none focus:border-navy transition-colors bg-white"

  return (
    <form onSubmit={submit} className="space-y-5">
      <div>
        <h2 className="font-serif text-3xl font-light text-navy mb-2">Anfrage senden</h2>
        <p className="text-stone-400 text-[13px]">Alle Felder mit * sind Pflichtfelder.</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-medium text-stone-400 uppercase tracking-[0.12em] mb-1.5">Name *</label>
          <input type="text" name="name" required value={f.name} onChange={ch} placeholder="Vollständiger Name" className={inp} />
        </div>
        <div>
          <label className="block text-[11px] font-medium text-stone-400 uppercase tracking-[0.12em] mb-1.5">E-Mail *</label>
          <input type="email" name="email" required value={f.email} onChange={ch} placeholder="ihre@email.ch" className={inp} />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-medium text-stone-400 uppercase tracking-[0.12em] mb-1.5">Telefon</label>
          <input type="tel" name="phone" value={f.phone} onChange={ch} placeholder="+41 79 000 00 00" className={inp} />
        </div>
        <div>
          <label className="block text-[11px] font-medium text-stone-400 uppercase tracking-[0.12em] mb-1.5">Anliegen</label>
          <select name="anliegen" value={f.anliegen} onChange={ch} className={inp}>
            <option value="">Bitte wählen</option>
            <option>Immobilie verkaufen</option>
            <option>Immobilie kaufen</option>
            <option>Finanzierungsberatung</option>
            <option>Immobilienbewertung</option>
            <option>Mehrfamilienhaus</option>
            <option>Sonstiges</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-[11px] font-medium text-stone-400 uppercase tracking-[0.12em] mb-1.5">Nachricht *</label>
        <textarea name="message" required value={f.message} onChange={ch} rows={5} placeholder="Beschreiben Sie Ihr Anliegen…" className={inp + " resize-none"} />
      </div>
      <p className="text-[11px] text-stone-400">Mit dem Absenden stimmen Sie unserer <a href="/datenschutz" className="text-green-DEFAULT underline">Datenschutzerklärung</a> zu. Wir verwenden Ihre Daten ausschliesslich zur Bearbeitung Ihrer Anfrage.</p>
      {s === "err" && <p className="text-[12px] text-red-500">Ein Fehler ist aufgetreten. Bitte rufen Sie uns direkt an: +41 79 427 72 79</p>}
      <button type="submit" disabled={s === "loading"} className="btn-primary w-full justify-center disabled:opacity-60">
        {s === "loading" ? "Wird gesendet…" : "Anfrage absenden"}
      </button>
    </form>
  )
}
