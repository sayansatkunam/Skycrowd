"use client"
import { useState } from "react"

export default function FAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className="space-y-0">
      {items.map((item, i) => (
        <div key={i} className="faq-item">
          <button className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
            <span className="pr-6 text-left">{item.q}</span>
            <svg className={`w-4 h-4 flex-shrink-0 text-green-DEFAULT transition-transform duration-300 ${open === i ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div className={`faq-a ${open === i ? "open" : ""}`}>{item.a}</div>
        </div>
      ))}
    </div>
  )
}
