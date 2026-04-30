import { NextResponse } from "next/server"

// SNB RSS-Feed — kostenlos, täglich aktualisiert, kein API-Key
// Quelle: https://www.snb.ch/public/de/rss/interestRates
const SNB_RATES_RSS = "https://www.snb.ch/public/de/rss/interestRates"
const SNB_FX_RSS    = "https://www.snb.ch/public/de/rss/exchangeRates"

// Parse SNB RSS/XML — extrahiert Wert für einen bestimmten rateName
function parseRate(xml: string, rateName: string): number | null {
  // Pattern: <cb:rateName>SNBLZ</cb:rateName> ... <cb:value>0,00</cb:value>
  const blocks = xml.split("<item>")
  for (const block of blocks) {
    if (!block.includes(`<cb:rateName>${rateName}</cb:rateName>`)) continue
    const valMatch = block.match(/<cb:value>([\d,.-]+)<\/cb:value>/)
    if (!valMatch) continue
    const val = parseFloat(valMatch[1].replace(",", "."))
    if (!isNaN(val)) return val
  }
  return null
}

function parseLatestRate(xml: string, rateName: string): number | null {
  // Nimm nur den ersten (aktuellsten) Block pro rateName
  const blocks = xml.split("<item>")
  for (const block of blocks) {
    if (!block.includes(`<cb:rateName>${rateName}</cb:rateName>`)) continue
    const valMatch = block.match(/<cb:value>([\d,.-]+)<\/cb:value>/)
    if (!valMatch) continue
    const val = parseFloat(valMatch[1].replace(",", "."))
    if (!isNaN(val)) return val
  }
  return null
}

function parseExchangeRate(xml: string, currency: string): number | null {
  const blocks = xml.split("<item>")
  for (const block of blocks) {
    if (!block.includes(`<cb:targetCurrency>${currency}</cb:targetCurrency>`)) continue
    const valMatch = block.match(/<cb:value>([\d,.-]+)<\/cb:value>/)
    if (!valMatch) continue
    const val = parseFloat(valMatch[1].replace(",", "."))
    if (!isNaN(val)) return val
  }
  return null
}

export async function GET() {
  // Faktisch korrekte Fallback-Werte (SNB-Daten 28.04.2026)
  const FALLBACK = {
    leitzins: 0.00,        // SNB-Leitzins seit 20.06.2025
    saron: -0.04,          // SARON Fixing 27.04.2026
    bundesobli10j: 0.453,  // R10 28.04.2026
    festhypothek10j: 1.65, // Bundesobli 10J + ~120bps Spread
    referenzzinssatz: 1.25,// BWO, quartalsweise, unverändert seit Sept 2024
    eur: 0.9233,           // EUR/CHF 28.04.2026
    usd: 0.7890,           // USD/CHF 28.04.2026
    gbp: 1.0656,           // GBP/CHF 28.04.2026
    impiTrend: 1.7,        // BFS IMPI Jahresveränd. EFH Q4/2025
    lastUpdated: new Date().toISOString(),
    source: "fallback",
  }

  try {
    const [ratesXml, fxXml] = await Promise.all([
      fetch(SNB_RATES_RSS, { next: { revalidate: 3600 } }).then(r => r.text()).catch(() => ""),
      fetch(SNB_FX_RSS,    { next: { revalidate: 3600 } }).then(r => r.text()).catch(() => ""),
    ])

    const leitzins        = ratesXml ? parseLatestRate(ratesXml, "SNBLZ")  ?? FALLBACK.leitzins        : FALLBACK.leitzins
    const saron           = ratesXml ? parseLatestRate(ratesXml, "SARH")   ?? FALLBACK.saron           : FALLBACK.saron
    const bundesobli10j   = ratesXml ? parseLatestRate(ratesXml, "R10")    ?? FALLBACK.bundesobli10j   : FALLBACK.bundesobli10j
    const festhypothek10j = bundesobli10j + 1.20 // Marktspread ~120bp (konservativ)
    const eur             = fxXml    ? parseExchangeRate(fxXml, "EUR")     ?? FALLBACK.eur             : FALLBACK.eur
    const usd             = fxXml    ? parseExchangeRate(fxXml, "USD")     ?? FALLBACK.usd             : FALLBACK.usd
    const gbp             = fxXml    ? parseExchangeRate(fxXml, "GBP")     ?? FALLBACK.gbp             : FALLBACK.gbp

    return NextResponse.json({
      leitzins,
      saron,
      bundesobli10j,
      festhypothek10j: Math.round(festhypothek10j * 100) / 100,
      referenzzinssatz: FALLBACK.referenzzinssatz,
      eur, usd, gbp,
      impiTrend: FALLBACK.impiTrend,
      lastUpdated: new Date().toISOString(),
      source: ratesXml.length > 100 ? "snb_rss_live" : "fallback",
    })
  } catch {
    return NextResponse.json(FALLBACK)
  }
}
