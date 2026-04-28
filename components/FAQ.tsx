"use client"
import { useState } from "react"

export default function FAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={i} className="border-b border-line">
            <button className="faq-q" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
              <span className="pr-4">{item.q}</span>
              <svg className={`faq-icon ${isOpen ? "open" : ""} text-brand`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" /></svg>
            </button>
            <div className={`faq-a ${isOpen ? "open" : ""}`}>
              <div className="faq-a-inner">{item.a}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
