import Image from "next/image"

interface Props {
  className?: string
  mono?: "dark" | "light" | null
  priority?: boolean
}

export default function Logo({ className = "h-9 w-auto", mono = null, priority = false }: Props) {
  if (mono === "light") {
    return (
      <svg
        className={className}
        viewBox="0 0 213 44"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Skycrowd"
        role="img"
      >
        <rect x="0" y="12" width="7" height="16" fill="#FFFFFF" opacity="0.7" />
        <rect x="9" y="2" width="7" height="35" fill="#FFFFFF" opacity="0.85" />
        <rect x="23" y="2" width="14" height="40" fill="#FFFFFF" />
        <text x="46" y="32" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontSize="26" fontWeight="700" fill="#FFFFFF" letterSpacing="-0.5">Skycrowd</text>
      </svg>
    )
  }
  return (
    <Image
      src="/logo.png"
      alt="Skycrowd"
      width={213}
      height={44}
      priority={priority}
      className={className}
      sizes="(max-width: 1024px) 160px, 200px"
    />
  )
}
