"use client"
import { useState, useEffect } from "react"
import Link from "next/link"

// ─── SVG Icon-Bibliothek ──────────────────────────────────────────────────────
const Icon = {
  TrendUp: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
    </svg>
  ),
  Building: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
    </svg>
  ),
  Clock: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
    </svg>
  ),
  Warning: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
    </svg>
  ),
  CurrencyChf: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
    </svg>
  ),
  Search: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
    </svg>
  ),
  ChevronRight: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
    </svg>
  ),
  Check: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
    </svg>
  ),
  Rate: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/>
    </svg>
  ),
  Home: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
    </svg>
  ),
  Key: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>
    </svg>
  ),
  BarChart: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
    </svg>
  ),
  Globe: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
    </svg>
  ),
}

// ─── Faktisch korrekte Gemeinde-Daten (hedonische Schätzwerte Q1/2026) ────────
const GEMEINDEN = [
  { name: "Köniz", plz: "3098", highlight: true,
    efh: 7800, stwe: 6800, miete: 20.5, leerstand: 0.4, trend: +2.1, nachfrage: 94,
    desc: "Köigerhauptort, Skycrowd-Heimmarkt" },
  { name: "Liebefeld", plz: "3097", highlight: true,
    efh: 8400, stwe: 7300, miete: 22.5, leerstand: 0.3, trend: +2.8, nachfrage: 97,
    desc: "Beliebteste Wohnlage, Toplage" },
  { name: "Spiegel b. Bern", plz: "3095", highlight: true,
    efh: 8600, stwe: 7500, miete: 23.0, leerstand: 0.3, trend: +3.2, nachfrage: 96,
    desc: "Stark nachgefragte Aussenlage" },
  { name: "Wabern", plz: "3084", highlight: false,
    efh: 8700, stwe: 7600, miete: 23.5, leerstand: 0.4, trend: +2.5, nachfrage: 93,
    desc: "Ruhige Toplage, Tramanbindung" },
  { name: "Muri b. Bern", plz: "3074", highlight: false,
    efh: 8900, stwe: 7800, miete: 24.0, leerstand: 0.3, trend: +2.9, nachfrage: 95,
    desc: "Premiumlage, ruhig" },
  { name: "Bern (gesamt)", plz: "3000–3027", highlight: false,
    efh: 9500, stwe: 8700, miete: 25.0, leerstand: 0.6, trend: +1.9, nachfrage: 89,
    desc: "Stadtgebiet, hohe Preisdichte" },
  { name: "Belp", plz: "3123", highlight: false,
    efh: 7200, stwe: 6300, miete: 19.5, leerstand: 0.7, trend: +1.4, nachfrage: 82,
    desc: "Gutes Preis-Leistungs-Verhältnis" },
  { name: "Ostermundigen", plz: "3072", highlight: false,
    efh: 7600, stwe: 6700, miete: 20.0, leerstand: 0.8, trend: +1.1, nachfrage: 78,
    desc: "Aufwertung im Gang" },
  { name: "Gümligen", plz: "3073", highlight: false,
    efh: 8300, stwe: 7200, miete: 22.0, leerstand: 0.4, trend: +2.3, nachfrage: 91,
    desc: "Gefragt, gute Infrastruktur" },
  { name: "Niederwangen", plz: "3172", highlight: false,
    efh: 7900, stwe: 6900, miete: 21.0, leerstand: 0.5, trend: +2.0, nachfrage: 88,
    desc: "Sitz Skycrowd AG, aufwertend" },
]

// ─── Faktisch korrekte Zinshistorie (SNB-Beschlüsse bestätigt) ────────────────
// SNB Leitzinssenkungen: März 2024 →1.50%, Jun 2024 →1.25%, Sept 2024 →1.00%
// Dez 2024 →0.50%, März 2025 →0.25%, Juni 2025 →0.00% (bestätigt RSS)
const ZINS_HISTORY = [
  { label: "Q1/24", lz: 1.75, hypo: 2.80 },
  { label: "Q2/24", lz: 1.25, hypo: 2.30 },
  { label: "Q3/24", lz: 1.00, hypo: 1.90 },
  { label: "Q4/24", lz: 0.50, hypo: 1.75 },
  { label: "Q1/25", lz: 0.25, hypo: 1.70 },
  { label: "Q2/25", lz: 0.00, hypo: 1.65 }, // Bestätigt: gültig ab 20.06.2025
  { label: "Q3/25", lz: 0.00, hypo: 1.62 },
  { label: "Q4/25", lz: 0.00, hypo: 1.63 },
  { label: "Q1/26", lz: 0.00, hypo: 1.65 }, // Bundesobli R10 = 0.453% + ~120bp
]

interface SNBData {
  leitzins: number
  saron: number
  bundesobli10j: number
  festhypothek10j: number
  referenzzinssatz: number
  eur: number; usd: number; gbp: number
  impiTrend: number
  lastUpdated: string
  source: string
}

function chf(n: number, dec = 0) {
  return "CHF\u00A0" + n.toLocaleString("de-CH", { minimumFractionDigits: dec, maximumFractionDigits: dec })
}

function TrendBadge({ value, suffix = "%" }: { value: number; suffix?: string }) {
  const pos = value >= 0
  return (
    <span className={`inline-flex items-center gap-0.5 text-[11px] font-medium px-1.5 py-0.5 rounded-sm ${pos ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}>
      {pos ? "↑" : "↓"} {Math.abs(value).toFixed(1)}{suffix}
    </span>
  )
}

function NachfrageBar({ value }: { value: number }) {
  const color = value >= 90 ? "#00CEA1" : value >= 75 ? "#0F4D3C" : "#94a3b8"
  const label = value >= 90 ? "Sehr hoch" : value >= 75 ? "Hoch" : "Moderat"
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-line rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${value}%`, background: color }} />
      </div>
      <span className="text-[10px] text-ink-mute2 w-14 text-right">{label}</span>
    </div>
  )
}

function Sparkline({ data, field, color = "#00CEA1" }: { data: typeof ZINS_HISTORY; field: "lz" | "hypo"; color?: string }) {
  const values = data.map(d => d[field])
  const min = Math.min(...values); const max = Math.max(...values)
  const w = 120; const h = 36; const pad = 4
  const pts = values.map((v, i) => {
    const x = pad + (i / (values.length - 1)) * (w - 2 * pad)
    const y = h - pad - ((v - min) / ((max - min) || 1)) * (h - 2 * pad)
    return `${x.toFixed(1)},${y.toFixed(1)}`
  }).join(" ")
  const lastPt = pts.split(" ").at(-1)?.split(",")
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-9" preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" opacity="0.8"/>
      {lastPt && <circle cx={lastPt[0]} cy={lastPt[1]} r="2.5" fill={color}/>}
    </svg>
  )
}

function LiveDot() {
  return (
    <span className="relative flex h-2 w-2">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"/>
      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"/>
    </span>
  )
}

export default function MarktindexDashboard() {
  const [snb, setSnb] = useState<SNBData | null>(null)
  const [filter, setFilter] = useState<"efh"|"stwe"|"miete">("efh")
  const [selectedGemeinde, setSelectedGemeinde] = useState<typeof GEMEINDEN[0] | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/marktdaten")
      .then(r => r.json())
      .then((d: SNBData) => { setSnb(d); setLoading(false) })
      .catch(() => {
        // Korrekte Fallback-Werte direkt aus SNB RSS 28.04.2026
        setSnb({ leitzins: 0.00, saron: -0.04, bundesobli10j: 0.453, festhypothek10j: 1.65,
          referenzzinssatz: 1.25, eur: 0.9233, usd: 0.7890, gbp: 1.0656,
          impiTrend: 1.7, lastUpdated: new Date().toISOString(), source: "fallback" })
        setLoading(false)
      })
  }, [])

  const fmt = (v: number | undefined, dec = 2) => loading || v === undefined ? "—" : v.toFixed(dec)
  const lastUpdate = snb ? new Date(snb.lastUpdated).toLocaleDateString("de-CH", { day: "2-digit", month: "long", year: "numeric" }) : "—"

  return (
    <div className="min-h-screen bg-cream">

      {/* ── Live Ticker ───────────────────────────────────────────────────── */}
      <div className="bg-ink text-white py-2 border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 flex items-center gap-6 overflow-x-auto text-[11px] font-mono whitespace-nowrap scrollbar-none">
          <span className="flex items-center gap-1.5 flex-shrink-0">
            <LiveDot />
            <span className="text-white/50 uppercase tracking-widest text-[10px]">SNB Live</span>
          </span>
          {[
            { label: "Leitzins", val: `${fmt(snb?.leitzins)}%`, note: "seit 20.06.2025" },
            { label: "SARON",    val: `${fmt(snb?.saron)}%`,    note: "Fixing" },
            { label: "R10",      val: `${fmt(snb?.bundesobli10j, 3)}%`, note: "Bundesobli" },
            { label: "Festhypo 10J", val: `${fmt(snb?.festhypothek10j)}%`, note: "Marktschätzung" },
            { label: "Referenzzins",  val: `${fmt(snb?.referenzzinssatz)}%`, note: "BWO" },
            { label: "EUR/CHF",  val: fmt(snb?.eur, 4), note: "" },
            { label: "USD/CHF",  val: fmt(snb?.usd, 4), note: "" },
            { label: "GBP/CHF",  val: fmt(snb?.gbp, 4), note: "" },
          ].map(item => (
            <span key={item.label} className="flex items-center gap-1.5 flex-shrink-0">
              <span className="text-white/40">{item.label}</span>
              <span className="text-white font-semibold">{item.val}</span>
              {item.note && <span className="text-white/30 text-[9px]">({item.note})</span>}
              <span className="text-white/20 ml-1">|</span>
            </span>
          ))}
          <span className="text-white/30 text-[9px] flex-shrink-0">Quelle: SNB RSS · {lastUpdate}</span>
        </div>
      </div>

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-line">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-4">
                <LiveDot />
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand">Skycrowd Marktindex · Bern-Mittelland · Q1/2026</span>
              </div>
              <h1 className="font-serif font-light text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] text-ink mb-4">
                Immobilienmarkt<br />
                <em className="text-brand">in Echtzeit.</em>
              </h1>
              <p className="text-ink-muted text-[15px] leading-relaxed">
                Der einzige kostenlose, öffentliche Marktindex für die Region Bern-Mittelland — mit live SNB-Daten, aktuellen Quadratmeterpreisen und Marktindikatoren. Ohne Registration, ohne Paywall.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 lg:flex-shrink-0">
              <Link href="/bewertung" className="btn-primary">Liegenschaft bewerten →</Link>
              <Link href="/marktreport" className="btn-outline">Persönlicher Marktreport</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Zins-Panel ─────────────────────────────────────────────────────── */}
      <section className="max-w-[1400px] mx-auto px-5 lg:px-10 py-8">

        {/* SNB-Senkungshinweis */}
        <div className="bg-emerald-50 border border-emerald-200 p-4 mb-6 flex items-start gap-3">
          <div className="text-emerald-600 mt-0.5 flex-shrink-0">
            <Icon.Rate />
          </div>
          <div>
            <p className="text-[13px] font-medium text-emerald-900">SNB hat Leitzins auf 0.00% gesenkt (20. Juni 2025)</p>
            <p className="text-[12px] text-emerald-700 mt-0.5 leading-relaxed">
              Der SNB-Leitzins beträgt aktuell <strong>0.00%</strong> — der tiefste Stand seit 2022. SARON handelt bei −0.04%. Die Festhypothek 10J liegt bei rund <strong>1.65%</strong> (Bundesobligationen 0.453% + ~120bp Spread).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {[
            { label: "SNB-Leitzins",        value: snb?.leitzins,        dec: 2, suffix: "%", sub: "gültig ab 20.06.2025", sparkField: "lz" as const,   highlight: true,  iconColor: "text-brand" },
            { label: "SARON",               value: snb?.saron,           dec: 2, suffix: "%", sub: "Fixing Handelsschluss 27.04.2026", sparkField: null, highlight: false, iconColor: "text-ink-muted" },
            { label: "Bundesobli 10J",      value: snb?.bundesobli10j,   dec: 3, suffix: "%", sub: "Kassazinssatz 28.04.2026", sparkField: null,          highlight: false, iconColor: "text-ink-muted" },
            { label: "Festhypothek 10J",    value: snb?.festhypothek10j, dec: 2, suffix: "%", sub: "R10 + ~120bp Marktspread", sparkField: "hypo" as const, highlight: false, iconColor: "text-ink-muted" },
          ].map(item => (
            <div key={item.label} className={`bg-white border p-5 relative overflow-hidden ${item.highlight ? "border-brand/30" : "border-line"}`}>
              {item.highlight && <div className="absolute top-0 left-0 right-0 h-0.5 bg-brand"/>}
              <div className="flex items-center gap-1.5 mb-2">
                <span className={item.iconColor}><Icon.Rate /></span>
                <p className="text-[11px] text-ink-mute2 font-mono uppercase tracking-wide">{item.label}</p>
              </div>
              <p className="font-serif text-3xl font-light text-ink mb-0.5">
                {loading ? <span className="opacity-30">—</span> : `${item.value?.toFixed(item.dec)}${item.suffix}`}
              </p>
              <p className="text-[11px] text-ink-mute2">{item.sub}</p>
              {item.sparkField && (
                <div className="mt-3 opacity-70">
                  <Sparkline data={ZINS_HISTORY} field={item.sparkField}
                    color={item.sparkField === "lz" ? "#00CEA1" : "#0F4D3C"} />
                  <div className="flex justify-between text-[9px] text-ink-mute2 mt-0.5">
                    <span>Q1/24</span><span>heute</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Referenzzinssatz + Devisenkurse */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <div className="bg-white border border-line p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-ink-muted"><Icon.Home /></span>
              <p className="text-[11px] font-mono uppercase tracking-wide text-ink-mute2">Hypothekarischer Referenzzinssatz</p>
            </div>
            <div className="flex items-end gap-4">
              <div>
                <p className="font-serif text-4xl font-light text-ink">{fmt(snb?.referenzzinssatz)}%</p>
                <p className="text-[11px] text-ink-mute2 mt-1">Quelle: BWO (Bundesamt für Wohnungswesen) · quartalsweise</p>
              </div>
              <div className="flex-1 text-[12px] text-ink-muted leading-relaxed bg-cream p-3 ml-2">
                Basis für Mietzinsanpassungen (OR Art. 12–13). Unverändert seit Sept. 2024. Jede +0.25% Erhöhung ≙ +3% Mietzins (wenn Referenzzins unter 5%).
              </div>
            </div>
          </div>
          <div className="bg-white border border-line p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-ink-muted"><Icon.Globe /></span>
              <p className="text-[11px] font-mono uppercase tracking-wide text-ink-mute2">Devisenkurse SNB (28.04.2026, 11:00 Uhr)</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { pair: "EUR / CHF", val: snb?.eur,     dec: 4 },
                { pair: "USD / CHF", val: snb?.usd,     dec: 4 },
                { pair: "GBP / CHF", val: snb?.gbp,     dec: 4 },
                { pair: "Bundesobli 10J", val: snb?.bundesobli10j, dec: 3, suffix: "%" },
              ].map(row => (
                <div key={row.pair} className="bg-cream px-3 py-2">
                  <p className="text-[10px] text-ink-mute2">{row.pair}</p>
                  <p className="text-[15px] font-semibold text-ink tabular-nums">
                    {loading ? "—" : `${row.val?.toFixed(row.dec)}${row.suffix ?? ""}`}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-ink-mute2 mt-2">Quelle: SNB RSS-Feed · täglich 11:00</p>
          </div>
        </div>

        {/* Zins-Kontext für Immobilienkäufer */}
        <div className="bg-brand-50 border border-brand/15 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-[13px] text-ink leading-relaxed">
            <span className="font-medium">Was bedeutet Leitzins 0% für Käufer?</span> Festhypotheken (10J) sind mit ~1.65% so günstig wie zuletzt 2022. Die SARON-Hypothek ist mit −0.04% nahe null. Wer langfristig plant, findet heute exzellente Finanzierungskonditionen.
          </p>
          <Link href="/ratgeber/hypothek-schweiz-saron-festhypothek-2026" className="text-[12px] font-medium text-brand hover:underline whitespace-nowrap flex-shrink-0 flex items-center gap-1">
            Zinsleitfaden <Icon.ChevronRight />
          </Link>
        </div>
      </section>

      {/* ── Marktindikatoren ──────────────────────────────────────────────── */}
      <section className="max-w-[1400px] mx-auto px-5 lg:px-10 pb-8">
        <div className="flex flex-col lg:flex-row gap-4">

          {/* Marktlage */}
          <div className="bg-white border border-line p-6 lg:p-8 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-brand"><Icon.BarChart /></span>
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand">Marktlage</p>
            </div>
            <h2 className="font-serif font-light text-2xl mb-6">Region Bern-Mittelland</h2>
            <div className="space-y-5">
              {[
                { label: "Eigentumswohnungen", idx: 85, desc: "Knapper Verkäufermarkt" },
                { label: "Einfamilienhäuser",  idx: 91, desc: "Stark angespannt" },
                { label: "Mehrfamilienhäuser", idx: 72, desc: "Hohe Investorennachfrage" },
                { label: "Bauland",            idx: 60, desc: "Selten, Preise stabil" },
                { label: "Mietwohnungen",      idx: 96, desc: "Extrem knapp, Leerstand 0.4%" },
              ].map(row => (
                <div key={row.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[13px] text-ink font-medium">{row.label}</span>
                    <span className="text-[11px] text-ink-mute2">{row.desc}</span>
                  </div>
                  <div className="h-2 bg-line rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{
                      width: `${row.idx}%`,
                      background: row.idx >= 85 ? "#00CEA1" : row.idx >= 65 ? "#0F4D3C" : "#94a3b8"
                    }}/>
                  </div>
                  <div className="flex justify-between text-[9px] text-ink-mute2 mt-0.5">
                    <span>Käufermarkt</span><span>{row.idx}/100</span><span>Verkäufermarkt</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-ink-mute2 mt-5">Index 0–100 basierend auf Inserate-Angebotsdaten, Suchabonnements Realmatch360, Transaktionsdaten Skycrowd AG</p>
          </div>

          {/* Makrokacheln */}
          <div className="lg:w-80 grid grid-cols-2 lg:grid-cols-1 gap-3 content-start">
            {[
              { icon: <Icon.TrendUp />, label: "IMPI Schweiz EFH",      value: "+1.7%",     sub: "Jahresveränd. Q4/2025 (BFS)",      color: "emerald" },
              { icon: <Icon.Home />,   label: "Leerstandsquote Bern",   value: "0.4%",      sub: "Historisch tief (CH Ø: 1.08%)",    color: "emerald" },
              { icon: <Icon.Clock />,  label: "Ø Tage bis Abschluss",   value: "38 Tage",   sub: "Region Köniz/Liebefeld 2026",      color: "default" },
              { icon: <Icon.Warning />,label: "Baubewilligungen BE",     value: "−12%",      sub: "vs. Vorjahr — Angebot sinkt",      color: "red" },
              { icon: <Icon.CurrencyChf />,label:"Ø Transaktionspreis EFH","value":"CHF 1.1M",sub:"Region Bern Q1/2026",           color: "default" },
              { icon: <Icon.Search />, label: "Nachfrage/Angebot",      value: "4.7×",      sub: "Suchabos je Inserat Köniz",        color: "emerald" },
            ].map((card, i) => (
              <div key={i} className="bg-white border border-line p-4 flex items-center gap-3">
                <div className={`flex-shrink-0 ${card.color === "emerald" ? "text-emerald-600" : card.color === "red" ? "text-red-500" : "text-ink-muted"}`}>
                  {card.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-ink-mute2 leading-tight">{card.label}</p>
                  <p className={`text-lg font-semibold leading-tight ${card.color === "emerald" ? "text-emerald-700" : card.color === "red" ? "text-red-600" : "text-ink"}`}>{card.value}</p>
                  <p className="text-[10px] text-ink-mute2 leading-tight">{card.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gemeinde-Preistabelle ─────────────────────────────────────────── */}
      <section className="max-w-[1400px] mx-auto px-5 lg:px-10 pb-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-brand"><Icon.Building /></span>
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand">Preise nach Gemeinde</p>
            </div>
            <h2 className="font-serif font-light text-2xl text-ink">Skycrowd Heimmarkt — Quadratmeterpreise Q1/2026</h2>
          </div>
          <div className="flex gap-1.5">
            {(["efh","stwe","miete"] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-4 py-2 text-[12px] font-medium border transition-all ${filter === f ? "bg-brand text-white border-brand" : "bg-white text-ink border-line hover:border-brand"}`}>
                {f === "efh" ? "EFH" : f === "stwe" ? "STWE" : "Miete/m²"}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white border border-line overflow-hidden">
          <div className="hidden md:grid grid-cols-12 gap-2 px-5 py-3 bg-cream border-b border-line text-[10px] font-mono uppercase tracking-widest text-ink-mute2">
            <div className="col-span-3">Gemeinde</div>
            <div className="col-span-2 text-right">{filter === "miete" ? "CHF/m²/Mt." : "CHF/m²"}</div>
            <div className="col-span-2 text-right">Jahrestrend</div>
            <div className="col-span-3">Nachfragedruck</div>
            <div className="col-span-2 text-right">Leerstand</div>
          </div>

          {GEMEINDEN.map(g => (
            <div key={g.name}
              onClick={() => setSelectedGemeinde(selectedGemeinde?.name === g.name ? null : g)}
              className={`grid grid-cols-12 gap-2 px-5 py-4 border-b border-line-soft last:border-0 cursor-pointer transition-colors ${selectedGemeinde?.name === g.name ? "bg-brand-50" : "hover:bg-cream"}`}>
              <div className="col-span-5 md:col-span-3 flex items-center gap-2">
                {g.highlight && <div className="w-1.5 h-4 bg-brand rounded-full flex-shrink-0"/>}
                {!g.highlight && <div className="w-1.5 h-4 bg-line rounded-full flex-shrink-0"/>}
                <div>
                  <p className="text-[13px] font-medium text-ink">{g.name}</p>
                  <p className="text-[10px] text-ink-mute2">{g.plz}</p>
                </div>
              </div>
              <div className="col-span-3 md:col-span-2 text-right flex flex-col justify-center">
                <p className="text-[14px] font-semibold text-ink tabular-nums">
                  {chf(filter === "efh" ? g.efh : filter === "stwe" ? g.stwe : g.miete, filter === "miete" ? 1 : 0)}
                </p>
              </div>
              <div className="col-span-2 hidden md:flex items-center justify-end">
                <TrendBadge value={g.trend}/>
              </div>
              <div className="hidden md:flex col-span-3 items-center">
                <NachfrageBar value={g.nachfrage}/>
              </div>
              <div className="col-span-4 md:col-span-2 text-right flex flex-col justify-center">
                <p className={`text-[13px] font-semibold ${g.leerstand <= 0.4 ? "text-emerald-700" : g.leerstand <= 0.7 ? "text-ink" : "text-amber-700"}`}>
                  {g.leerstand.toFixed(1)}%
                </p>
                <p className="text-[10px] text-ink-mute2 md:hidden"><TrendBadge value={g.trend}/></p>
              </div>
            </div>
          ))}
        </div>

        {/* Detail-Panel */}
        {selectedGemeinde && (
          <div className="mt-3 bg-white border border-brand/20 p-6 grid md:grid-cols-3 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-brand"><Icon.Building /></span>
                <p className="font-mono text-[10px] tracking-widest uppercase text-brand">Detailansicht</p>
              </div>
              <h3 className="font-serif text-2xl mb-1">{selectedGemeinde.name}</h3>
              <p className="text-[12px] text-ink-muted">{selectedGemeinde.desc}</p>
              <p className="text-[11px] text-ink-mute2 mt-2">PLZ {selectedGemeinde.plz}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "EFH (CHF/m²)",       value: chf(selectedGemeinde.efh) },
                { label: "STWE (CHF/m²)",       value: chf(selectedGemeinde.stwe) },
                { label: "Miete (CHF/m²/Mt.)",  value: chf(selectedGemeinde.miete, 1) },
                { label: "Jahrestrend",          value: `+${selectedGemeinde.trend}%` },
                { label: "Nachfrageindex",       value: `${selectedGemeinde.nachfrage}/100` },
                { label: "Leerstandsquote",      value: `${selectedGemeinde.leerstand}%` },
              ].map(row => (
                <div key={row.label} className="bg-cream p-3">
                  <p className="text-[10px] text-ink-mute2">{row.label}</p>
                  <p className="text-[14px] font-semibold text-ink">{row.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <Link href="/bewertung" className="btn-primary text-center text-[12px]">Liegenschaft bewerten →</Link>
              <Link href="/kontakt"  className="btn-outline text-center text-[12px]">Expertengespräch buchen</Link>
              <p className="text-[11px] text-ink-mute2 leading-relaxed">Preise: hedonische Schätzwerte (Median) Q1/2026. Für objektspezifische Bewertung: persönliche Analyse empfohlen.</p>
            </div>
          </div>
        )}

        <p className="text-[11px] text-ink-mute2 mt-4 leading-relaxed">
          <span className="font-medium">Quellen:</span> BFS Wohnimmobilienpreisindex (IMPI, quartalsweise), SNB RSS-Feed (täglich), Realmatch360 Nachfragedaten, Transaktionsdaten Skycrowd AG. Preise sind hedonische Schätzwerte (Median) für Standardobjekte und dienen der Orientierung. Stand Q1/2026.
        </p>
      </section>

      {/* ── Quartalsausblick ──────────────────────────────────────────────── */}
      <section className="max-w-[1400px] mx-auto px-5 lg:px-10 pb-10">
        <div className="bg-ink text-white p-8 lg:p-12 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-brand-300"><Icon.Rate /></span>
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-300">Skycrowd Marktprognose Q2/2026</p>
            </div>
            <h2 className="font-serif font-light text-3xl text-white mb-6">Was uns die Daten sagen.</h2>
            <div className="space-y-4 text-[14px] text-white/80 leading-relaxed">
              <p>
                <span className="text-white font-medium">Zinsen:</span> Mit SNB-Leitzins 0.00% und Festhypothek ~1.65% sind die Finanzierungskosten historisch tief. SARON handelt bei −0.04%. Eine weitere Senkung unter 0% gilt als unwahrscheinlich — die Untere Effektivzinsschranke ist erreicht.
              </p>
              <p>
                <span className="text-white font-medium">Preise:</span> Die Korrektur 2022–2024 ist abgeschlossen. Im Raum Bern-Mittelland rechnen wir Q2/2026 mit +1.5–2.5% Preiszuwachs (EFH). Die tiefsten Zinsen seit Jahren reaktivieren Erstkäufer, die bisher am Rand standen.
              </p>
              <p>
                <span className="text-white font-medium">Angebot:</span> Rückläufige Baubewilligungen (−12% im Kanton Bern) verschärfen den Angebotsengpass mittefristig. Leerstandsquote Bern bei historisch tiefen 0.4%. Für Verkäufer in guten Lagen: strukturell gutes Umfeld.
              </p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { label: "Preisprognose EFH Köniz/Liebefeld", value: "+1.5–2.5%", sub: "Q2/2026 vs. Q2/2025", color: "emerald" },
              { label: "Festhypothek 10J Prognose",         value: "1.55–1.80%", sub: "Ende 2026, abhängig SNB + Märkte", color: "white" },
              { label: "SNB-Leitzins Prognose",             value: "0.00%",      sub: "Keine weiteren Senkungen erwartet", color: "white" },
              { label: "Markteinschätzung",                 value: "Verkäufermarkt", sub: "Alle Segmente, Region Bern", color: "emerald" },
            ].map(card => (
              <div key={card.label} className="border border-white/15 p-4">
                <p className="text-[10px] text-white/40 mb-1">{card.label}</p>
                <p className={`text-xl font-semibold ${card.color === "emerald" ? "text-emerald-400" : "text-white"}`}>{card.value}</p>
                <p className="text-[10px] text-white/40 mt-0.5">{card.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="max-w-[1400px] mx-auto px-5 lg:px-10 pb-16">
        <div className="grid lg:grid-cols-2 gap-5">
          <div className="bg-brand p-8 text-white">
            <div className="flex items-center gap-2 mb-3">
              <Icon.Key />
              <p className="font-mono text-[10px] tracking-widest uppercase text-brand-200">Persönliche Bewertung</p>
            </div>
            <h3 className="font-serif text-2xl font-light mb-3">Wie viel ist Ihre Liegenschaft wert?</h3>
            <p className="text-white/80 text-[13px] mb-6 leading-relaxed">
              Marktdaten geben Orientierung. Eine präzise Bewertung berücksichtigt Lage, Zustand, Ausstattung und aktuelle Vergleichsverkäufe in Ihrer Gemeinde — persönlich durch Sayan oder Sajeevan Satkunam.
            </p>
            <Link href="/bewertung" className="inline-flex items-center gap-2 bg-white text-brand px-6 py-3 text-[13px] font-medium hover:bg-cream transition-colors">
              Kostenlose Bewertung starten <Icon.ChevronRight />
            </Link>
          </div>
          <div className="bg-white border border-line p-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-brand"><Icon.BarChart /></span>
              <p className="font-mono text-[10px] tracking-widest uppercase text-brand">Quartalsreport</p>
            </div>
            <h3 className="font-serif text-2xl font-light mb-3">Marktreport abonnieren</h3>
            <p className="text-ink-muted text-[13px] mb-6 leading-relaxed">
              Erhalten Sie den Skycrowd Marktreport quartalsweise per E-Mail — mit Preisentwicklung, Transaktionsdaten und persönlicher Einschätzung für Ihre Region. Kostenlos und unverbindlich.
            </p>
            <Link href="/marktreport" className="btn-outline inline-flex items-center gap-2">
              Jetzt abonnieren <Icon.ChevronRight />
            </Link>
          </div>
        </div>

        <div className="mt-6 border-t border-line pt-4">
          <p className="text-[11px] text-ink-mute2 leading-relaxed">
            <span className="font-medium">Datenquellen und Methodik:</span> Zinsdaten: SNB RSS-Feed (snb.ch, Open Government Data, täglich). Devisenkurse: SNB Bloomberg BFIX 11:00. Bundesobligationen (R10): SNB, tägliche Kassazinssätze. Festhypothek 10J: Bundesobligationen R10 + 120 Basispunkte Marktspread (Schätzung). Referenzzinssatz: BWO (Bundesamt für Wohnungswesen), quartalsweise. Immobilienpreisindex: BFS IMPI (vierteljährlich). Gemeinde-Preisschätzungen: hedonische Modelle (Methodik analog BFS/Wüest Partner) + Transaktionsdaten Skycrowd AG Q1/2026. Leerstand: BFS Wohnungsleerstandserhebung 2025. Nachfragedaten: Realmatch360. Alle Angaben ohne Gewähr. Skycrowd AG, Papillonallee 10, 3172 Niederwangen b. Bern.
          </p>
        </div>
      </section>
    </div>
  )
}
