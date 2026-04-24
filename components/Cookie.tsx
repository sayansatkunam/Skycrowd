"use client"
import { useState, useEffect } from "react"
import Link from "next/link"

export default function Cookie() {
  const [v, setV] = useState(false)
  useEffect(() => {
    const c = localStorage.getItem("sc-consent")
    if (!c) setTimeout(() => setV(true), 1200)
  }, [])
  const set = (val: string) => { localStorage.setItem("sc-consent", val); setV(false) }
  if (!v) return null
  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md z-[100]">
      <div className="bg-white border border-stone-200 shadow-2xl shadow-navy/10 p-6">
        <p className="text-[13px] font-medium text-navy mb-2">Datenschutzeinstellungen</p>
        <p className="text-[12px] text-stone-500 leading-relaxed mb-5">
          Wir nutzen Cookies für technische Funktionen und zur Verbesserung unserer Website. Mehr dazu in unserer{" "}
          <Link href="/datenschutz" className="text-green-DEFAULT underline">Datenschutzerklärung</Link>.
        </p>
        <div className="flex gap-3">
          <button onClick={() => set("declined")} className="flex-1 text-[12px] font-medium text-stone-600 border border-stone-200 py-2.5 hover:border-stone-400 transition-colors">Ablehnen</button>
          <button onClick={() => set("accepted")} className="flex-1 btn-primary text-[12px] py-2.5 justify-center">Akzeptieren</button>
        </div>
      </div>
    </div>
  )
}
