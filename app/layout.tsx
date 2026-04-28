import type { Metadata } from "next"
import "./globals.css"
import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import CookieBanner from "@/components/CookieBanner"
import StickyCTA from "@/components/StickyCTA"
import { meta, orgSchema } from "@/lib/seo"

export const metadata: Metadata = meta({
  title: "Skycrowd AG — Premium Immobilien & Finanzierung in der Schweiz",
  description: "Skycrowd AG aus Köniz. Discreter Verkauf, gezielte Vermittlung und strategische Finanzierungsberatung von Premium-Liegenschaften in Bern, Köniz, Liebefeld und der gesamten Schweiz.",
  path: "/",
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#0F4D3C" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema()) }} />
      </head>
      <body className="bg-cream text-ink antialiased">
        <Nav />
        <main className="pt-[78px]">{children}</main>
        <Footer />
        <CookieBanner />
        <StickyCTA />
      </body>
    </html>
  )
}
