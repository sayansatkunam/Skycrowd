"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import Logo from "./Logo"
import { usePathname } from "next/navigation"

const NAV: { href?: string; label: string; highlight?: boolean; sub?: { href: string; label: string; desc?: string }[] }[] = [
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
      { href: "/bewertung", label: "Immobilienbewertung", desc: "Sofortiger Richtwert + Dossier" },
      { href: "/hypothekenrechner", label: "Hypothekenrechner", desc: "Tragbarkeit & Stresstest" },
      { href: "/marktreport", label: "Marktreport", desc: "Quartalsweise Marktdaten" },
      { href: "/marktanalyse", label: "Marktanalyse", desc: "Aktuelle Preise nach Region" },
    ],
  },
  { href: "/ratgeber", label: "Ratgeber" },
  { href: "/marktindex", label: "Marktindex 🟢", highlight: true },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    fn()
    window.addEventListener("scroll", fn, { passive: true })
    return () => window.removeEventListener("scroll", fn)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => { document.body.style.overflow = open ? "hidden" : "" }, [open])

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 bg-white transition-all duration-200 ${
        scrolled
          ? "shadow-[0_1px_12px_rgba(14,20,20,0.08)] border-b border-line"
          : "border-b border-line-soft"
      }`}>
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10 h-[72px] flex items-center justify-between gap-6">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 z-10" aria-label="Skycrowd Home">
            <Logo className="h-[30px] w-auto" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 mx-auto">
            {NAV.map(item => item.sub ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setHover(item.label)}
                onMouseLeave={() => setHover(null)}
              >
                <button className={`text-[13px] font-medium flex items-center gap-1.5 px-3.5 py-2 rounded transition-colors ${
                  hover === item.label ? "text-brand" : "text-ink/80 hover:text-ink"
                }`}>
                  {item.label}
                  <svg className={`w-3 h-3 transition-transform ${hover === item.label ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {hover === item.label && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2">
                    <div className="bg-white border border-line shadow-[0_8px_30px_rgba(14,20,20,0.12)] rounded-sm py-1.5 w-[300px]">
                      {item.sub.map(s => (
                        <Link key={s.href} href={s.href}
                          className="flex flex-col gap-0.5 px-4 py-2.5 hover:bg-brand-50 transition-colors group">
                          <span className="text-[13px] font-medium text-ink group-hover:text-brand transition-colors">{s.label}</span>
                          {s.desc && <span className="text-[11px] text-ink-mute2">{s.desc}</span>}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.href} href={item.href!}
                className={`text-[13px] font-medium px-3.5 py-2 rounded transition-colors flex items-center gap-1.5 ${
                  item.highlight
                    ? "text-brand font-semibold"
                    : pathname === item.href ? "text-brand" : "text-ink/80 hover:text-ink"
                }`}>
                {item.highlight && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />}
                {item.highlight ? "Marktindex" : item.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <a href="tel:+41794277279"
              className="text-[12px] font-medium text-ink/60 hover:text-brand transition-colors flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>+41 79 427 72 79</span>
            </a>
            <Link href="/kontakt"
              className="text-[12px] font-medium px-4 py-2.5 border border-ink/20 text-ink hover:border-brand hover:text-brand transition-colors">
              Kontakt
            </Link>
            <Link href="/bewertung"
              className="text-[12px] font-semibold px-5 py-2.5 bg-brand text-white hover:bg-brand-600 transition-colors tracking-wide">
              Immobilie bewerten
            </Link>
          </div>

          {/* Hamburger */}
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2" aria-label="Menü" aria-expanded={open}>
            <span className={`block w-5 h-0.5 mb-1.5 bg-ink transition-all ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 mb-1.5 bg-ink transition-all ${open ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-ink transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div className={`fixed inset-0 z-40 bg-white flex flex-col transition-all duration-300 lg:hidden ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="flex-1 flex flex-col px-7 pt-[88px] pb-10 overflow-y-auto">
          <nav className="flex flex-col">
            {NAV.map(item => item.sub ? (
              <div key={item.label} className="border-b border-line-soft py-3">
                <p className="text-[10px] font-mono tracking-[0.18em] uppercase text-brand mb-2">{item.label}</p>
                {item.sub.map(s => (
                  <Link key={s.href} href={s.href} className="block text-ink text-[15px] py-2 hover:text-brand transition-colors">{s.label}</Link>
                ))}
              </div>
            ) : (
              <Link key={item.href} href={item.href!} className={`font-serif text-2xl font-light py-3 border-b border-line-soft hover:text-brand transition-colors flex items-center gap-2 ${item.highlight ? "text-brand" : "text-ink"}`}>
                {item.highlight && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />}
                {item.highlight ? "Marktindex" : item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto pt-10 space-y-3">
            <Link href="/bewertung" className="block w-full text-center bg-brand text-white py-3.5 text-[13px] font-semibold tracking-wide">Immobilie bewerten</Link>
            <Link href="/kontakt" className="block w-full text-center border border-ink/20 text-ink py-3.5 text-[13px] font-medium hover:border-brand hover:text-brand transition-colors">Kontakt aufnehmen</Link>
            <a href="tel:+41794277279" className="flex items-center justify-center gap-2 text-ink/60 text-[13px] py-3">+41 79 427 72 79</a>
          </div>
        </div>
      </div>
    </>
  )
}
