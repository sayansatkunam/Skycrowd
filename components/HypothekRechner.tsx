"use client"
import { useState, useMemo } from "react"

const fmt = (n: number) => "CHF " + Math.round(n).toLocaleString("de-CH")

export default function HypothekRechner() {
  const [preis, setPreis] = useState(1200000)
  const [eigen, setEigen] = useState(300000)
  const [zins, setZins] = useState(1.8)
  const [einkommen, setEinkommen] = useState(160000)

  const r = useMemo(() => {
    const hypothek = Math.max(0, preis - eigen)
    const belehnung = (hypothek / preis) * 100
    const zinskosten = hypothek * (zins / 100)
    const amort = hypothek > preis * 0.667 ? (hypothek - preis * 0.667) / 15 : 0
    const unterhalt = preis * 0.01
    const lfdKosten = zinskosten + amort + unterhalt
    const tragbarkeit = (lfdKosten / einkommen) * 100
    const stresszins = 5
    const stressKosten = hypothek * (stresszins / 100) + amort + unterhalt
    const stressTragbar = (stressKosten / einkommen) * 100
    return { hypothek, belehnung, zinskosten, amort, unterhalt, lfdKosten, tragbarkeit, stressTragbar }
  }, [preis, eigen, zins, einkommen])

  return (
    <div className="grid lg:grid-cols-2 gap-10 items-start">
      <div className="bg-white border border-line p-7 lg:p-10 space-y-6">
        <Field label="Kaufpreis" value={preis} onChange={setPreis} min={300000} max={5000000} step={50000} suffix="CHF" />
        <Field label="Eigenmittel" value={eigen} onChange={setEigen} min={50000} max={preis} step={10000} suffix="CHF" />
        <Field label="Hypothekarzins" value={zins} onChange={setZins} min={0.5} max={6} step={0.1} suffix="%" decimals={1} />
        <Field label="Bruttoeinkommen / Jahr" value={einkommen} onChange={setEinkommen} min={50000} max={1000000} step={5000} suffix="CHF" />
      </div>

      <div className="space-y-4">
        <Stat label="Hypothek total" value={fmt(r.hypothek)} sub={`${r.belehnung.toFixed(0)}% Belehnung`} />
        <Stat label="Zinskosten / Jahr" value={fmt(r.zinskosten)} />
        {r.amort > 0 && <Stat label="Amortisation / Jahr" value={fmt(r.amort)} sub="2. Hypothek innert 15 Jahren" />}
        <Stat label="Unterhalt (1% Faustregel)" value={fmt(r.unterhalt)} />
        <div className="border-t border-line pt-4">
          <Stat label="Laufende Kosten / Jahr" value={fmt(r.lfdKosten)} large />
        </div>
        <div className={`p-5 ${r.tragbarkeit <= 33 ? "bg-brand-50 border-l-4 border-brand" : "bg-amber-50 border-l-4 border-amber-500"}`}>
          <p className="font-mono text-[10px] tracking-[0.18em] uppercase mb-2 text-ink-muted">— Tragbarkeit</p>
          <p className="text-3xl font-serif text-ink mb-1">{r.tragbarkeit.toFixed(1)}%</p>
          <p className="text-[12px] text-ink-muted">{r.tragbarkeit <= 33 ? "Innerhalb der Bankvorgabe (≤ 33%)." : "Über 33% — Bankprüfung nötig."}</p>
        </div>
        <div className="p-5 bg-cream border border-line">
          <p className="font-mono text-[10px] tracking-[0.18em] uppercase mb-2 text-ink-muted">— Kalkulatorischer Stresstest (5%)</p>
          <p className="text-2xl font-serif text-ink">{r.stressTragbar.toFixed(1)}%</p>
          <p className="text-[12px] text-ink-muted mt-1">Banken rechnen mit kalkulatorischem Zins von 4.5–5%. {r.stressTragbar <= 33 ? "Sie bestehen den Stresstest." : "Stresstest knapp — sprechen Sie mit uns."}</p>
        </div>
        <a href="/kontakt" className="block text-center btn-primary mt-2">Persönliche Finanzierungsberatung anfordern</a>
        <p className="text-[11px] text-ink-mute2 leading-relaxed pt-2">Diese Berechnung ist eine kalkulatorische Indikation und ersetzt keine bankenseitige Tragbarkeitsprüfung. Banken prüfen je nach Institut nach individuellen Kriterien.</p>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, min, max, step, suffix, decimals = 0 }: { label: string; value: number; onChange: (v: number) => void; min: number; max: number; step: number; suffix: string; decimals?: number }) {
  return (
    <div>
      <div className="flex justify-between items-baseline mb-2">
        <label className="text-[12px] text-ink-muted">{label}</label>
        <span className="font-mono text-[14px] text-ink">{value.toLocaleString("de-CH", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })} {suffix}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(parseFloat(e.target.value))} className="range-x w-full" />
    </div>
  )
}
function Stat({ label, value, sub, large }: { label: string; value: string; sub?: string; large?: boolean }) {
  return (
    <div className="flex justify-between items-baseline">
      <div>
        <p className="text-[12px] text-ink-muted">{label}</p>
        {sub && <p className="text-[10px] text-ink-mute2 mt-0.5">{sub}</p>}
      </div>
      <p className={`font-serif text-ink ${large ? "text-2xl" : "text-lg"}`}>{value}</p>
    </div>
  )
}
