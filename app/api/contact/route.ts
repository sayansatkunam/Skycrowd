import { NextResponse } from "next/server"
import { Resend } from "resend"

const ADMIN = process.env.CONTACT_EMAIL || "info@skycrowd.ch"
const FROM = process.env.FROM_EMAIL || "onboarding@resend.dev"
const KEY = process.env.RESEND_API_KEY

interface Body { name: string; email: string; phone: string; subject: string; message: string; consent: boolean }

export async function POST(req: Request) {
  try {
    const b: Body = await req.json()
    if (!b.name || !b.email || !b.message || !b.consent) return NextResponse.json({ error: "Missing fields" }, { status: 400 })
    if (!KEY) { console.error("RESEND_API_KEY not configured"); return NextResponse.json({ ok: true, dev: true }) }

    const resend = new Resend(KEY)
    await resend.emails.send({
      from: `Skycrowd Kontakt <${FROM}>`,
      to: ADMIN,
      replyTo: b.email,
      subject: `Kontaktanfrage: ${b.subject || "(ohne Betreff)"}`,
      html: `<div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto">
<h2 style="font-family:Georgia,serif;font-weight:300;color:#0F4D3C;border-bottom:2px solid #0F4D3C;padding-bottom:12px">Neue Kontaktanfrage</h2>
<p><strong>${b.name}</strong> · <a href="mailto:${b.email}">${b.email}</a> ${b.phone ? "· " + b.phone : ""}</p>
<p style="background:#FAFAF7;padding:16px;border-left:3px solid #0F4D3C;font-size:14px;line-height:1.6;white-space:pre-line">${b.message}</p>
</div>`,
    })
    return NextResponse.json({ ok: true })
  } catch (e) { console.error(e); return NextResponse.json({ error: "Internal error" }, { status: 500 }) }
}
