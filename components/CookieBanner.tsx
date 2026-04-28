"use client"
import { useState, useEffect } from "react"
import Link from "next/link"

type Consent = { necessary: true; analytics: boolean; marketing: boolean }

export default function CookieBanner() {
  const [show, setShow] = useState(false)
  const [details, setDetails] = useState(false)
  const [consent, setConsent] = useState<Consent>({ necessary: true, analytics: false, marketing: false })

  useEffect(() => {
    const c = localStorage.getItem("sc-consent-v1")
    if (!c) setTimeout(() => setShow(true), 1200)
  }, [])

  const save = (c: Consent) => {
    localStorage.setItem("sc-consent-v1", JSON.stringify({ ...c, ts: new Date().toISOString() }))
    setShow(false)
  }

  if (!show) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md z-[100] animate-fade-up">
      <div className="bg-white border border-line shadow-2xl shadow-ink/15 p-6 lg:p-7">
        <div className="flex items-start gap-3 mb-3">
          <svg className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          <div>
            <p className="text-[14px] font-semibold text-ink">Ihre Privatsphäre</p>
            <p className="text-[11px] text-ink-muted mt-0.5">Wir respektieren Ihre Wahl gemäss Schweizer DSG.</p>
          </div>
        </div>

        {!details ? (
          <>
            <p className="text-[12px] text-ink-soft leading-relaxed mb-5">Wir nutzen Cookies, um die Website-Funktionen sicherzustellen und nach Ihrer Einwilligung statistische Daten auszuwerten. Details in unserer <Link href="/datenschutz" className="text-brand underline hover:no-underline">Datenschutzerklärung</Link>.</p>
            <div className="space-y-2">
              <button onClick={() => save({ necessary: true, analytics: true, marketing: true })} className="w-full bg-brand text-white text-[12px] font-medium py-2.5 hover:bg-brand-500 transition-colors">Alle akzeptieren</button>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => save({ necessary: true, analytics: false, marketing: false })} className="text-[12px] font-medium text-ink-soft border border-line py-2.5 hover:border-ink transition-colors">Nur nötige</button>
                <button onClick={() => setDetails(true)} className="text-[12px] font-medium text-ink-soft border border-line py-2.5 hover:border-ink transition-colors">Auswahl</button>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-3 mb-5 max-h-64 overflow-y-auto">
              {[
                { key: "necessary", label: "Notwendige Cookies", desc: "Erforderlich für die Website-Funktionalität (Sitzung, Sicherheit). Können nicht deaktiviert werden.", locked: true },
                { key: "analytics", label: "Analyse-Cookies", desc: "Anonyme Statistiken zur Website-Nutzung – helfen uns die Site zu verbessern." },
                { key: "marketing", label: "Marketing-Cookies", desc: "Tracking für Werbe- und Conversion-Zwecke. Aktuell nicht im Einsatz." },
              ].map(item => (
                <label key={item.key} className="flex items-start gap-3 p-3 bg-cream-warm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.locked || (consent[item.key as keyof Consent] as boolean)}
                    disabled={item.locked}
                    onChange={e => !item.locked && setConsent({ ...consent, [item.key]: e.target.checked })}
                    className="mt-1 accent-brand w-4 h-4 flex-shrink-0"
                  />
                  <div>
                    <p className="text-[12px] font-semibold text-ink">{item.label} {item.locked && <span className="text-ink-mute2 font-normal">(immer aktiv)</span>}</p>
                    <p className="text-[11px] text-ink-muted leading-snug mt-0.5">{item.desc}</p>
                  </div>
                </label>
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={() => setDetails(false)} className="flex-1 text-[12px] font-medium text-ink-muted border border-line py-2.5 hover:border-ink transition-colors">Zurück</button>
              <button onClick={() => save(consent)} className="flex-1 bg-brand text-white text-[12px] font-medium py-2.5 hover:bg-brand-500 transition-colors">Auswahl speichern</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
