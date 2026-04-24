import type { Metadata } from "next"
import "./globals.css"
import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import Cookie from "@/components/Cookie"
import { orgSchema } from "@/lib/seo"

export const metadata: Metadata = {
  title: { template: "%s | Skycrowd Immobilien", default: "Skycrowd Immobilien – Ankauf, Verkauf & Finanzierung Schweiz" },
  description: "Ihr Premium-Immobilienpartner in der Schweiz. Ankauf, Verkauf und Finanzierung – persönlich, kompetent und diskret. Eidg. Bewertungsexperte vor Ort.",
  metadataBase: new URL("https://skycrowd.ch"),
  icons: { icon: "/logo.png" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema()) }} />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <Cookie />
      </body>
    </html>
  )
}
