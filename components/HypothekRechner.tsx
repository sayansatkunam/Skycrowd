"use client"
import { useState } from "react"
import Link from "next/link"

const fCHF = (n: number) => new Intl.NumberFormat("de-CH", { style: "currency", currency: "CHF", maximumFractionDigits: 0 }).format(n)
const fPct = (n: number) => n.toFixed(2) + " %"

function Slider({ label, value, min, max, step, fmt, onChange, warn }: {
  label: string; value: number; min: number; max: number; step: number
  fmt: (v: number) => string; onChange: (v: number) => void; warn?: string
}) {
  return (
    <div>
      <div className="flex justify-between items-baseline mb-2">
        <label className="text-[12px] font-medium text-stone-500 uppercase tracking-wide">{label}</label>
        <span className="font-serif text-lg text-green-DEFAULT">{fmt(value)}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(+e.target.value)}
        className="w-full h-1 rounded-none appearance-none cursor-pointer accent-green-DEFAULT bg-stone-200"
      />
      <div className="flex justify-between text-[11px] text-stone-400 mt-1"><span>{fmt(min)}</span><span>{fmt(max)}</span></div>
      {warn && <p className="text-[11px] text-red-500 mt-1">{warn}</p>}
    </div>
  )
}

function Result({ label, value, note, ok }: { label: string; value: string; note: string; ok?: boolean }) {
  const border = ok === undefined ? "border-stone-200" : ok ? "border-green-DEFAULT" : "border-red-400"
  const val = ok === undefined ? "text-navy" : ok ? "text-green-700" : "text-red-600"
  return (
    <div className={`border-l-4 ${border} pl-4 py-1`}>
      <p className="text-[11px] text-stone-400 uppercase tracking-wide mb-0.5">{label}</p>
      <p className={`font-serif text-2xl font-light ${val}`}>{value}</p>
      <p className="text-[11px] text-stone-500 mt-0.5">{note}</p>
    </div>
  )
}

export default function HypothekRechner() {
  const [kp, setKp] = useState(800000)
  const [ek, setEk] = useState(200000)
  const [zins, setZins] = useState(1.85)
  const [lz, setLz] = useState(10)
  const [eink, setEink] = useState(9000)
  const [typ, setTyp] = useState<"fix"|"saron">("fix")

  const hyp = Math.max(0, kp - ek)
  const ekPct = kp > 0 ? (ek / kp) * 100 : 0
  const ekOk = ekPct >= 20
  const effZ = typ === "saron" ? 0.90 : zins
  const mZ = effZ / 100 / 12
  const n = lz * 12
  const rate = mZ > 0 ? hyp * (mZ * Math.pow(1 + mZ, n)) / (Math.pow(1 + mZ, n) - 1) : hyp / n
  const nk = kp * 0.008 / 12
  const trag = eink > 0 ? ((rate + nk) / eink) * 100 : 0
  const tragOk = trag <= 33
  const sr = hyp * (0.05/12 * Math.pow(1+0.05/12,n)) / (Math.pow(1+0.05/12,n)-1)
  const stressTrag = eink > 0 ? ((sr + nk) / eink) * 100 : 0
  const stressOk = stressTrag <= 33

  return (
    <div className="bg-white border border-stone-100 shadow-sm">
      <div className="border-b border-stone-100 px-8 py-6 flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl font-light text-navy">Hypothekenrechner</h2>
          <p className="text-[12px] text-stone-400 mt-0.5">Nach Schweizer Tragbarkeitsregeln – inkl. SNB-Stresstest</p>
        </div>
        <div className="flex gap-2">
          {(["fix","saron"] as const).map(t => (
            <button key={t} onClick={() => setTyp(t)}
              className={`px-4 py-2 text-[12px] font-medium border transition-colors ${typ === t ? "bg-navy text-white border-navy" : "border-stone-200 text-stone-600 hover:border-navy"}`}>
              {t === "fix" ? "Festhypothek" : "SARON"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-10 p-8">
        <div className="space-y-7">
          <Slider label="Kaufpreis" value={kp} min={200000} max={5000000} step={10000} fmt={fCHF} onChange={setKp} />
          <Slider label="Eigenkapital (mind. 20 %)" value={ek} min={0} max={kp} step={5000} fmt={fCHF} onChange={setEk} warn={!ekOk ? "Mind. 20 % Eigenkapital erforderlich" : undefined} />
          {typ === "fix"
            ? <Slider label="Zinssatz p.a." value={zins} min={0.5} max={4.5} step={0.05} fmt={fPct} onChange={setZins} />
            : <div className="bg-green-50 border border-green-100 p-4 text-[12px]">
                <p className="font-medium text-navy">SARON aktuell: ~0.90 %</p>
                <p className="text-stone-500 mt-1">Variabel – quartalsmässige Anpassung gemäss SNB-Referenzzinssatz.</p>
              </div>
          }
          <Slider label="Laufzeit" value={lz} min={1} max={25} step={1} fmt={v => `${v} Jahre`} onChange={setLz} />
          <Slider label="Brutto-Monatseinkommen" value={eink} min={3000} max={30000} step={500} fmt={fCHF} onChange={setEink} />
        </div>

        <div className="space-y-5">
          <Result label="Hypothekarbetrag" value={fCHF(hyp)} note={`Eigenkapitalquote: ${ekPct.toFixed(1)} %`} ok={ekOk} />
          <Result label="Monatliche Rate" value={fCHF(rate)} note={`Effektivzins: ${fPct(effZ)}`} />
          <Result label="Tragbarkeit (aktuell)" value={fPct(trag)} note={tragOk ? "✓ Unter 33 % – tragbar" : "✗ Über 33 % – Einkommen erhöhen"} ok={tragOk} />
          <Result label="SNB-Stresstest @ 5 %" value={fPct(stressTrag)} note={stressOk ? "✓ Stresstest bestanden" : "✗ Stresstest nicht bestanden"} ok={stressOk} />
          <div className="bg-cream border border-stone-100 p-4 text-[11px] text-stone-500 leading-relaxed">
            <strong className="text-stone-700">Hinweis:</strong> Diese Berechnung dient zur ersten Orientierung und ersetzt keine individuelle Finanzierungsberatung.
          </div>
          <Link href="/kontakt" className="btn-primary w-full justify-center">Persönliche Finanzierungsberatung</Link>
        </div>
      </div>
    </div>
  )
}
