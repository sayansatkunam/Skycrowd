"use client"
import { useState } from "react"
import { searchPlz } from "@/lib/plz"

type Phase = "data" | "estimate" | "contact" | "done"

// Which fields are relevant per type
const TYPE_CONFIG: Record<string, {
  flaecheLabel: string
  showZimmer: boolean
  showEinheiten: boolean
  showBaujahr: boolean
  showZustand: boolean
  showZone: boolean
  einheitenLabel?: string
}> = {
  "Einfamilienhaus":       { flaecheLabel: "Wohnfläche (m²)", showZimmer: true,  showEinheiten: false, showBaujahr: true,  showZustand: true,  showZone: false },
  "Eigentumswohnung":      { flaecheLabel: "Wohnfläche (m²)", showZimmer: true,  showEinheiten: false, showBaujahr: true,  showZustand: true,  showZone: false },
  "Mehrfamilienhaus":      { flaecheLabel: "Gesamtfläche (m²)", showZimmer: false, showEinheiten: true,  showBaujahr: true,  showZustand: true,  showZone: false, einheitenLabel: "Anzahl Wohneinheiten" },
  "Renditeliegenschaft":   { flaecheLabel: "Gesamtfläche (m²)", showZimmer: false, showEinheiten: true,  showBaujahr: true,  showZustand: true,  showZone: false, einheitenLabel: "Anzahl Einheiten" },
  "Geschäftsliegenschaft": { flaecheLabel: "Nutzfläche (m²)",  showZimmer: false, showEinheiten: true,  showBaujahr: true,  showZustand: true,  showZone: false, einheitenLabel: "Büros / Einheiten" },
  "Bauland":               { flaecheLabel: "Grundstücksfläche (m²)", showZimmer: false, showEinheiten: false, showBaujahr: false, showZustand: false, showZone: true },
}

interface FormData {
  type: string; plz: string; ort: string; kanton: string
  flaeche: number; zimmer: string; einheiten: string
  baujahr: number; zustand: string; zone: string
}
interface ContactData { name: string; email: string; phone: string; consent: boolean }

// CHF/m² Basispreise Q1/2026 nach Kanton
const BASE_PRICE: Record<string, number> = {
  ZH: 13500, ZG: 14000, GE: 12500, VD: 9500, BS: 9000, BL: 8000,
  BE: 8000,  LU: 8500,  SG: 7500,  AG: 7000, SZ: 10500, TI: 7200,
  GR: 6500,  VS: 6000,  FR: 7800,  SO: 6800, TG: 6500,  AR: 6200,
  NE: 6500,  JU: 5500,  GL: 5500,  OW: 6000, NW: 7500,  SH: 7000,
  UR: 5200,  AI: 5800,
}
const TYPE_FACTOR: Record<string, number> = {
  "Einfamilienhaus": 1.0, "Eigentumswohnung": 0.90, "Mehrfamilienhaus": 1.15,
  "Renditeliegenschaft": 1.10, "Geschäftsliegenschaft": 0.82, "Bauland": 0.35,
}
const CONDITION_FACTOR: Record<string, number> = {
  "Neuwertig / saniert": 1.12, "Gepflegt / gut": 1.0,
  "Renovationsbedarf": 0.88, "Sanierungsbedürftig": 0.74,
}
const ZONE_FACTOR: Record<string, number> = {
  "Wohnzone W2": 1.0, "Wohnzone W3": 1.2, "Mischzone": 1.15,
  "Gewerbezone": 0.85, "Industriezone": 0.60, "Landwirtschaftszone": 0.15,
}

function calcEstimate(d: FormData) {
  const base = BASE_PRICE[d.kanton] ?? 8000
  const typF = TYPE_FACTOR[d.type] ?? 1.0
  const condF = d.zustand ? (CONDITION_FACTOR[d.zustand] ?? 1.0) : 1.0
  const ageF = !d.baujahr ? 1.0 : d.baujahr >= 2010 ? 1.05 : d.baujahr >= 1990 ? 1.0 : d.baujahr >= 1970 ? 0.95 : 0.88
  const zoneF = d.zone ? (ZONE_FACTOR[d.zone] ?? 1.0) : 1.0
  const mid = base * typF * condF * ageF * zoneF * d.flaeche
  const lo = Math.round(mid * 0.88 / 10000) * 10000
  const hi = Math.round(mid * 1.12 / 10000) * 10000
  return { lo, hi, mid: Math.round(mid / 10000) * 10000, pricePerM2: Math.round(base * typF * condF * ageF * zoneF) }
}
function chf(n: number) { return "CHF " + n.toLocaleString("de-CH") }

const ZIMMER_OPTS = ["1","1.5","2","2.5","3","3.5","4","4.5","5","5.5","6+"]
const EINHEITEN_OPTS = ["2","3","4","5","6","7","8","9","10","11–15","16–20","20+"]
const ZONE_OPTS = ["Wohnzone W2","Wohnzone W3","Mischzone","Gewerbezone","Industriezone","Landwirtschaftszone"]

export default function Bewertungstool() {
  const [phase, setPhase] = useState<Phase>("data")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [suggestions, setSuggestions] = useState<ReturnType<typeof searchPlz>>([])
  const [d, setD] = useState<FormData>({
    type: "", plz: "", ort: "", kanton: "", flaeche: 120,
    zimmer: "", einheiten: "", baujahr: 1995, zustand: "", zone: "",
  })
  const [c, setC] = useState<ContactData>({ name: "", email: "", phone: "", consent: false })

  const setField = <K extends keyof FormData>(k: K, v: FormData[K]) => setD(f => ({ ...f, [k]: v }))
  const setCField = <K extends keyof ContactData>(k: K, v: ContactData[K]) => setC(f => ({ ...f, [k]: v }))

  const cfg = d.type ? TYPE_CONFIG[d.type] : null

  // Dynamic validation based on type
  const canCalc = !!(
    d.type && d.ort && d.plz &&
    (!cfg?.showZimmer || d.zimmer) &&
    (!cfg?.showEinheiten || d.einheiten) &&
    (!cfg?.showZustand || d.zustand) &&
    (!cfg?.showZone || d.zone)
  )

  const estimate = canCalc ? calcEstimate(d) : null

  const handleOrtInput = (q: string) => {
    setField("ort", q); setField("kanton", "")
    setSuggestions(searchPlz(q))
  }
  const handlePlzInput = (q: string) => {
    setField("plz", q)
    if (/^\d{4}$/.test(q)) setSuggestions(searchPlz(q))
  }
  const pickLocation = (r: { plz: string; ort: string; kanton: string }) => {
    setD(f => ({ ...f, plz: r.plz, ort: r.ort, kanton: r.kanton }))
    setSuggestions([])
  }
  // When type changes, reset type-specific fields
  const selectType = (t: string) => {
    setD(f => ({ ...f, type: t, zimmer: "", einheiten: "", zustand: "", zone: "" }))
  }

  const submitLead = async () => {
    setError(""); setLoading(true)
    try {
      const body = { ...d, ...c, estimate: estimate ? { lo: estimate.lo, hi: estimate.hi } : null }
      const r = await fetch("/api/bewertung", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      if (!r.ok) throw new Error("Fehler beim Senden")
      setPhase("done")
    } catch (e: unknown) { setError(e instanceof Error ? e.message : "Fehler") }
    finally { setLoading(false) }
  }

  // ── DONE ──────────────────────────────────────────────────────────────────
  if (phase === "done") return (
    <div className="bg-white border border-line p-10 lg:p-14 text-center">
      <div className="w-14 h-14 bg-brand-50 mx-auto flex items-center justify-center mb-6">
        <svg className="w-7 h-7 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7"/>
        </svg>
      </div>
      <h3 className="font-serif text-3xl mb-3">Dossier wird erstellt, {c.name.split(" ")[0]}.</h3>
      <p className="text-ink-muted max-w-md mx-auto leading-relaxed text-[15px]">
        Wir erstellen Ihr persönliches Bewertungsdossier und senden es innerhalb von 24 Stunden an <strong>{c.email}</strong>.
      </p>
      <p className="mt-4 text-[13px] text-ink-mute2">Direkt erreichbar: <a href="tel:+41794277279" className="underline hover:text-brand">+41 79 427 72 79</a></p>
    </div>
  )

  // ── CONTACT ───────────────────────────────────────────────────────────────
  if (phase === "contact") return (
    <div className="bg-white border border-line p-7 lg:p-12">
      <div className="flex gap-1.5 mb-8">{[1,2,3].map(n => <div key={n} className="h-1 flex-1 bg-brand"/>)}</div>
      {estimate && (
        <div className="bg-brand-50 border border-brand/20 p-5 mb-8 flex items-center gap-5">
          <div className="flex-1">
            <p className="text-[11px] font-mono uppercase tracking-widest text-brand mb-1">Ihr Sofort-Richtwert</p>
            <p className="font-serif text-2xl font-semibold text-ink">{chf(estimate.lo)} — {chf(estimate.hi)}</p>
            <p className="text-[12px] text-ink-muted mt-1">{d.ort} · {d.type} · {d.flaeche} m²</p>
          </div>
        </div>
      )}
      <h3 className="font-serif text-2xl lg:text-3xl mb-2">Kostenloses Dossier erhalten</h3>
      <p className="text-[13px] text-ink-muted mb-6 leading-relaxed">
        Wir erstellen Ihr persönliches Bewertungsdossier mit Vergleichsobjekten, Marktanalyse und konkreten Handlungsempfehlungen — kostenlos und unverbindlich.
      </p>
      <div className="space-y-3">
        <input className="input-x" placeholder="Vor- und Nachname *" value={c.name} onChange={e => setCField("name", e.target.value)}/>
        <input type="email" className="input-x" placeholder="E-Mail-Adresse *" value={c.email} onChange={e => setCField("email", e.target.value)}/>
        <input type="tel" className="input-x" placeholder="Telefon (für Rückfragen)" value={c.phone} onChange={e => setCField("phone", e.target.value)}/>
        <label className="flex items-start gap-2.5 text-[12px] text-ink-muted leading-relaxed pt-1 cursor-pointer">
          <input type="checkbox" className="mt-0.5 accent-brand flex-shrink-0" checked={c.consent} onChange={e => setCField("consent", e.target.checked)}/>
          <span>Ich stimme der Bearbeitung meiner Daten gemäss <a href="/datenschutz" className="underline hover:text-brand">Datenschutzerklärung</a> zu (Art. 6 DSG/DSGVO).</span>
        </label>
      </div>
      {error && <p className="text-red-600 text-[12px] mt-3">{error}</p>}
      <div className="flex gap-3 mt-7">
        <button onClick={() => setPhase("estimate")} className="btn-text">Zurück</button>
        <button onClick={submitLead} disabled={!c.name || !c.email || !c.consent || loading} className="btn-primary ml-auto">
          {loading ? "Wird gesendet …" : "Dossier anfordern →"}
        </button>
      </div>
      <p className="text-[11px] text-ink-mute2 mt-4 text-center">Kostenlos · Unverbindlich · Kein Spam</p>
    </div>
  )

  // ── ESTIMATE ──────────────────────────────────────────────────────────────
  if (phase === "estimate" && estimate) return (
    <div className="bg-white border border-line p-7 lg:p-12">
      <div className="flex gap-1.5 mb-8">
        {[1,2].map(n => <div key={n} className="h-1 flex-1 bg-brand"/>)}
        <div className="h-1 flex-1 bg-line"/>
      </div>
      <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand mb-4">— Sofort-Richtwert</p>
      <div className="border-l-4 border-brand pl-5 mb-8">
        <p className="text-[13px] text-ink-muted mb-1">{d.type} · {d.flaeche} m² · {d.ort} ({d.kanton})</p>
        <h3 className="font-serif text-3xl lg:text-4xl font-semibold text-ink leading-tight">
          {chf(estimate.lo)}<span className="text-ink/40 mx-2">—</span>{chf(estimate.hi)}
        </h3>
        <p className="text-[12px] text-ink-muted mt-2">ca. {chf(estimate.pricePerM2)} / m² · Richtwert Q1/2026</p>
      </div>
      <div className="bg-cream border border-line-soft p-5 mb-7">
        <p className="text-[12px] font-semibold text-ink mb-3 uppercase tracking-wide">Im kostenlosen Dossier enthalten:</p>
        <ul className="space-y-2">
          {["Detaillierte Marktwertanalyse mit Vergleichstransaktionen","Aktuelle Preisübersicht Ihrer Gemeinde","Verkaufsstrategie & optimaler Zeitpunkt","Persönliche Empfehlung von Sayan oder Sajeevan Satkunam"].map((item,i) => (
            <li key={i} className="flex items-start gap-2.5 text-[13px] text-ink-muted">
              <svg className="w-4 h-4 text-brand flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <p className="text-[12px] text-ink-mute2 mb-6 italic">* Richtwert auf Basis statistischer Marktdaten. Das persönliche Dossier berücksichtigt Lage und Ausstattung präziser.</p>
      <div className="flex gap-3">
        <button onClick={() => setPhase("data")} className="btn-text">Angaben anpassen</button>
        <button onClick={() => setPhase("contact")} className="btn-primary ml-auto">Kostenloses Dossier erhalten →</button>
      </div>
    </div>
  )

  // ── DATA INPUT ────────────────────────────────────────────────────────────
  return (
    <div className="bg-white border border-line p-7 lg:p-12">
      <div className="flex gap-1.5 mb-8">
        <div className="h-1 flex-1 bg-brand"/>
        {[2,3].map(n => <div key={n} className="h-1 flex-1 bg-line"/>)}
      </div>
      <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand mb-2">— Schritt 1 / 3</p>
      <h3 className="font-serif text-2xl lg:text-3xl mb-7">Angaben zur Liegenschaft</h3>

      {/* Objekttyp */}
      <div className="mb-6">
        <p className="text-[12px] text-ink-muted mb-2 font-medium">Objekttyp *</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {Object.keys(TYPE_CONFIG).map(t => (
            <button key={t} onClick={() => selectType(t)}
              className={`p-3 text-left text-[12px] border transition-all leading-tight ${d.type === t ? "border-brand bg-brand-50 text-brand font-medium" : "border-line hover:border-brand text-ink"}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Standort */}
      <div className="mb-6">
        <p className="text-[12px] text-ink-muted mb-2 font-medium">Standort *</p>
        <div className="grid grid-cols-3 gap-2.5">
          <div>
            <input className="input-x w-full" placeholder="PLZ" value={d.plz} maxLength={4}
              onChange={e => handlePlzInput(e.target.value)}
              onBlur={() => setTimeout(() => setSuggestions([]), 180)}/>
          </div>
          <div className="relative col-span-2">
            <input className="input-x w-full" placeholder="Ort / Gemeinde" value={d.ort} autoComplete="off"
              onChange={e => handleOrtInput(e.target.value)}
              onFocus={() => d.ort && setSuggestions(searchPlz(d.ort))}
              onBlur={() => setTimeout(() => setSuggestions([]), 180)}/>
            {suggestions.length > 0 && (
              <ul className="absolute top-full left-0 right-0 z-30 bg-white border border-line shadow-lg mt-0.5 max-h-48 overflow-y-auto">
                {suggestions.map((s, i) => (
                  <li key={i}>
                    <button type="button" onMouseDown={() => pickLocation(s)}
                      className="w-full text-left px-4 py-2.5 text-[13px] hover:bg-cream flex items-center justify-between gap-3">
                      <span className="font-medium text-ink">{s.ort}</span>
                      <span className="text-ink-mute2 text-[11px] tabular-nums">{s.plz} · {s.kanton}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Conditional fields based on type */}
      {cfg && (<>
        {/* Fläche */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[12px] text-ink-muted font-medium">{cfg.flaecheLabel}</p>
            <span className="font-semibold text-ink tabular-nums">{d.flaeche} m²</span>
          </div>
          <input type="range" min={d.type === "Bauland" ? 100 : 20} max={d.type === "Bauland" ? 5000 : 600}
            step={d.type === "Bauland" ? 50 : 5} value={d.flaeche}
            onChange={e => setField("flaeche", Number(e.target.value))}
            className="w-full accent-brand h-1.5 cursor-pointer"/>
          <div className="flex justify-between text-[10px] text-ink-mute2 mt-1">
            {d.type === "Bauland"
              ? <><span>100 m²</span><span>2'500 m²</span><span>5'000 m²</span></>
              : <><span>20 m²</span><span>300 m²</span><span>600 m²</span></>}
          </div>
        </div>

        {/* Zimmerzahl — nur für EFH & Wohnung */}
        {cfg.showZimmer && (
          <div className="mb-6">
            <p className="text-[12px] text-ink-muted mb-2 font-medium">Zimmerzahl *</p>
            <div className="flex flex-wrap gap-1.5">
              {ZIMMER_OPTS.map(z => (
                <button key={z} onClick={() => setField("zimmer", z)}
                  className={`px-3.5 py-2 text-[12px] border transition-all ${d.zimmer === z ? "border-brand bg-brand text-white font-medium" : "border-line hover:border-brand text-ink"}`}>
                  {z}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Einheiten — für MFH, Rendite, Geschäft */}
        {cfg.showEinheiten && (
          <div className="mb-6">
            <p className="text-[12px] text-ink-muted mb-2 font-medium">{cfg.einheitenLabel} *</p>
            <div className="flex flex-wrap gap-1.5">
              {EINHEITEN_OPTS.map(e => (
                <button key={e} onClick={() => setField("einheiten", e)}
                  className={`px-3.5 py-2 text-[12px] border transition-all ${d.einheiten === e ? "border-brand bg-brand text-white font-medium" : "border-line hover:border-brand text-ink"}`}>
                  {e}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Bauzone — nur für Bauland */}
        {cfg.showZone && (
          <div className="mb-6">
            <p className="text-[12px] text-ink-muted mb-2 font-medium">Nutzungszone *</p>
            <div className="grid grid-cols-2 gap-2">
              {ZONE_OPTS.map(z => (
                <button key={z} onClick={() => setField("zone", z)}
                  className={`p-3 text-left text-[12px] border transition-all ${d.zone === z ? "border-brand bg-brand-50 text-brand font-medium" : "border-line hover:border-brand text-ink"}`}>
                  {z}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Baujahr — nicht für Bauland */}
        {cfg.showBaujahr && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[12px] text-ink-muted font-medium">Baujahr</p>
              <span className="font-semibold text-ink tabular-nums">{d.baujahr}</span>
            </div>
            <input type="range" min={1900} max={2026} step={1} value={d.baujahr}
              onChange={e => setField("baujahr", Number(e.target.value))}
              className="w-full accent-brand h-1.5 cursor-pointer"/>
            <div className="flex justify-between text-[10px] text-ink-mute2 mt-1">
              <span>1900</span><span>1960</span><span>2000</span><span>2026</span>
            </div>
          </div>
        )}

        {/* Zustand — nicht für Bauland */}
        {cfg.showZustand && (
          <div className="mb-8">
            <p className="text-[12px] text-ink-muted mb-2 font-medium">Objektzustand *</p>
            <div className="grid grid-cols-2 gap-2">
              {["Neuwertig / saniert","Gepflegt / gut","Renovationsbedarf","Sanierungsbedürftig"].map(z => (
                <button key={z} onClick={() => setField("zustand", z)}
                  className={`p-3 text-left text-[12px] border transition-all ${d.zustand === z ? "border-brand bg-brand-50 text-brand font-medium" : "border-line hover:border-brand text-ink"}`}>
                  {z}
                </button>
              ))}
            </div>
          </div>
        )}
      </>)}

      <button onClick={() => setPhase("estimate")} disabled={!canCalc}
        className="btn-primary w-full py-4 text-[14px] font-semibold disabled:opacity-40 disabled:cursor-not-allowed">
        Richtwert berechnen →
      </button>
      <p className="text-[11px] text-ink-mute2 text-center mt-3">Sofortiger Richtwert · Danach kostenloses Dossier · Unverbindlich</p>
    </div>
  )
}
