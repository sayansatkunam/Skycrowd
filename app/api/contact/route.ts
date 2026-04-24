import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"
const resend = new Resend(process.env.RESEND_API_KEY)
export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, anliegen, message } = await req.json()
    if (!name || !email || !message) return NextResponse.json({ error: "Pflichtfelder fehlen" }, { status: 400 })
    await resend.emails.send({
      from: process.env.FROM_EMAIL || "noreply@skycrowd.ch",
      to: process.env.CONTACT_EMAIL || "info@skycrowd.ch",
      replyTo: email,
      subject: `Anfrage von ${name}${anliegen ? " – " + anliegen : ""}`,
      html: `<div style="font-family:Arial,sans-serif;max-width:600px">
        <div style="background:#0C1B2E;padding:24px"><h2 style="color:#00C97A;margin:0;font-weight:400">Neue Kontaktanfrage · Skycrowd</h2></div>
        <div style="padding:28px;background:#f9f8f5;border:1px solid #eee">
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:8px 0;font-size:12px;color:#888;width:110px">Name</td><td style="font-size:14px;color:#0C1B2E;font-weight:500">${name}</td></tr>
            <tr><td style="padding:8px 0;font-size:12px;color:#888">E-Mail</td><td style="font-size:14px"><a href="mailto:${email}" style="color:#00C97A">${email}</a></td></tr>
            ${phone ? `<tr><td style="padding:8px 0;font-size:12px;color:#888">Telefon</td><td style="font-size:14px"><a href="tel:${phone}" style="color:#00C97A">${phone}</a></td></tr>` : ""}
            ${anliegen ? `<tr><td style="padding:8px 0;font-size:12px;color:#888">Anliegen</td><td style="font-size:14px">${anliegen}</td></tr>` : ""}
          </table>
          <div style="margin-top:20px;padding:16px;background:white;border-left:3px solid #00C97A">
            <p style="margin:0;font-size:13px;color:#555;line-height:1.7">${message.replace(/
/g, "<br>")}</p>
          </div>
        </div>
        <p style="font-size:11px;color:#aaa;padding:12px 0">Skycrowd Immobilien · Schwarzenburgstrasse 127 · 3097 Liebefeld</p>
      </div>`,
    })
    await resend.emails.send({
      from: process.env.FROM_EMAIL || "noreply@skycrowd.ch",
      to: email,
      subject: "Wir haben Ihre Anfrage erhalten – Skycrowd Immobilien",
      html: `<div style="font-family:Arial,sans-serif;max-width:600px">
        <div style="background:#0C1B2E;padding:24px"><h2 style="color:#00C97A;margin:0;font-weight:400">Skycrowd Immobilien</h2></div>
        <div style="padding:32px;background:#fff;border:1px solid #eee;border-top:none">
          <h3 style="color:#0C1B2E;font-weight:400;font-size:22px">Vielen Dank, ${name}!</h3>
          <p style="color:#666;line-height:1.7">Wir haben Ihre Anfrage erhalten und melden uns innerhalb von <strong>24 Stunden</strong> bei Ihnen.</p>
          <p style="color:#666;line-height:1.7">Bei dringenden Anliegen erreichen Sie uns direkt:</p>
          <p style="margin:20px 0"><a href="tel:+41794277279" style="background:#00C97A;color:white;padding:12px 24px;text-decoration:none;display:inline-block;font-size:13px">+41 79 427 72 79</a></p>
          <p style="color:#aaa;font-size:11px;margin-top:28px">Skycrowd Immobilien · Schwarzenburgstrasse 127 · 3097 Liebefeld · <a href="https://skycrowd.ch" style="color:#00C97A">skycrowd.ch</a></p>
        </div>
      </div>`,
    })
    return NextResponse.json({ ok: true })
  } catch (e) { console.error(e); return NextResponse.json({ error: "Fehler" }, { status: 500 }) }
}
