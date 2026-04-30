"use client"
import Link from "next/link"
import { useEffect, useState, useRef } from "react"
import { usePathname } from "next/navigation"

export default function StickyCTA() {
  const [show, setShow] = useState(false)
  const [footerVisible, setFooterVisible] = useState(false)
  const observerRef = useRef<IntersectionObserver | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const footer = document.querySelector("footer")
    if (!footer) return
    observerRef.current = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0.01 }
    )
    observerRef.current.observe(footer)
    return () => observerRef.current?.disconnect()
  }, [pathname])

  const hidden = !show || footerVisible
  if (pathname === "/kontakt" || pathname === "/bewertung") return null

  return (
    <Link
      href="/bewertung"
      aria-hidden={hidden}
      className={`sticky-cta lg:hidden transition-all duration-300 ${hidden ? "translate-y-[calc(100%+24px)] opacity-0 pointer-events-none" : "translate-y-0 opacity-100"}`}
    >
      <span className="font-medium">Immobilie bewerten</span>
      <span className="text-white/70">→</span>
    </Link>
  )
}
