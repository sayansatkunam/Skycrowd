"use client"
import { useState } from "react"

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "", consent: false })
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const set = <K extends keyof typeof form>(k: K, v: typeof form[K]) => setForm({ ...form, [k]: v })

  const submit = async () => {
    setError(""); setLoading(true)
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) })
      if (!r.ok) throw new Error("Fehler beim Senden")
      setDone(true)
    } catch (e: unknown) { setError(e instanceof Error ? e.message : "Unbekannter Fehler") }
    finally { setLoading(false) }
  }

  if (done) return (
    <div className="bg-white border border-line p-10 text-center">
      <div className="w-12 h-12 bg-brand-50 mx-auto flex items-center justify-center mb-5">
        <svg className="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" /></svg>
      </div>
      <h3 className="font-serif text-2xl mb-2">Nachricht erhalten.</h3>
      <p className="text-ink-muted text-[13px]">Wir melden uns innerhalb von 24 Stunden.</p>
    </div>
  )

  return (
    <div className="bg-white border border-line p-7 lg:p-10">
      <div className="space-y-4">
        <div className="grid md:grid-cols-2 gap-3">
          <input className="input-x" placeholder="Name *" value={form.name} onChange={e => set("name", e.target.value)} />
          <input type="email" className="input-x" placeholder="E-Mail *" value={form.email} onChange={e => set("email", e.target.value)} />
        </div>
        <input type="tel" className="input-x" placeholder="Telefon" value={form.phone} onChange={e => set("phone", e.target.value)} />
        <input className="input-x" placeholder="Betreff" value={form.subject} onChange={e => set("subject", e.target.value)} />
        <textarea className="input-x min-h-[140px] resize-y" placeholder="Ihre Nachricht *" value={form.message} onChange={e => set("message", e.target.value)} />
        <label className="flex items-start gap-2.5 text-[12px] text-ink-muted leading-relaxed pt-1 cursor-pointer">
          <input type="checkbox" className="mt-0.5 accent-brand" checked={form.consent} onChange={e => set("consent", e.target.checked)} />
          <span>Ich stimme der Datenbearbeitung gemäss <a href="/datenschutz" className="underline hover:text-brand">Datenschutzerklärung</a> zu (Art. 6 DSG).</span>
        </label>
      </div>
      {error && <p className="text-red-600 text-[12px] mt-3">{error}</p>}
      <button onClick={submit} disabled={!form.name || !form.email || !form.message || !form.consent || loading} className="btn-primary mt-5 w-full">{loading ? "Wird gesendet …" : "Nachricht senden"}</button>
    </div>
  )
}
