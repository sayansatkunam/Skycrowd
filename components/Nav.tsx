"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import Logo from "./Logo"
import { usePathname } from "next/navigation"

const NAV: { href?: string; label: string; sub?: { href: string; label: string; desc?: string }[] }[] = [
  { href: "/", label: "Home" },
  {
    label: "Leistungen",
    sub: [
      { href: "/immobilien-verkaufen", label: "Immobilien verkaufen", desc: "Bewertung, Vermarktung, Notar" },
      { href: "/immobilien-kaufen", label: "Immobilien kaufen", desc: "On-Market & Off-Market Zugang" },
      { href: "/finanzierung", label: "Finanzierung & Hypothek", desc: "SARON, Festhypothek, Strategie" },
      { href: "/mehrfamilienhaeuser", label: "Mehrfamilienhäuser", desc: "Investoren-Spezialist" },
    ],
  },
  {
    label: "Tools",
    sub: [
      { href: "/bewertung", label: "Sofort-Bewertung", desc: "In 60 Sekunden online" },
      { href: "/hypothekenrechner", label: "Hypothekenrechner", desc: "Tragbarkeit & Stresstest" },
      { href: "/marktreport", label: "Marktreport abonnieren", desc: "Quartalsweise Marktdaten" },
      { href: "/marktanalyse", label: "Marktanalyse", desc: "Aktuelle Preise nach Region" },
    ],
  },
  { href: "/projekte", label: "Projekte" },
  { href: "/ratgeber", label: "Ratgeber" },
  { href: "/kontakt", label: "Kontakt" },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    fn()
    window.addEventListener("scroll", fn, { passive: true })
    return () => window.removeEventListener("scroll", fn)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => { document.body.style.overflow = open ? "hidden" : "" }, [open])

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/96 backdrop-blur-xl border-b border-line shadow-[0_1px_3px_rgba(14,20,20,0.04)]" : "bg-white border-b border-line-soft"}`}>
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 h-[78px] flex items-center justify-between gap-6">
          <Link href="/" className="flex-shrink-0 z-10" aria-label="Skycrowd Home">
            <Logo className="h-9 w-auto" priority />
          </Link>

          <nav className="hidden lg:flex items-center gap-7 mx-auto">
            {NAV.map(item => item.sub ? (
              <div key={item.label} className="relative" onMouseEnter={() => setHover(item.label)} onMouseLeave={() => setHover(null)}>
                <button className="text-[13px] font-medium tracking-wide flex items-center gap-1.5 text-ink hover:text-brand transition-colors py-2">
                  {item.label}
                  <svg className="w-3 h-3 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
                </button>
                {hover === item.label && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3">
                    <div className="bg-white border border-line shadow-[0_20px_40px_-15px_rgba(14,20,20,0.15)] py-2 w-[340px]">
                      {item.sub.map(s => (
                        <Link key={s.href} href={s.href} className="flex flex-col gap-0.5 px-5 py-3 hover:bg-cream transition-colors">
                          <span className="text-[13px] font-medium text-ink">{s.label}</span>
                          {s.desc && <span className="text-[11px] text-ink-mute2">{s.desc}</span>}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.href} href={item.href!} className={`text-[13px] font-medium tracking-wide transition-colors py-2 ${pathname === item.href ? "text-brand" : "text-ink hover:text-brand"}`}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
            <a href="tel:+41794277279" className="text-[12px] font-medium text-ink-muted hover:text-brand transition-colors flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              <span className="hidden xl:inline">+41 79 427 72 79</span>
            </a>
            <Link href="/bewertung" className="text-[12px] font-medium px-5 py-2.5 bg-brand text-white hover:bg-brand-500 transition-colors">
              Sofort-Bewertung
            </Link>
          </div>

          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 z-10 text-ink" aria-label="Menü öffnen" aria-expanded={open}>
            <span className={`block w-5 h-0.5 mb-1.5 transition-all bg-ink ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 mb-1.5 transition-all bg-ink ${open ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 transition-all bg-ink ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </header>

      <div className={`fixed inset-0 z-40 bg-white flex flex-col transition-all duration-300 lg:hidden ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="flex-1 flex flex-col px-7 pt-24 pb-10 overflow-y-auto">
          <nav className="flex flex-col">
            {NAV.map(item => item.sub ? (
              <div key={item.label} className="border-b border-line-soft py-2">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand pt-3 pb-2">{item.label}</p>
                {item.sub.map(s => (
                  <Link key={s.href} href={s.href} className="block text-ink text-[15px] py-2.5 hover:text-brand transition-colors">{s.label}</Link>
                ))}
              </div>
            ) : (
              <Link key={item.href} href={item.href!} className="font-serif text-2xl font-light text-ink py-3 border-b border-line-soft hover:text-brand transition-colors">{item.label}</Link>
            ))}
          </nav>
          <div className="mt-auto pt-10 space-y-3">
            <Link href="/bewertung" className="block w-full text-center bg-brand text-white py-3.5 text-[13px] font-medium">Sofort-Bewertung starten</Link>
            <a href="tel:+41794277279" className="flex items-center justify-center gap-2 text-ink-muted text-[13px] py-3">+41 79 427 72 79</a>
          </div>
        </div>
      </div>
    </>
  )
}
