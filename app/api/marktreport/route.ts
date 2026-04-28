import { NextResponse } from "next/server"
import { Resend } from "resend"

const ADMIN = process.env.CONTACT_EMAIL || "info@skycrowd.ch"
const FROM = process.env.FROM_EMAIL || "onboarding@resend.dev"
const KEY = process.env.RESEND_API_KEY

interface Body { name: string; email: string; region: string; profil: string; consent: boolean }

export async function POST(req: Request) {
  try {
    const b: Body = await req.json()
    if (!b.name || !b.email || !b.consent) return NextResponse.json({ error: "Missing fields" }, { status: 400 })
    if (!KEY) { console.error("RESEND_API_KEY not configured"); return NextResponse.json({ ok: true, dev: true }) }

    const resend = new Resend(KEY)
    const profilLabel = { eigentuemer: "Eigentümer", kaeufer: "Käufer", investor: "Investor" }[b.profil] || b.profil

    await resend.emails.send({
      from: `Skycrowd Marktreport <${FROM}>`,
      to: ADMIN,
      replyTo: b.email,
      subject: `Marktreport-Abo: ${b.name} (${b.region})`,
      html: `<div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto">
<h2 style="font-family:Georgia,serif;font-weight:300;color:#0F4D3C;border-bottom:2px solid #0F4D3C;padding-bottom:12px">Neue Marktreport-Anmeldung</h2>
<p><strong>${b.name}</strong> · <a href="mailto:${b.email}">${b.email}</a></p>
<p>Region: <strong>${b.region}</strong> · Profil: <strong>${profilLabel}</strong></p>
</div>`,
    })

    await resend.emails.send({
      from: `Skycrowd <${FROM}>`,
      to: b.email,
      subject: "Marktreport-Anmeldung bestätigt — Skycrowd",
      html: `<div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;color:#0E1414">
<h2 style="font-family:Georgia,serif;font-weight:300;color:#0F4D3C">Vielen Dank, ${b.name.split(" ")[0]}.</h2>
<p>Ihre Anmeldung für den Skycrowd-Marktreport (Region: <strong>${b.region}</strong>) ist bestätigt.</p>
<p>Wir senden Ihnen den nächsten Marktreport quartalsweise per E-Mail. Eine Abmeldung ist jederzeit über den Abmeldelink im Mailing möglich.</p>
<p style="margin-top:32px">Mit besten Grüssen<br/><strong>Skycrowd AG</strong></p>
</div>`,
    })
    return NextResponse.json({ ok: true })
  } catch (e) { console.error(e); return NextResponse.json({ error: "Internal error" }, { status: 500 }) }
}
