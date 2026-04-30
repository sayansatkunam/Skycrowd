"use client"

// Logo reconstructed 1:1 from official Skycrowd SVG source
// Icon: 4 polygon bars (2 dark green #002e25, 2 teal #00cca2) – exact coordinates
// Text: "Skycrowd" in Inter Light (300) – slim, clean, premium

interface Props {
  className?: string
  light?: boolean
}

export default function Logo({ className = "h-8 w-auto", light = false }: Props) {
  const dark = light ? "rgba(255,255,255,0.9)" : "#002e25"
  const teal = light ? "rgba(255,255,255,1)" : "#00cca2"

  // Icon polygons derived from official SVG (viewBox 0 0 1300 900, icon section)
  // Origin offset: x=446.01, y=407.98 | Scale: 0.5714 to fit 48px height

  return (
    <svg
      className={className}
      viewBox="0 0 174 48"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-label="Skycrowd"
      role="img"
    >
      {/* ── ICON ──────────────────────────────────────────────────────────── */}

      {/* Bar 1: Left – dark green, short */}
      <polygon
        fill={dark}
        points="8.1,12.1 8.1,29.1 0,31.9 0,14.8"
      />

      {/* Bar 2: Middle – teal (complex shape with top connector) */}
      <polygon
        fill={teal}
        points="18.0,15.4 18.0,40.5 13.7,39.0 8.1,37.1 8.1,12.1 8.2,12.0 13.7,13.9 13.7,14.0 13.8,14.0"
      />

      {/* Bar 2 top section (dark green cap) */}
      <polygon
        fill={dark}
        points="25.6,0.1 25.6,9.9 18.0,12.5 13.8,14.0 13.7,13.9 13.7,4.2 18.0,2.7"
      />

      {/* Bar 3: Right – teal, tallest */}
      <polygon
        fill={teal}
        points="40.2,4.9 40.2,48.0 25.6,43.0 25.6,0.1 25.9,0"
      />

      {/* ── WORDMARK ──────────────────────────────────────────────────────── */}
      {/* Inter Light (300) — slim, elegant, premium. x=54 gives clean spacing from icon */}
      <text
        x="54"
        y="35"
        fontFamily="'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif"
        fontSize="26"
        fontWeight="300"
        letterSpacing="-0.3"
        fill={dark}
      >
        Skycrowd
      </text>
    </svg>
  )
}
