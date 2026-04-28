import Image from "next/image"
interface P { id: number; title: string; subtitle: string; location: string; type: string; status: string; year: string; units: number; highlight: string; image: string; desc: string }

export default function PropertyCard({ p }: { p: P }) {
  return (
    <div className="lift bg-white group">
      <div className="img-zoom relative aspect-[4/3] bg-cream-soft overflow-hidden">
        <Image src={p.image} alt={p.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
        <div className="absolute top-4 left-4 bg-white px-3 py-1.5 text-[10px] font-medium tracking-[0.15em] uppercase text-ink">{p.status}</div>
        <div className="absolute top-4 right-4 font-mono text-[11px] text-white bg-ink/85 backdrop-blur-sm px-2.5 py-1">{p.year}</div>
      </div>
      <div className="p-7 border border-t-0 border-line">
        <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-brand mb-3">{p.type}</p>
        <h3 className="font-serif text-xl font-light text-ink mb-1.5 leading-tight">{p.title}</h3>
        <p className="text-ink-muted text-[13px] mb-4">{p.subtitle}</p>
        <div className="flex items-center justify-between text-[12px] text-ink-soft border-t border-line pt-4">
          <span className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            {p.location}
          </span>
          <span className="font-mono">{p.units} Einheit{p.units > 1 ? "en" : ""}</span>
        </div>
      </div>
    </div>
  )
}
