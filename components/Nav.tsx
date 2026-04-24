"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"

const NAV = [
  { href: "/", label: "Home" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/projekte", label: "Projekte" },
  { href: "/ratgeber", label: "Ratgeber" },
  {
    label: "Leistungen", sub: [
      { href: "/immobilien-verkaufen", label: "Immobilien verkaufen" },
      { href: "/immobilien-kaufen", label: "Immobilien kaufen" },
      { href: "/finanzierung", label: "Finanzierung & Hypothek" },
      { href: "/mehrfamilienhaeuser", label: "Mehrfamilienhäuser" },
      { href: "/hypothekenrechner", label: "Hypothekenrechner" },
    ]
  },
  { href: "/kontakt", label: "Kontakt" },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const pathname = usePathname()
  const isHome = pathname === "/"

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", fn, { passive: true })
    return () => window.removeEventListener("scroll", fn)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => { document.body.style.overflow = open ? "hidden" : "" }, [open])

  const transparent = isHome && !scrolled

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-400 ${transparent ? "bg-transparent" : "bg-white/98 backdrop-blur-md border-b border-stone-100 shadow-[0_1px_20px_rgba(12,27,46,0.06)]"}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between gap-8">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/logo.png"
              alt="Skycrowd Immobilien"
              width={148}
              height={31}
              priority
              className={`h-7 w-auto transition-all duration-300 ${transparent ? "brightness-0 invert" : ""}`}
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV.map((item) => (
              item.sub ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setHover(item.label)}
                  onMouseLeave={() => setHover(null)}
                >
                  <button className={`nav-link text-[13px] font-medium flex items-center gap-1 transition-colors duration-200 ${transparent ? "text-white/85 hover:text-white" : "text-stone-600 hover:text-navy"}`}>
                    {item.label}
                    <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </button>
                  {hover === item.label && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3">
                      <div className="bg-white border border-stone-100 shadow-xl shadow-navy/8 py-2 w-56">
                        {item.sub.map((s) => (
                          <Link key={s.href} href={s.href} className="block px-5 py-2.5 text-[13px] text-stone-600 hover:text-navy hover:bg-cream transition-colors">
                            {s.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  className={`nav-link text-[13px] font-medium transition-colors duration-200 ${transparent ? "text-white/85 hover:text-white" : "text-stone-600 hover:text-navy"} ${pathname === item.href ? "active" : ""}`}
                >
                  {item.label}
                </Link>
              )
            ))}
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+41794277279" className={`text-[13px] font-medium flex items-center gap-2 transition-colors ${transparent ? "text-white/70 hover:text-white" : "text-stone-500 hover:text-navy"}`}>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              +41 79 427 72 79
            </a>
            <Link href="/kontakt" className="btn-primary text-[13px] py-2.5 px-5">
              Kostenlose Beratung
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setOpen(!open)} className={`lg:hidden p-2 ${transparent ? "text-white" : "text-navy"}`} aria-label="Menü">
            <span className={`block w-5 h-0.5 mb-1.5 transition-all duration-300 ${transparent ? "bg-white" : "bg-navy"} ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 mb-1.5 transition-all duration-300 ${transparent ? "bg-white" : "bg-navy"} ${open ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 transition-all duration-300 ${transparent ? "bg-white" : "bg-navy"} ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-40 bg-navy flex flex-col transition-all duration-300 lg:hidden ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="flex-1 flex flex-col px-8 pt-24 pb-10 overflow-y-auto">
          <nav className="flex flex-col">
            {NAV.map((item, i) => (
              item.sub ? (
                <div key={item.label}>
                  <p className="text-white/30 text-[10px] tracking-[0.2em] uppercase font-medium pt-6 pb-3">{item.label}</p>
                  {item.sub.map((s) => (
                    <Link key={s.href} href={s.href} className="block text-white/70 text-base py-2 hover:text-green-DEFAULT transition-colors">
                      {s.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link key={item.href} href={item.href!} className={`font-serif text-4xl font-light text-white py-3 border-b border-white/8 hover:text-green-DEFAULT transition-colors`}>
                  {item.label}
                </Link>
              )
            ))}
          </nav>
          <div className="mt-auto pt-10 space-y-4">
            <Link href="/kontakt" className="btn-primary w-full justify-center">Kostenlose Beratung</Link>
            <a href="tel:+41794277279" className="flex items-center gap-2 text-white/50 text-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              +41 79 427 72 79
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
