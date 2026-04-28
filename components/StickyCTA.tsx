"use client"
import Link from "next/link"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"

export default function StickyCTA() {
  const [show, setShow] = useState(false)
  const pathname = usePathname()
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 600)
    window.addEventListener("scroll", fn, { passive: true })
    return () => window.removeEventListener("scroll", fn)
  }, [])
  if (pathname === "/kontakt" || pathname === "/bewertung") return null
  if (!show) return null
  return (
    <Link href="/bewertung" className="sticky-cta lg:hidden">
      <span>Sofort-Bewertung starten</span>
      <span>→</span>
    </Link>
  )
}
