// Contextual SVG illustrations for Ratgeber articles
// Each illustration is hand-crafted to match the article topic precisely

interface Props {
  slug: string
  className?: string
}

export default function ArticleIllustration({ slug, className = "w-full h-full" }: Props) {
  const illustrations: Record<string, React.ReactElement> = {

    // Immobilie verkaufen – Haus mit Preisschild und Transaktion
    "immobilie-verkaufen-schweiz-2026": (
      <svg viewBox="0 0 800 420" className={className} xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="420" fill="#f8f7f2"/>
        {/* House */}
        <polygon points="280,90 160,190 160,340 400,340 400,190" fill="#0F4D3C" opacity="0.08"/>
        <polygon points="280,70 140,185 420,185" fill="#0F4D3C" opacity="0.15"/>
        <rect x="225" y="240" width="60" height="100" fill="#0F4D3C" opacity="0.2"/>
        <rect x="305" y="240" width="75" height="65" fill="#0F4D3C" opacity="0.12"/>
        {/* Price tag */}
        <rect x="460" y="110" width="180" height="100" rx="6" fill="#0F4D3C"/>
        <circle cx="460" cy="160" r="10" fill="#0F4D3C"/>
        <line x1="460" y1="160" x2="435" y2="185" stroke="#0F4D3C" strokeWidth="3"/>
        <text x="550" y="155" textAnchor="middle" fontFamily="Georgia, serif" fontSize="22" fontWeight="700" fill="white">CHF</text>
        <text x="550" y="182" textAnchor="middle" fontFamily="Georgia, serif" fontSize="14" fill="rgba(255,255,255,0.75)">Marktwert</text>
        {/* Arrow right */}
        <line x1="420" y1="220" x2="560" y2="280" stroke="#00CEA1" strokeWidth="2.5" strokeDasharray="6,4"/>
        <polygon points="555,270 575,280 558,292" fill="#00CEA1"/>
        {/* Handshake icon */}
        <circle cx="620" cy="310" r="45" fill="#0F4D3C" opacity="0.06"/>
        <path d="M595 305 Q610 295 625 305 Q640 295 655 305 L650 325 Q635 335 620 325 Q605 335 590 325 Z" fill="none" stroke="#0F4D3C" strokeWidth="2.5"/>
        <line x1="595" y1="305" x2="580" y2="315" stroke="#0F4D3C" strokeWidth="2.5"/>
        <line x1="655" y1="305" x2="670" y2="315" stroke="#0F4D3C" strokeWidth="2.5"/>
        {/* Ground */}
        <line x1="100" y1="340" x2="700" y2="340" stroke="#0F4D3C" strokeWidth="1.5" opacity="0.2"/>
        {/* Steps */}
        <text x="400" y="390" textAnchor="middle" fontFamily="Georgia, serif" fontSize="13" fill="#0F4D3C" opacity="0.4" letterSpacing="2">BEWERTUNG · VERMARKTUNG · ABSCHLUSS</text>
      </svg>
    ),

    // Hypothek SARON vs. Festhypothek – korrekte Schweizer Zinsdaten SNB
    // SARON: neg. bis 2022, Anstieg 2022-23, SNB-Senkungen 2024-25
    // Festhypothek 10J: stieg 2022 stark, fiel ab 2024
    "hypothek-schweiz-saron-festhypothek-2026": (
      <svg viewBox="0 0 800 420" className={className} xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="420" fill="#f8f7f2"/>
        {/* Chart area */}
        {/* Y-axis: 0% at bottom (y=300), 3.5% at top (y=80) → 1% = 62.9px */}
        {/* Grid lines at -0.5, 0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5% */}
        {[
          {pct:"3.5%", y:80},
          {pct:"3.0%", y:111},
          {pct:"2.5%", y:143},
          {pct:"2.0%", y:174},
          {pct:"1.5%", y:206},
          {pct:"1.0%", y:237},
          {pct:"0.5%", y:269},
          {pct:"0.0%", y:300},
          {pct:"-0.5%", y:331},
        ].map(({pct,y}) => (
          <g key={pct}>
            <line x1="120" y1={y} x2="700" y2={y} stroke="#0F4D3C" strokeWidth="0.7" opacity="0.1"/>
            <text x="112" y={y+4} textAnchor="end" fontFamily="monospace" fontSize="10" fill="#0F4D3C" opacity="0.45">{pct}</text>
          </g>
        ))}
        {/* X-axis */}
        <line x1="120" y1="300" x2="700" y2="300" stroke="#0F4D3C" strokeWidth="1.5" opacity="0.2"/>
        {/* Year labels: 2021-2026 = 6 points, spacing = 116px */}
        {["2021","2022","2023","2024","2025","2026"].map((yr, i) => (
          <text key={yr} x={120 + i * 116} y={318} textAnchor="middle" fontFamily="monospace" fontSize="10" fill="#0F4D3C" opacity="0.5">{yr}</text>
        ))}
        {/* Helper: y = 300 - (pct * 62.9)  where pct = rate in % */}
        {/* SARON data (SNB-Leitzins als Proxy):
            2021: -0.75% → y = 300 + 0.75*62.9 = 347 (clipped to 331)
            2022: +0.5%  → y = 300 - 0.5*62.9  = 269
            2023: +1.75% → y = 300 - 1.75*62.9 = 190
            2024: +0.75% → y = 300 - 0.75*62.9 = 253 (SNB senkte 3x)
            2025: +0.25% → y = 300 - 0.25*62.9 = 284
            2026: +0.25% → y = 300 - 0.25*62.9 = 284  */}
        <polyline
          points="120,331 236,269 352,190 468,253 584,284 700,284"
          fill="none" stroke="#00CEA1" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
        {/* Area fill under SARON */}
        <polygon
          points="120,331 236,269 352,190 468,253 584,284 700,284 700,300 120,300"
          fill="#00CEA1" opacity="0.06"/>
        {/* Festhypothek 10J data:
            2021: 1.1% → y = 300 - 1.1*62.9 = 231
            2022: 2.6% → y = 300 - 2.6*62.9 = 137
            2023: 3.1% → y = 300 - 3.1*62.9 = 105
            2024: 2.2% → y = 300 - 2.2*62.9 = 162
            2025: 1.8% → y = 300 - 1.8*62.9 = 187
            2026: 1.7% → y = 300 - 1.7*62.9 = 193 */}
        <polyline
          points="120,231 236,137 352,105 468,162 584,187 700,193"
          fill="none" stroke="#0F4D3C" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="8,4"/>
        {/* Data point dots */}
        {[[120,331],[236,269],[352,190],[468,253],[584,284],[700,284]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r="3.5" fill="#00CEA1"/>
        ))}
        {[[120,231],[236,137],[352,105],[468,162],[584,187],[700,193]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r="3.5" fill="#0F4D3C" opacity="0.5"/>
        ))}
        {/* SNB annotation: Leitzinserhöhung */}
        <line x1="236" y1="80" x2="236" y2="265" stroke="#0F4D3C" strokeWidth="1" opacity="0.15" strokeDasharray="3,3"/>
        <text x="240" y="95" fontFamily="Inter, sans-serif" fontSize="9" fill="#0F4D3C" opacity="0.5">SNB +Zinsen</text>
        <text x="240" y="106" fontFamily="Inter, sans-serif" fontSize="9" fill="#0F4D3C" opacity="0.5">ab Juni 2022</text>
        {/* SNB annotation: Zinssenkungen */}
        <line x1="468" y1="80" x2="468" y2="249" stroke="#0F4D3C" strokeWidth="1" opacity="0.15" strokeDasharray="3,3"/>
        <text x="472" y="95" fontFamily="Inter, sans-serif" fontSize="9" fill="#0F4D3C" opacity="0.5">SNB −Zinsen</text>
        <text x="472" y="106" fontFamily="Inter, sans-serif" fontSize="9" fill="#0F4D3C" opacity="0.5">3× 2024</text>
        {/* Legend */}
        <line x1="125" y1="360" x2="160" y2="360" stroke="#00CEA1" strokeWidth="2.5"/>
        <circle cx="142" cy="360" r="3" fill="#00CEA1"/>
        <text x="165" y="364" fontFamily="Inter, sans-serif" fontSize="11" fill="#0F4D3C" opacity="0.7">SARON (SNB-Leitzins)</text>
        <line x1="340" y1="360" x2="375" y2="360" stroke="#0F4D3C" strokeWidth="2.5" strokeDasharray="6,3"/>
        <circle cx="357" cy="360" r="3" fill="#0F4D3C" opacity="0.5"/>
        <text x="380" y="364" fontFamily="Inter, sans-serif" fontSize="11" fill="#0F4D3C" opacity="0.7">Festhypothek 10 Jahre</text>
        {/* Current badge */}
        <rect x="610" y="252" width="78" height="38" rx="4" fill="#0F4D3C"/>
        <text x="649" y="271" textAnchor="middle" fontFamily="Georgia, serif" fontSize="14" fontWeight="700" fill="white">0.25%</text>
        <text x="649" y="284" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="9" fill="rgba(255,255,255,0.7)">SARON 2026</text>
        <rect x="610" y="170" width="78" height="38" rx="4" fill="white" stroke="#0F4D3C" strokeOpacity="0.2" strokeWidth="1"/>
        <text x="649" y="189" textAnchor="middle" fontFamily="Georgia, serif" fontSize="14" fontWeight="700" fill="#0F4D3C" opacity="0.7">1.7%</text>
        <text x="649" y="202" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="9" fill="#0F4D3C" opacity="0.5">Festhypothek</text>
        <text x="410" y="50" textAnchor="middle" fontFamily="Georgia, serif" fontSize="16" fill="#0F4D3C" opacity="0.4">Zinsentwicklung Schweiz (SNB-Daten)</text>
      </svg>
    ),

    // Mehrfamilienhaus – Gebäudestruktur mit Etagen
    "mehrfamilienhaus-verkaufen-schweiz": (
      <svg viewBox="0 0 800 420" className={className} xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="420" fill="#f8f7f2"/>
        {/* Main building */}
        <rect x="220" y="120" width="200" height="220" fill="#0F4D3C" opacity="0.08" rx="2"/>
        <rect x="220" y="120" width="200" height="8" fill="#0F4D3C" opacity="0.2" rx="1"/>
        {/* Floors */}
        {[154,194,234,274].map((y, i) => (
          <g key={i}>
            <line x1="220" y1={y} x2="420" y2={y} stroke="#0F4D3C" strokeWidth="1" opacity="0.15"/>
            {/* Windows */}
            {[240,290,340,370].map((x, j) => (
              <rect key={j} x={x} y={y+8} width={j===3?30:30} height="26" rx="1"
                fill={i===1 && j===1 ? "#00CEA1" : "#0F4D3C"}
                opacity={i===1 && j===1 ? 0.5 : 0.15}/>
            ))}
          </g>
        ))}
        {/* Door */}
        <rect x="295" y="290" width="50" height="50" rx="1" fill="#0F4D3C" opacity="0.25"/>
        {/* Second building */}
        <rect x="430" y="160" width="140" height="180" fill="#0F4D3C" opacity="0.05" rx="2"/>
        <rect x="430" y="160" width="140" height="7" fill="#0F4D3C" opacity="0.12"/>
        {[185,215,245,275].map((y, i) => (
          <g key={i}>
            <line x1="430" y1={y} x2="570" y2={y} stroke="#0F4D3C" strokeWidth="0.8" opacity="0.1"/>
            {[445,490,530].map((x) => (
              <rect key={x} x={x} y={y+5} width="25" height="20" rx="1" fill="#0F4D3C" opacity="0.1"/>
            ))}
          </g>
        ))}
        {/* Labels */}
        <rect x="120" y="185" width="80" height="28" rx="3" fill="#0F4D3C" opacity="0.08"/>
        <text x="160" y="203" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="#0F4D3C" opacity="0.6">8 Einheiten</text>
        <line x1="200" y1="199" x2="220" y2="199" stroke="#0F4D3C" strokeWidth="1" opacity="0.3"/>
        {/* Rendite badge */}
        <circle cx="630" cy="170" r="50" fill="#0F4D3C" opacity="0.06"/>
        <text x="630" y="162" textAnchor="middle" fontFamily="Georgia, serif" fontSize="20" fontWeight="700" fill="#0F4D3C">3–5%</text>
        <text x="630" y="180" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="#0F4D3C" opacity="0.6">Bruttorendite</text>
        {/* Ground */}
        <line x1="100" y1="340" x2="700" y2="340" stroke="#0F4D3C" strokeWidth="1.5" opacity="0.15"/>
        <text x="400" y="380" textAnchor="middle" fontFamily="Georgia, serif" fontSize="12" fill="#0F4D3C" opacity="0.35" letterSpacing="2">MEHRFAMILIENHAUS · INVESTITION · RENDITE</text>
      </svg>
    ),

    // Immobilienbewertung Methoden – Waage / hedonisch vs. Ertragswert
    "immobilienbewertung-methoden-schweiz": (
      <svg viewBox="0 0 800 420" className={className} xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="420" fill="#f8f7f2"/>
        {/* Scale beam */}
        <line x1="400" y1="130" x2="400" y2="280" stroke="#0F4D3C" strokeWidth="3" opacity="0.25"/>
        <circle cx="400" cy="128" r="8" fill="#0F4D3C" opacity="0.35"/>
        <line x1="200" y1="150" x2="600" y2="150" stroke="#0F4D3C" strokeWidth="3" opacity="0.25"/>
        {/* Left pan – Hedonisch */}
        <line x1="200" y1="150" x2="200" y2="220" stroke="#0F4D3C" strokeWidth="1.5" opacity="0.2"/>
        <ellipse cx="200" cy="230" rx="75" ry="20" fill="#0F4D3C" opacity="0.08"/>
        <text x="200" y="222" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600" fill="#0F4D3C" opacity="0.7">Hedonisch</text>
        <text x="200" y="240" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.5">EFH / Wohnung</text>
        {/* Right pan – Ertragswert */}
        <line x1="600" y1="150" x2="600" y2="220" stroke="#0F4D3C" strokeWidth="1.5" opacity="0.2"/>
        <ellipse cx="600" cy="230" rx="75" ry="20" fill="#00CEA1" opacity="0.12"/>
        <text x="600" y="222" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600" fill="#0F4D3C" opacity="0.7">Ertragswert</text>
        <text x="600" y="240" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.5">MFH / Rendite</text>
        {/* Method cards */}
        <rect x="110" y="260" width="180" height="65" rx="4" fill="white" stroke="#0F4D3C" strokeOpacity="0.15" strokeWidth="1"/>
        <text x="200" y="282" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.5">Vergleichsobjekte</text>
        <text x="200" y="298" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.5">Lage · Fläche · Baujahr</text>
        <text x="200" y="314" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.5">Zustand · Ausstattung</text>
        <rect x="510" y="260" width="180" height="65" rx="4" fill="white" stroke="#0F4D3C" strokeOpacity="0.15" strokeWidth="1"/>
        <text x="600" y="282" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.5">Nettomieteinnahmen</text>
        <text x="600" y="298" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.5">Kapitalisierungssatz</text>
        <text x="600" y="314" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.5">Leerstand · Unterhalt</text>
        <text x="400" y="375" textAnchor="middle" fontFamily="Georgia, serif" fontSize="12" fill="#0F4D3C" opacity="0.35" letterSpacing="2">BEWERTUNGSMETHODEN IN DER SCHWEIZ</text>
      </svg>
    ),

    // Immobilienmarkt Bern/Köniz – Karte / Orte mit Preispunkten
    "immobilienmarkt-bern-koeniz-2026": (
      <svg viewBox="0 0 800 420" className={className} xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="420" fill="#f8f7f2"/>
        {/* Stylized map background */}
        <path d="M150,200 Q250,150 350,180 Q450,160 550,190 Q650,170 700,200 Q650,250 550,240 Q450,260 350,245 Q250,270 150,250 Z" fill="#0F4D3C" opacity="0.04"/>
        {/* Grid lines (map feel) */}
        {[150,200,250,300,350].map(y => <line key={y} x1="100" y1={y} x2="700" y2={y} stroke="#0F4D3C" strokeWidth="0.6" opacity="0.06"/>)}
        {[200,300,400,500,600].map(x => <line key={x} x1={x} y1="100" x2={x} y2="360" stroke="#0F4D3C" strokeWidth="0.6" opacity="0.06"/>)}
        {/* Bern */}
        <circle cx="380" cy="210" r="32" fill="#0F4D3C" opacity="0.1"/>
        <circle cx="380" cy="210" r="8" fill="#0F4D3C" opacity="0.6"/>
        <text x="380" y="255" textAnchor="middle" fontFamily="Georgia, serif" fontSize="13" fontWeight="600" fill="#0F4D3C" opacity="0.8">Bern</text>
        <text x="380" y="270" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.5">CHF 9'800/m²</text>
        {/* Köniz */}
        <circle cx="310" cy="250" r="22" fill="#00CEA1" opacity="0.15"/>
        <circle cx="310" cy="250" r="6" fill="#00CEA1" opacity="0.8"/>
        <text x="310" y="280" textAnchor="middle" fontFamily="Georgia, serif" fontSize="12" fill="#0F4D3C" opacity="0.8">Köniz</text>
        <text x="310" y="294" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.5">CHF 8'200/m²</text>
        {/* Liebefeld */}
        <circle cx="345" cy="235" r="14" fill="#00CEA1" opacity="0.1"/>
        <circle cx="345" cy="235" r="4" fill="#00CEA1" opacity="0.6"/>
        <text x="345" y="220" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.6">Liebefeld</text>
        {/* Belp */}
        <circle cx="420" cy="280" r="14" fill="#0F4D3C" opacity="0.08"/>
        <circle cx="420" cy="280" r="4" fill="#0F4D3C" opacity="0.4"/>
        <text x="420" y="296" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.5">Belp</text>
        {/* Ostermundigen */}
        <circle cx="450" cy="210" r="14" fill="#0F4D3C" opacity="0.08"/>
        <circle cx="450" cy="210" r="4" fill="#0F4D3C" opacity="0.4"/>
        <text x="480" y="214" textAnchor="start" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.5">Ostermundigen</text>
        {/* North indicator */}
        <text x="660" y="130" textAnchor="middle" fontFamily="monospace" fontSize="16" fontWeight="700" fill="#0F4D3C" opacity="0.2">N</text>
        <line x1="660" y1="135" x2="660" y2="115" stroke="#0F4D3C" strokeWidth="1.5" opacity="0.2"/>
        <polygon points="660,110 655,120 665,120" fill="#0F4D3C" opacity="0.2"/>
        <text x="400" y="375" textAnchor="middle" fontFamily="Georgia, serif" fontSize="12" fill="#0F4D3C" opacity="0.35" letterSpacing="2">IMMOBILIENMARKT BERN-MITTELLAND 2026</text>
      </svg>
    ),

    // Grundstückgewinnsteuer – Dokument mit CHF und Kanton BE
    "grundstueckgewinnsteuer-schweiz": (
      <svg viewBox="0 0 800 420" className={className} xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="420" fill="#f8f7f2"/>
        {/* Document */}
        <rect x="220" y="80" width="240" height="300" rx="4" fill="white" stroke="#0F4D3C" strokeOpacity="0.15" strokeWidth="1.5"/>
        <rect x="220" y="80" width="240" height="40" rx="4" fill="#0F4D3C" opacity="0.08"/>
        <text x="340" y="106" textAnchor="middle" fontFamily="Georgia, serif" fontSize="13" fontWeight="700" fill="#0F4D3C" opacity="0.7">Steuererklärung</text>
        {/* Document lines */}
        {[150,175,200,225,250,275].map((y,i) => (
          <rect key={i} x="245" y={y} width={i%2===0?160:120} height="8" rx="2" fill="#0F4D3C" opacity="0.07"/>
        ))}
        {/* Amount highlighted */}
        <rect x="240" y="295" width="200" height="50" rx="3" fill="#0F4D3C" opacity="0.06"/>
        <text x="340" y="322" textAnchor="middle" fontFamily="Georgia, serif" fontSize="18" fontWeight="700" fill="#0F4D3C" opacity="0.6">CHF 45'000</text>
        <text x="340" y="337" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.4">Grundstückgewinnsteuer</text>
        {/* Timeline arrow showing reduction */}
        <rect x="490" y="120" width="180" height="200" rx="4" fill="white" stroke="#0F4D3C" strokeOpacity="0.1" strokeWidth="1"/>
        <text x="580" y="148" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600" fill="#0F4D3C" opacity="0.6">Haltedauer</text>
        {[
          {y:170, w:140, pct:"28%", label:"1 Jahr"},
          {y:196, w:110, pct:"22%", label:"5 Jahre"},
          {y:222, w:80, pct:"16%", label:"10 Jahre"},
          {y:248, w:55, pct:"10%", label:"20 Jahre"},
          {y:274, w:35, pct:"6%", label:"30 Jahre"},
        ].map((r, i) => (
          <g key={i}>
            <rect x="510" y={r.y} width={r.w} height="18" rx="2" fill="#0F4D3C" opacity={0.12 + i * 0.02}/>
            <text x={510 + r.w + 5} y={r.y+13} fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.5">{r.pct}</text>
            <text x="505" y={r.y+13} textAnchor="end" fontFamily="Inter, sans-serif" fontSize="9" fill="#0F4D3C" opacity="0.4">{r.label}</text>
          </g>
        ))}
        <text x="400" y="375" textAnchor="middle" fontFamily="Georgia, serif" fontSize="12" fill="#0F4D3C" opacity="0.35" letterSpacing="2">STEUERN BEIM IMMOBILIENVERKAUF</text>
      </svg>
    ),

    // Eigenkapital – Münzstapel / 20% Regel
    "eigenkapital-hypothek-schweiz": (
      <svg viewBox="0 0 800 420" className={className} xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="420" fill="#f8f7f2"/>
        {/* Property value bar */}
        <text x="180" y="95" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="#0F4D3C" opacity="0.5">Kaufpreis</text>
        <rect x="120" y="100" width="120" height="220" rx="2" fill="#0F4D3C" opacity="0.06"/>
        {/* 80% Hypothek */}
        <rect x="120" y="100" width="120" height="176" rx="2" fill="#0F4D3C" opacity="0.1"/>
        <text x="180" y="192" textAnchor="middle" fontFamily="Georgia, serif" fontSize="20" fontWeight="700" fill="#0F4D3C" opacity="0.5">80%</text>
        <text x="180" y="210" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.4">Hypothek</text>
        {/* 20% EK */}
        <rect x="120" y="276" width="120" height="44" rx="2" fill="#00CEA1" opacity="0.35"/>
        <text x="180" y="301" textAnchor="middle" fontFamily="Georgia, serif" fontSize="16" fontWeight="700" fill="#0F4D3C" opacity="0.7">20%</text>
        <text x="180" y="316" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="9" fill="#0F4D3C" opacity="0.5">Eigenkapital</text>
        {/* EK breakdown */}
        <rect x="300" y="110" width="360" height="220" rx="6" fill="white" stroke="#0F4D3C" strokeOpacity="0.1" strokeWidth="1"/>
        <text x="480" y="138" textAnchor="middle" fontFamily="Georgia, serif" fontSize="14" fontWeight="600" fill="#0F4D3C" opacity="0.6">Eigenkapital-Quellen</text>
        {[
          {label:"Ersparnisse / Konten", pct:"mind. 10%", color:0.25},
          {label:"Pensionskasse (WEF)", pct:"bis 10%", color:0.15},
          {label:"Wertschriften / ETF", pct:"variabel", color:0.12},
          {label:"Schenkung / Erbvorbezug", pct:"variabel", color:0.08},
        ].map((item, i) => (
          <g key={i}>
            <rect x="320" y={158 + i * 44} width={200 + (3-i)*20} height="28" rx="2" fill="#0F4D3C" opacity={item.color}/>
            <text x="335" y={177 + i * 44} fontFamily="Inter, sans-serif" fontSize="11" fill="#0F4D3C" opacity="0.7">{item.label}</text>
            <text x="630" y={177 + i * 44} textAnchor="end" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600" fill="#0F4D3C" opacity="0.5">{item.pct}</text>
          </g>
        ))}
        <text x="400" y="375" textAnchor="middle" fontFamily="Georgia, serif" fontSize="12" fill="#0F4D3C" opacity="0.35" letterSpacing="2">EIGENKAPITAL · HYPOTHEK · FINANZIERUNG</text>
      </svg>
    ),

    // Tragbarkeit – Taschenrechner / 33%-Regel
    "tragbarkeit-immobilie-schweiz": (
      <svg viewBox="0 0 800 420" className={className} xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="420" fill="#f8f7f2"/>
        {/* Calculator */}
        <rect x="550" y="90" width="160" height="240" rx="8" fill="#0F4D3C" opacity="0.08" stroke="#0F4D3C" strokeOpacity="0.12" strokeWidth="1.5"/>
        <rect x="565" y="105" width="130" height="45" rx="4" fill="#0F4D3C" opacity="0.12"/>
        <text x="690" y="135" textAnchor="end" fontFamily="monospace" fontSize="18" fontWeight="700" fill="#0F4D3C" opacity="0.6">33%</text>
        {[150,175,200,225,250,275,300].map((y, i) => (
          <g key={i}>
            {[570,600,630,660].map((x, j) => (
              <rect key={j} x={x} y={y} width="20" height="14" rx="2" fill="#0F4D3C" opacity={i===0&&j===3?0.4:0.08}/>
            ))}
          </g>
        ))}
        {/* Formula */}
        <rect x="120" y="100" width="390" height="220" rx="6" fill="white" stroke="#0F4D3C" strokeOpacity="0.1" strokeWidth="1"/>
        <text x="315" y="135" textAnchor="middle" fontFamily="Georgia, serif" fontSize="15" fontWeight="600" fill="#0F4D3C" opacity="0.6">Tragbarkeitsrechnung</text>
        <line x1="145" y1="145" x2="485" y2="145" stroke="#0F4D3C" strokeOpacity="0.1" strokeWidth="1"/>
        {/* Example */}
        {[
          {label:"Kaufpreis", val:"CHF 800'000"},
          {label:"Hypothek (80%)", val:"CHF 640'000"},
          {label:"Kalk. Zins (5%)", val:"CHF 32'000/J"},
          {label:"Amortisation (1%)", val:"CHF 6'400/J"},
          {label:"Unterhalt (1%)", val:"CHF 8'000/J"},
          {label:"Total Kosten", val:"CHF 46'400/J"},
        ].map((row, i) => (
          <g key={i}>
            <text x="145" y={175 + i*27} fontFamily="Inter, sans-serif" fontSize="11" fill="#0F4D3C" opacity="0.6">{row.label}</text>
            <text x="485" y={175 + i*27} textAnchor="end" fontFamily="monospace" fontSize="11" fontWeight={i===5?"700":"400"} fill={i===5?"#0F4D3C":"#0F4D3C"} opacity={i===5?0.8:0.5}>{row.val}</text>
            {i===5 && <line x1="145" y1={178+i*27} x2="485" y2={178+i*27} stroke="#0F4D3C" strokeWidth="0.8" opacity="0.15"/>}
          </g>
        ))}
        <rect x="145" y="320" width="330" height="24" rx="3" fill="#00CEA1" opacity="0.15"/>
        <text x="310" y="336" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600" fill="#0F4D3C" opacity="0.7">Benötigtes Bruttoeinkommen: CHF 140'000</text>
        <text x="400" y="385" textAnchor="middle" fontFamily="Georgia, serif" fontSize="12" fill="#0F4D3C" opacity="0.35" letterSpacing="2">TRAGBARKEIT NACH SCHWEIZER BANKSTANDARD</text>
      </svg>
    ),

    // Stockwerkeigentum – Etagenplan mit Wohnungen
    "stockwerkeigentum-kaufen-schweiz": (
      <svg viewBox="0 0 800 420" className={className} xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="420" fill="#f8f7f2"/>
        {/* Floor plan */}
        <rect x="150" y="90" width="500" height="280" rx="2" fill="none" stroke="#0F4D3C" strokeOpacity="0.2" strokeWidth="2"/>
        {/* Dividing walls */}
        <line x1="380" y1="90" x2="380" y2="370" stroke="#0F4D3C" strokeOpacity="0.15" strokeWidth="2"/>
        <line x1="150" y1="230" x2="380" y2="230" stroke="#0F4D3C" strokeOpacity="0.15" strokeWidth="2"/>
        <line x1="380" y1="200" x2="650" y2="200" stroke="#0F4D3C" strokeOpacity="0.15" strokeWidth="2"/>
        {/* Apartment labels */}
        <rect x="158" y="98" width="214" height="124" rx="2" fill="#00CEA1" opacity="0.08"/>
        <text x="265" y="155" textAnchor="middle" fontFamily="Georgia, serif" fontSize="14" fill="#0F4D3C" opacity="0.6">ETW 1</text>
        <text x="265" y="172" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.4">4.5 Zi · 102 m²</text>
        <rect x="158" y="238" width="214" height="124" rx="2" fill="#0F4D3C" opacity="0.05"/>
        <text x="265" y="295" textAnchor="middle" fontFamily="Georgia, serif" fontSize="14" fill="#0F4D3C" opacity="0.5">ETW 2</text>
        <text x="265" y="312" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.35">3.5 Zi · 84 m²</text>
        <rect x="388" y="98" width="254" height="94" rx="2" fill="#0F4D3C" opacity="0.04"/>
        <text x="515" y="145" textAnchor="middle" fontFamily="Georgia, serif" fontSize="14" fill="#0F4D3C" opacity="0.4">ETW 3</text>
        <text x="515" y="162" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.3">5.5 Zi · 135 m²</text>
        <rect x="388" y="208" width="254" height="154" rx="2" fill="#0F4D3C" opacity="0.03"/>
        <text x="515" y="285" textAnchor="middle" fontFamily="Georgia, serif" fontSize="14" fill="#0F4D3C" opacity="0.35">ETW 4</text>
        <text x="515" y="302" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#0F4D3C" opacity="0.3">2.5 Zi · 61 m²</text>
        {/* Wertquoten badge */}
        <circle cx="400" cy="230" r="18" fill="white" stroke="#0F4D3C" strokeOpacity="0.15" strokeWidth="1"/>
        <text x="400" y="235" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="9" fill="#0F4D3C" opacity="0.5">Wert-</text>
        <text x="400" y="245" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="9" fill="#0F4D3C" opacity="0.5">quoten</text>
        <text x="400" y="385" textAnchor="middle" fontFamily="Georgia, serif" fontSize="12" fill="#0F4D3C" opacity="0.35" letterSpacing="2">STOCKWERKEIGENTUM · EIGENTUMSRECHT</text>
      </svg>
    ),
  }

  const illustration = illustrations[slug]
  if (!illustration) {
    // Generic property illustration fallback
    return (
      <svg viewBox="0 0 800 420" className={className} xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="420" fill="#f8f7f2"/>
        <polygon points="400,80 200,230 200,380 600,380 600,230" fill="#0F4D3C" opacity="0.07"/>
        <polygon points="400,60 175,225 625,225" fill="#0F4D3C" opacity="0.12"/>
        <rect x="330" y="280" width="80" height="100" fill="#0F4D3C" opacity="0.15"/>
        {[240,330,440,530].map((x,i) => <rect key={i} x={x} y="245" width="60" height="60" rx="1" fill="#0F4D3C" opacity="0.08"/>)}
        <line x1="100" y1="380" x2="700" y2="380" stroke="#0F4D3C" strokeWidth="1.5" opacity="0.15"/>
        <text x="400" y="410" textAnchor="middle" fontFamily="Georgia, serif" fontSize="12" fill="#0F4D3C" opacity="0.3" letterSpacing="2">SKYCROWD AG · IMMOBILIEN BERN</text>
      </svg>
    )
  }

  return illustration
}
