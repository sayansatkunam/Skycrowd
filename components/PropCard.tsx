interface P { id: number; title: string; subtitle: string; location: string; type: string; status: string; highlight: string; desc: string }
export default function PropCard({ p, dark }: { p: P; dark?: boolean }) {
  const bg = dark ? "bg-white/4 border-white/10" : "bg-white border-stone-100"
  const h = dark ? "text-white" : "text-navy"
  const s = dark ? "text-white/50" : "text-stone-400"
  const b = dark ? "text-white/60" : "text-stone-500"
  return (
    <div className={`card-hover border ${bg} p-7 flex flex-col h-full`}>
      <div className="flex items-start justify-between mb-5">
        <span className="label text-green-DEFAULT">{p.type}</span>
        <span className={`text-[11px] font-medium px-2.5 py-1 ${dark ? "bg-green-DEFAULT/15 text-green-DEFAULT" : "bg-green-50 text-green-700"}`}>{p.status}</span>
      </div>
      <h3 className={`font-serif text-lg font-light mb-0.5 ${h}`}>{p.title}</h3>
      <p className={`text-[13px] mb-2 ${s}`}>{p.subtitle}</p>
      <p className={`text-[12px] flex items-center gap-1.5 mb-5 ${s}`}>
        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
        {p.location}
      </p>
      <p className={`text-[13px] leading-relaxed flex-1 mb-5 ${b}`}>{p.desc.slice(0, 130)}…</p>
      <div className={`border-t pt-4 flex items-center gap-2 text-[12px] font-medium text-green-DEFAULT ${dark ? "border-white/10" : "border-stone-100"}`}>
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
        {p.highlight}
      </div>
    </div>
  )
}
