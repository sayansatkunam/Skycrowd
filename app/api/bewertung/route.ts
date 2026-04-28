import { NextResponse } from "next/server"
import { Resend } from "resend"

const ADMIN = process.env.CONTACT_EMAIL || "info@skycrowd.ch"
const FROM = process.env.FROM_EMAIL || "onboarding@resend.dev"
const KEY = process.env.RESEND_API_KEY

interface Body { type: string; ort: string; plz: string; flaeche: string; zimmer: string; baujahr: string; zustand: string; intent: string; name: string; email: string; phone: string; consent: boolean }

export async function POST(req: Request) {
  try {
    const b: Body = await req.json()
    if (!b.name || !b.email || !b.consent) return NextResponse.json({ error: "Missing fields" }, { status: 400 })
    if (!KEY) { console.error("RESEND_API_KEY not configured"); return NextResponse.json({ ok: true, dev: true }) }

    const resend = new Resend(KEY)
    const intentLabel = { verkauf: "Verkauf geplant", refi: "Hypothek / Refinanzierung", info: "Reine Wertinformation" }[b.intent] || b.intent

    await resend.emails.send({
      from: `Skycrowd Bewertung <${FROM}>`,
      to: ADMIN,
      replyTo: b.email,
      subject: `Neue Bewertungsanfrage — ${b.type} in ${b.ort}`,
      html: `<div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;color:#0E1414">
<h2 style="font-family:Georgia,serif;font-weight:300;color:#0F4D3C;border-bottom:2px solid #0F4D3C;padding-bottom:12px">Neue Bewertungsanfrage</h2>
<table style="width:100%;border-collapse:collapse;font-size:14px;margin-top:16px">
  <tr><td style="padding:8px 0;color:#666;width:140px">Anliegen</td><td><strong>${intentLabel}</strong></td></tr>
  <tr><td style="padding:8px 0;color:#666">Objekt</td><td>${b.type}</td></tr>
  <tr><td style="padding:8px 0;color:#666">Lage</td><td>${b.plz} ${b.ort}</td></tr>
  <tr><td style="padding:8px 0;color:#666">Fläche / Zimmer</td><td>${b.flaeche} m² · ${b.zimmer}</td></tr>
  <tr><td style="padding:8px 0;color:#666">Baujahr / Zustand</td><td>${b.baujahr} · ${b.zustand}</td></tr>
  <tr><td colspan="2" style="border-top:1px solid #eee;padding-top:16px">&nbsp;</td></tr>
  <tr><td style="padding:8px 0;color:#666">Name</td><td><strong>${b.name}</strong></td></tr>
  <tr><td style="padding:8px 0;color:#666">E-Mail</td><td><a href="mailto:${b.email}" style="color:#0F4D3C">${b.email}</a></td></tr>
  <tr><td style="padding:8px 0;color:#666">Telefon</td><td>${b.phone || "—"}</td></tr>
</table>
<p style="font-size:11px;color:#999;margin-top:24px">Eingabeprofil-Konsens (Art. 6 DSG): erteilt</p>
</div>`,
    })

    await resend.emails.send({
      from: `Skycrowd <${FROM}>`,
      to: b.email,
      subject: "Ihre Bewertungsanfrage bei Skycrowd — Eingangsbestätigung",
      html: `<div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;color:#0E1414">
<h2 style="font-family:Georgia,serif;font-weight:300;color:#0F4D3C">Vielen Dank, ${b.name.split(" ")[0]}.</h2>
<p>Wir haben Ihre Bewertungsanfrage für ${b.type} in ${b.ort} erhalten und prüfen Ihre Angaben sorgfältig.</p>
<p>Innerhalb von <strong>24 Stunden</strong> erhalten Sie eine fundierte Markteinschätzung von uns — vertraulich und unverbindlich.</p>
<p style="margin-top:32px">Mit besten Grüssen<br/><strong>Skycrowd AG</strong><br/>${ADMIN}<br/>+41 79 427 72 79</p>
<hr style="margin:32px 0;border:none;border-top:1px solid #eee"/>
<p style="font-size:11px;color:#999">Diese E-Mail wurde an ${b.email} gesendet, weil Sie eine Bewertungsanfrage über skycrowd.ch ausgelöst haben.</p>
</div>`,
    })
    return NextResponse.json({ ok: true })
  } catch (e) { console.error(e); return NextResponse.json({ error: "Internal error" }, { status: 500 }) }
}
