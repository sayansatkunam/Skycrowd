import { meta } from "@/lib/seo"
import MarktindexDashboard from "@/components/MarktindexDashboard"

export const metadata = meta({
  title: "Skycrowd Marktindex — Immobilienpreise Bern-Mittelland live",
  description: "Kostenloser, öffentlicher Immobilienmarktindex für Köniz, Liebefeld, Bern und die Region Bern-Mittelland. Aktuelle Quadratmeterpreise, SNB-Zinsen und Marktindikatoren — ohne Registration.",
  path: "/marktindex",
})

export default function MarktindexPage() {
  return (
    <div className="pt-[72px]">
      <MarktindexDashboard />
    </div>
  )
}
