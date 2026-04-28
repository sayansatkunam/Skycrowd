// ═════════════════════════════════════════════════════════
//  SKYCROWD AG  ·  Master Data
// ═════════════════════════════════════════════════════════

export const COMPANY = {
  legal: 'Skycrowd AG',
  short: 'Skycrowd',
  tagline: 'Nachhaltige Werte. Zukunftsorientierte Visionen.',
  uid: 'CHE-484.317.137',
  hr: 'CH-036.3.101.552-2',
  hrSeit: '21.01.2025',
  rechtsform: 'Aktiengesellschaft',
  rechtssitz: 'Köniz',
  kapital: 'CHF 100\u2019000',
  branche: 'Liegenschaftsvermittlung & Immobilienverwaltung',
  zweck: 'Die Gesellschaft bezweckt die Planung, die Projektierung und die Ausführung von Bauten, das Anbieten von Dienstleistungen als Generalunternehmung, die Liegenschaftsvermittlung sowie die Verwaltung und die Vermietung von Liegenschaften.',
}

export const CONTACT = {
  phone: '+41 79 427 72 79',
  phoneRaw: '+41794277279',
  email: 'info@skycrowd.ch',
  street: 'Papillonallee 10',
  zip: '3172',
  city: 'Niederwangen b. Bern',
  rechtssitz: 'Köniz',
  country: 'Schweiz',
  full: 'Papillonallee 10, 3172 Niederwangen b. Bern',
  maps: 'https://maps.google.com/?q=Papillonallee+10+3172+Niederwangen',
  geo: { lat: 46.9342, lng: 7.3858 },
  hours: { weekdays: 'Mo–Fr 08:00–18:30', saturday: 'Sa nach Vereinbarung', sunday: 'So geschlossen' },
}

// ═════════════════════════════════════════════════════════
//  TEAM (Verwaltungsrat – aus HR verifiziert)
// ═════════════════════════════════════════════════════════
export const TEAM = [
  {
    slug: 'sayan-satkunam',
    name: 'Sayan Satkunam',
    role: 'Präsident des Verwaltungsrates',
    title: 'B. Sc. Banking & Finance',
    spec: 'Finanzierung · Ankauf · Marktanalyse',
    phone: '+41 79 427 72 79',
    phoneRaw: '+41794277279',
    email: 'sayan@skycrowd.ch',
    yearsExp: 10,
    image: 'https://skycrowd.ch/wp-content/uploads/2025/07/image-27-300x300.png',
    languages: ['Deutsch', 'Englisch', 'Tamil'],
    bio: 'Mit fundierter Banking-Ausbildung (B.Sc. Banking & Finance) und jahrelanger praktischer Erfahrung im Schweizer Hypothekarmarkt verbindet Sayan Satkunam finanzwirtschaftliches Know-how mit Markterfahrung. Sein Schwerpunkt liegt auf individuellen Finanzierungsstrategien, dem Ankauf von Renditeobjekten und präzisen Marktanalysen für anspruchsvolle Kunden.',
    focus: ['Hypothekar-Finanzierung & Strukturierung', 'Ankauf von Renditeobjekten', 'Off-Market-Deals & Investoren-Netzwerk', 'Marktanalyse & Portfolio-Strategie'],
    quote: 'Eine durchdachte Finanzierungsstruktur entscheidet über den langfristigen Erfolg einer Investition.',
  },
  {
    slug: 'sajeevan-satkunam',
    name: 'Sajeevan Satkunam',
    role: 'Mitglied des Verwaltungsrates',
    title: 'Immobilienexperte & Bewerter',
    spec: 'Bewertung · Verkauf · Bauleitung',
    phone: '+41 79 666 88 86',
    phoneRaw: '+41796668886',
    email: 'sajeevan@skycrowd.ch',
    yearsExp: 15,
    image: 'https://skycrowd.ch/wp-content/uploads/2025/07/image-26-300x300.png',
    languages: ['Deutsch', 'Englisch', 'Tamil'],
    bio: 'Über 15 Jahre Erfahrung in der Schweizer Immobilienbranche prägen Sajeevan Satkunams Arbeit als Immobilienexperte. Seine Stärken liegen in der präzisen Marktwertanalyse, der erfolgreichen Vermarktung von Mehrfamilienhäusern und der professionellen Bauleitung von Sanierungsprojekten – alles aus einer Hand mit grossem regionalem Netzwerk.',
    focus: ['Marktwertanalysen & Bewertung', 'Verkauf von Mehrfamilienhäusern', 'Sanierungsprojekte & Bauleitung', 'Renditeobjekte & Anlageimmobilien'],
    quote: 'Eine präzise Marktwertanalyse ist die Grundlage jedes erfolgreichen Immobiliengeschäfts.',
  },
]

// ═════════════════════════════════════════════════════════
//  REFERENZEN (verkaufte Objekte)
// ═════════════════════════════════════════════════════════
export const PROPERTIES = [
  { id: 1, title: 'Mehrfamilienhaus mit 8 Einheiten', subtitle: '6 Wohnungen & 2 Restaurants', location: 'Liebefeld, Bern', type: 'Mehrfamilienhaus', status: 'Verkauft', year: '2025', units: 8, highlight: 'Solide Rendite + Gastronomie',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1400&q=88&auto=format&fit=crop',
    desc: 'Rasch vermittelt dank überzeugendem Ertragspotenzial. Solide Bauqualität, beliebte Lage und vielseitige Nutzung haben die Käufer überzeugt.' },
  { id: 2, title: 'Mehrfamilienhaus mit 7 Einheiten', subtitle: '6 Wohnungen & 1 Restaurant', location: 'Thörishaus, Bern', type: 'Mehrfamilienhaus', status: 'Verkauft', year: '2024', units: 7, highlight: 'Zentrale Lage + Mieteinnahmen',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1400&q=88&auto=format&fit=crop',
    desc: 'Zentrale Lage, vielseitige Nutzung und sichere Mieteinnahmen – eine wertbeständige Investition mit Potenzial.' },
  { id: 3, title: 'Mehrfamilienhaus mit 6 Einheiten', subtitle: '5 Wohnungen & Gewerbefläche', location: 'Oensingen, Solothurn', type: 'Mehrfamilienhaus', status: 'Verkauft', year: '2024', units: 6, highlight: 'Ruhige Lage + Zukunftssicher',
    image: 'https://images.unsplash.com/photo-1448630360428-65456885c650?w=1400&q=88&auto=format&fit=crop',
    desc: 'Gepflegter Zustand, gute Infrastruktur und solide Bauweise machen diese Liegenschaft zu einer nachhaltigen Investition.' },
  { id: 4, title: 'Wohn- & Geschäftshaus', subtitle: '4 Wohnungen & 2 Gewerbeeinheiten', location: 'Liebefeld, Bern', type: 'Wohn- & Geschäftshaus', status: 'Verkauft', year: '2024', units: 6, highlight: 'Gemischte Nutzung + Toplage',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1400&q=88&auto=format&fit=crop',
    desc: 'Attraktive Kombination aus Wohnen und Gewerbe in familienfreundlicher Lage mit ausgezeichneter Infrastruktur.' },
  { id: 5, title: 'Modernes Doppelfamilienhaus', subtitle: '1450 m² Grundstück, Baujahr 2003', location: 'Utzenstorf, Bern', type: 'Einfamilienhaus', status: 'Verkauft', year: '2023', units: 2, highlight: 'Grosses Grundstück + Privatsphäre',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400&q=88&auto=format&fit=crop',
    desc: 'Geschmackvoll erbaut 2003 in kinderfreundlicher Umgebung. Viel Privatsphäre und hervorragende Infrastruktur.' },
  { id: 6, title: 'Wohn- & Geschäftshaus', subtitle: '4 Wohnungen & 2 Gewerbeeinheiten', location: 'Bern Region', type: 'Wohn- & Geschäftshaus', status: 'Verkauft', year: '2023', units: 6, highlight: 'Zentral + Hochwertiger Zustand',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=88&auto=format&fit=crop',
    desc: 'Helle, grosszügige Wohnungen und flexible Gewerbeflächen – ideal für gemischte Nutzungsstrategien.' },
  { id: 7, title: '4.5-Zimmer-Wohnung', subtitle: 'Helle Räume, ruhige Lage', location: 'Zuchwil, Solothurn', type: 'Eigentumswohnung', status: 'Verkauft', year: '2023', units: 1, highlight: 'Lichtdurchflutet + Ideal',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=88&auto=format&fit=crop',
    desc: 'Ruhige Lage mit praktischer Raumaufteilung und bester Anbindung – das neue Zuhause der Käufer.' },
]

// ═════════════════════════════════════════════════════════
//  PARTNER (echte Logos von skycrowd.ch)
// ═════════════════════════════════════════════════════════
export const PARTNERS = [
  { name: 'Partner 1', src: 'https://skycrowd.ch/wp-content/uploads/2025/06/image-18-768x422.png' },
  { name: 'Partner 2', src: 'https://skycrowd.ch/wp-content/uploads/2025/06/Frame-1261159608-768x422.png' },
  { name: 'Skycrowd Asset', src: 'https://skycrowd.ch/wp-content/uploads/2025/06/Asset-5-8-1-1.png' },
]

// ═════════════════════════════════════════════════════════
//  TESTIMONIALS
// ═════════════════════════════════════════════════════════
export const TESTIMONIALS = [
  { quote: 'Skycrowd hat unser Mehrfamilienhaus in Liebefeld in nur 6 Wochen vermittelt – zum vollen Zielpreis. Die Marktwertanalyse war absolut präzise und der Verkaufsprozess transparent.', author: 'M. Burkhalter', role: 'Verkäufer MFH Liebefeld', rating: 5 },
  { quote: 'Sayan hat uns durch eine komplexe Finanzierung mit zwei Hypotheken geführt. Sehr professionell, transparent und immer erreichbar. Wir würden Skycrowd jederzeit wieder beauftragen.', author: 'A. & S. Müller', role: 'Käufer Einfamilienhaus Köniz', rating: 5 },
  { quote: 'Endlich ein Partner, der zuhört und versteht. Wir haben unsere Wunschimmobilie über das Off-Market-Netzwerk gefunden – sonst hätten wir sie nie entdeckt.', author: 'Dr. T. Weber', role: 'Investor Renditeobjekt', rating: 5 },
]

// ═════════════════════════════════════════════════════════
//  STANDORTE (Heimmarkt-First Strategy für SEO)
// ═════════════════════════════════════════════════════════
export const STANDORTE = [
  { slug: 'koeniz', name: 'Köniz', kanton: 'Bern', priority: 1,
    title: 'Immobilien Köniz – Lokaler Partner für Kauf, Verkauf & Bewertung',
    metaDesc: 'Skycrowd ist Ihr Immobilien-Partner in Köniz. Über 15 Jahre Marktexpertise mit Sitz in der Region. Kaufen, verkaufen oder bewerten lassen.',
    intro: 'Köniz ist unser Heimmarkt. Wir kennen jedes Quartier, jede Strasse und die aktuellen Marktpreise aus erster Hand. Diese tiefe lokale Verankerung ist Ihr Vorteil bei jeder Transaktion.',
    markt: { efh: 'CHF 950\u2019000–1.6 Mio.', whg: 'CHF 650\u2019000–1.2 Mio.', mfh: 'Bruttorendite 3.5–4.8 %' },
    marktNote: 'Die Nachfrage in Köniz übersteigt das Angebot konstant – ideale Verkäufer-Bedingungen.',
    highlights: ['Heimmarkt mit maximaler Ortskenntnis', 'Direkter Sitz in der Region', 'Exklusiver Off-Market-Zugang', 'ÖV-Verbindung nach Bern in 5 Minuten'],
    quartiere: ['Liebefeld', 'Wabern', 'Gasel', 'Niederwangen', 'Mittelhäusern', 'Oberwangen', 'Schliern'],
    population: 42500, area: 51.2,
    image: 'https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=1800&q=88&auto=format&fit=crop' },
  { slug: 'liebefeld', name: 'Liebefeld', kanton: 'Bern', priority: 1,
    title: 'Immobilien Liebefeld – Ihr Partner vor Ort | Skycrowd',
    metaDesc: 'Skycrowd kennt den Liebefelder Markt wie kein anderer. Kauf, Verkauf, Bewertung und Finanzierung direkt vor Ort.',
    intro: 'Liebefeld gehört zu unserem unmittelbaren Heimmarkt. Diese Nähe ist Ihr Vorteil bei Bewertungen, Besichtigungen und Verhandlungen.',
    markt: { efh: 'CHF 900\u2019000–1.5 Mio.', whg: 'CHF 600\u2019000–1.1 Mio.', mfh: 'Bruttorendite 3.5–4.5 %' },
    marktNote: 'Liebefeld profitiert von der Nähe zu Bern und ausgezeichneter Bernmobil-Anbindung.',
    highlights: ['Persönliche Betreuung vor Ort', 'Schnellste Reaktionszeiten', 'Tiefes lokales Netzwerk', 'Direkte Anbindung an Bern'],
    quartiere: ['Schwarzenburgstrasse', 'Kleinwabern', 'Sandrain', 'Weissenstein'],
    population: 9800, area: 4.5,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1800&q=88&auto=format&fit=crop' },
  { slug: 'bern', name: 'Bern', kanton: 'Bern', priority: 2,
    title: 'Immobilien Bern – Ankauf, Verkauf & Finanzierung in der Bundesstadt',
    metaDesc: 'Ihr Immobilien-Partner in Bern. Kauf, Verkauf und Finanzierung mit lokaler Marktkenntnis und Banking-Expertise.',
    intro: 'Bern ist einer der stabilsten Immobilienmärkte der Schweiz. Als Bundesstadt mit starker Nachfrage und limitiertem Angebot bietet der Markt exzellente Wertentwicklung und Liquidität.',
    markt: { efh: 'CHF 1.4–2.8 Mio.', whg: 'CHF 800\u2019000–2.5 Mio.', mfh: 'Bruttorendite 3–4.5 %' },
    marktNote: 'Hauptstadtbonus: stabile Preisentwicklung und institutionelle Nachfrage.',
    highlights: ['UNESCO-Altstadt – einzigartiger Charakter', 'Stabile Preisentwicklung', 'Starke institutionelle Nachfrage', 'Breites Angebot an Renditeobjekten'],
    quartiere: ['Stadtgebiet', 'Bümpliz', 'Bethlehem', 'Lorraine', 'Länggasse', 'Mattenhof', 'Kirchenfeld'],
    population: 134000, area: 51.6,
    image: 'https://images.unsplash.com/photo-1597211833712-5e41faa202ea?w=1800&q=88&auto=format&fit=crop' },
  { slug: 'belp', name: 'Belp', kanton: 'Bern', priority: 2,
    title: 'Immobilien Belp – Kaufen, Verkaufen & Bewerten im Aaretal',
    metaDesc: 'Immobilien Belp: Skycrowd ist Ihr lokaler Partner im Aaretal. Kostenlose Bewertung anfragen.',
    intro: 'Belp im idyllischen Aaretal, nur 10 Minuten von Bern entfernt. Die Gemeinde überzeugt mit ländlichem Charakter, gutem ÖV und stabilen Immobilienpreisen.',
    markt: { efh: 'CHF 750\u2019000–1.3 Mio.', whg: 'CHF 550\u2019000–950\u2019000', mfh: 'Bruttorendite 4–5 %' },
    marktNote: 'Familien schätzen Belp für ländliches Flair bei städtischer Nähe.',
    highlights: ['Ländliches Flair, städtische Nähe', 'Bahnverbindung nach Bern in 10 Min.', 'Familienfreundliche Gemeinde', 'Günstigere Preise als Bern-Stadt'],
    quartiere: ['Belp Dorf', 'Gysenstein', 'Toffen', 'Belpberg'],
    population: 11800, area: 22.5,
    image: 'https://images.unsplash.com/photo-1599809275671-b5942cabc7a2?w=1800&q=88&auto=format&fit=crop' },
  { slug: 'ostermundigen', name: 'Ostermundigen', kanton: 'Bern', priority: 2,
    title: 'Immobilien Ostermundigen – Kauf, Verkauf & Finanzierung',
    metaDesc: 'Immobilien Ostermundigen: Kaufen, verkaufen, bewerten mit Skycrowd. Lokale Experten für den Berner Osten.',
    intro: 'Ostermundigen, direkt an Bern angrenzend, bietet urbane Lebensqualität zu günstigeren Preisen als die Bundesstadt. Beliebt bei Investoren und Familien.',
    markt: { efh: 'CHF 850\u2019000–1.4 Mio.', whg: 'CHF 550\u2019000–900\u2019000', mfh: 'Bruttorendite 3.8–5 %' },
    marktNote: 'Hohe Mietnachfrage durch Tramverbindung und Nähe zu Bern.',
    highlights: ['Direkte Tramverbindung nach Bern', 'Günstigere Preise als Bern-Stadt', 'Hohe Mietnachfrage', 'Gute Infrastruktur'],
    quartiere: ['Zentrum', 'Rüti bei Bern', 'Oberfeld'],
    population: 17800, area: 7.4,
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1800&q=88&auto=format&fit=crop' },
  { slug: 'muri-bei-bern', name: 'Muri bei Bern', kanton: 'Bern', priority: 2,
    title: 'Immobilien Muri bei Bern – Premium Wohnlagen | Skycrowd',
    metaDesc: 'Premium-Immobilien in Muri bei Bern. Skycrowd kennt die exklusivsten Lagen einer der gefragtesten Gemeinden.',
    intro: 'Muri bei Bern gehört zu den exklusivsten Wohngemeinden des Kantons. Hochwertige Architektur, grüne Umgebung und sehr hohe Lebensqualität.',
    markt: { efh: 'CHF 1.5–3.5 Mio.', whg: 'CHF 950\u2019000–2 Mio.', mfh: 'Bruttorendite 2.8–3.8 %' },
    marktNote: 'Premium-Markt mit konstant hoher Nachfrage und limitiertem Angebot.',
    highlights: ['Eine der teuersten Gemeinden Berns', 'Hochwertige Architektur', 'Familien & Top-Verdiener', 'Sehr stabile Wertentwicklung'],
    quartiere: ['Muri Dorf', 'Gümligen', 'Melchenbühl', 'Tannental'],
    population: 13200, area: 7.6,
    image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1800&q=88&auto=format&fit=crop' },
  { slug: 'zuerich', name: 'Zürich', kanton: 'Zürich', priority: 3,
    title: 'Immobilien Zürich – Premium Beratung & Vermittlung | Skycrowd',
    metaDesc: 'Immobilien Zürich kaufen oder verkaufen mit Skycrowd. Premium-Beratung in der Finanzmetropole der Schweiz.',
    intro: 'Zürich ist der grösste und teuerste Immobilienmarkt der Schweiz. Höchste Liquidität, internationale Nachfrage und exklusive Off-Market-Transaktionen.',
    markt: { efh: 'CHF 2.5–8 Mio.', whg: 'CHF 1.2–3.5 Mio.', mfh: 'Bruttorendite 2.5–3.8 %' },
    marktNote: 'Off-Market-Anteil bei Premium-Objekten sehr hoch.',
    highlights: ['Grösster Immobilienmarkt CH', 'Höchste Liquidität & Preise', 'Internationale Nachfrage', 'Off-Market dominant'],
    quartiere: ['Seefeld', 'Oerlikon', 'Schwamendingen', 'Wiedikon', 'Enge'],
    population: 434000, area: 87.9,
    image: 'https://images.unsplash.com/photo-1573599852326-2d4da0bbe613?w=1800&q=88&auto=format&fit=crop' },
  { slug: 'zug', name: 'Zug', kanton: 'Zug', priority: 3,
    title: 'Immobilien Zug – Exklusive Lagen | Skycrowd',
    metaDesc: 'Immobilien Zug kaufen oder verkaufen – im exklusivsten Markt der Schweiz. Diskrete und kompetente Beratung.',
    intro: 'Zug, bekannt für tiefe Steuern und Seelage. Der Immobilienmarkt ist hochkompetitiv mit anhaltend starker Preisentwicklung.',
    markt: { efh: 'CHF 2.8–10 Mio.', whg: 'CHF 1.5–4 Mio.', mfh: 'Bruttorendite 2.5–3.5 %' },
    marktNote: 'Spitzenpreise in Seegemeinden – Off-Market-Transaktionen sehr verbreitet.',
    highlights: ['Tiefste Steuern der Schweiz', 'Exklusive Seegemeinden', 'Internationale Nachfrage', 'Off-Market dominant'],
    quartiere: ['Zug Stadt', 'Baar', 'Steinhausen', 'Walchwil', 'Risch'],
    population: 31500, area: 23,
    image: 'https://images.unsplash.com/photo-1601762603339-fd61e28b698a?w=1800&q=88&auto=format&fit=crop' },
]

// ═════════════════════════════════════════════════════════
//  RATGEBER ARTIKEL (E-E-A-T optimiert)
// ═════════════════════════════════════════════════════════
export const ARTICLES = [
  {
    slug: 'immobilie-verkaufen-schweiz-2026',
    title: 'Immobilie verkaufen in der Schweiz 2026: Der komplette Leitfaden',
    excerpt: 'Von der Marktwertanalyse bis zum Notartermin – alles, was Verkäufer 2026 wissen müssen. Mit Checkliste für den Kanton Bern.',
    category: 'Verkauf', categorySlug: 'verkauf',
    readMin: 14, date: '2026-04-01', updated: '2026-04-22',
    author: 'sajeevan-satkunam',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1800&q=88&auto=format&fit=crop',
    keywords: ['Immobilie verkaufen Schweiz', 'Haus verkaufen Bern', 'Immobilienverkauf Ablauf'],
    faq: [
      { q: 'Wie lange dauert ein Immobilienverkauf in der Schweiz?', a: 'In der Regel 3 bis 6 Monate – von der Marktwertanalyse bis zur Beurkundung beim Notar. In gefragten Lagen wie Köniz, Liebefeld oder Bern kann es deutlich schneller gehen, manchmal innerhalb von 6–10 Wochen.' },
      { q: 'Welche Unterlagen brauche ich für den Verkauf?', a: 'Grundbuchauszug, Katasterplan, Baupläne, Energieausweis (GEAK), Versicherungsunterlagen, allenfalls Mieterspiegel und Renovationshistorie. Wir unterstützen Sie bei der Beschaffung aller notwendigen Dokumente.' },
      { q: 'Brauche ich einen Notar beim Immobilienverkauf?', a: 'Ja. In der Schweiz ist die notarielle Beurkundung für den Eigentumsübergang zwingend vorgeschrieben. Der Notar wird in der Regel vom Verkäufer ausgewählt; die Notarkosten teilen sich Käufer und Verkäufer typischerweise je zur Hälfte.' },
      { q: 'Wann ist der beste Zeitpunkt zum Verkauf?', a: 'Frühling und Frühherbst gelten klassisch als Hauptverkaufszeit. Wichtiger als die Saison sind jedoch eine korrekte Bewertung und eine professionelle Vermarktungsstrategie – ein gutes Objekt verkauft sich zu jeder Jahreszeit.' },
      { q: 'Was ist die Grundstückgewinnsteuer?', a: 'Beim Verkauf einer Immobilie fällt im Kanton Bern eine Grundstückgewinnsteuer auf den realisierten Gewinn an (Verkaufspreis minus Anlagekosten). Die Höhe variiert nach Haltedauer – je länger Sie das Objekt besessen haben, desto tiefer der Steuersatz.' },
    ],
    body: [
      { h: 'Warum der richtige Preis entscheidend ist', p: 'Der häufigste Fehler beim Immobilienverkauf in der Schweiz ist eine unrealistische Preisvorstellung. Ein zu hoher Angebotspreis schreckt Käufer ab und führt zu langen Vermarktungszeiten – mit jedem Monat Leerstand sinkt das wahrgenommene Wertniveau. Ein zu tiefer Preis verschenkt unnötig Potenzial. Die Grundlage ist immer eine professionelle Bewertung mit hedonischer Methode (für EFH/Wohnungen) oder Ertragswertmethode (für MFH).' },
      { h: 'Die 6 Phasen eines erfolgreichen Verkaufs', p: 'Phase 1 ist die professionelle Bewertung. Phase 2 die Aufbereitung des Verkaufsdossiers mit Fotos, Grundrissen und Dokumenten. Phase 3 ist die aktive Vermarktung – über Portale und unser Netzwerk. Phase 4 sind sorgfältig koordinierte Besichtigungen mit qualifizierten Interessenten. In Phase 5 werden Angebote verhandelt und der Kaufvertrag entworfen. Phase 6 ist der Notartermin und die Schlüsselübergabe.' },
      { h: 'Steuern beim Immobilienverkauf', p: 'In der Schweiz fällt bei einem Verkaufsgewinn die Grundstückgewinnsteuer an. Diese wird auf dem erzielten Gewinn berechnet (Verkaufspreis minus ursprünglicher Kaufpreis und wertvermehrende Investitionen). Die Höhe variiert stark je nach Kanton und Haltedauer: Eine längere Haltedauer bedeutet in vielen Kantonen einen erheblichen Abschlag. Im Kanton Bern beispielsweise sinkt der Steuersatz progressiv mit jedem zusätzlichen Besitzjahr.' },
      { h: 'Die Rolle des Notars', p: 'Der Notar erstellt den Kaufvertrag und sorgt für die rechtssichere Abwicklung. Die notarielle Beurkundung ist in der Schweiz zwingend. Beide Parteien müssen anwesend sein oder durch Bevollmächtigte vertreten werden. Die Notarkosten betragen üblicherweise 0.1–1 % des Kaufpreises, abhängig vom Kanton, und werden meistens hälftig geteilt.' },
      { h: 'Online-Marktwertanalyse als erster Schritt', p: 'Bevor Sie einen Profi kontaktieren, lohnt sich eine erste Marktwertanalyse. Unsere Sofort-Bewertung gibt Ihnen in 60 Sekunden eine fundierte Indikation – kostenlos und unverbindlich. Anschliessend folgt auf Wunsch eine detaillierte Bewertung durch unsere Experten mit konkreten Vergleichsobjekten aus Ihrer Region.' },
    ],
    related: ['hypothek-schweiz-saron-festhypothek-2026', 'mehrfamilienhaus-verkaufen-schweiz', 'grundstueckgewinnsteuer-schweiz'],
  },
  {
    slug: 'hypothek-schweiz-saron-festhypothek-2026',
    title: 'Hypothek Schweiz 2026: SARON vs. Festhypothek – was ist besser?',
    excerpt: 'Aktuelle Zinsen, Tragbarkeitsregeln und der kalkulatorische Stresstest erklärt. Plus: Wann lohnt sich SARON, wann die Festhypothek?',
    category: 'Finanzierung', categorySlug: 'finanzierung',
    readMin: 11, date: '2026-04-05', updated: '2026-04-22',
    author: 'sayan-satkunam',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1800&q=88&auto=format&fit=crop',
    keywords: ['Hypothek Schweiz 2026', 'SARON Hypothek', 'Festhypothek Vergleich'],
    faq: [
      { q: 'Was ist der Unterschied zwischen SARON und Festhypothek?', a: 'Die SARON-Hypothek ist variabel und richtet sich nach dem Swiss Average Rate Overnight – sie passt sich quartalsweise an. Die Festhypothek hat einen fixen Zinssatz für die gewählte Laufzeit (üblicherweise 2–15 Jahre).' },
      { q: 'Wie hoch ist die Tragbarkeitsgrenze in der Schweiz?', a: 'Maximal etwa 33 % des Bruttoeinkommens dürfen für Wohnkosten aufgewendet werden – kalkuliert mit dem theoretischen Zinssatz von 5 %. So stellen die Banken sicher, dass auch bei steigenden Zinsen die Tragbarkeit gewährleistet bleibt.' },
      { q: 'Was ist der kalkulatorische Stresstest?', a: 'Schweizer Banken rechnen die Tragbarkeit mit einem kalkulatorischen Zinssatz von 5 % – unabhängig vom aktuellen Marktzins. So wird sichergestellt, dass Hypothekarnehmer auch bei einem deutlichen Zinsanstieg solvent bleiben.' },
      { q: 'Welche Hypothek ist 2026 besser?', a: 'SARON ist 2026 deutlich günstiger (~0.9 %), Festhypothek (5J) liegt bei ~1.6–2.2 %. SARON eignet sich für risikobereite Kunden mit Reserven, Festhypothek für Sicherheits-orientierte Hypothekarnehmer.' },
      { q: 'Kann ich verschiedene Hypotheken kombinieren?', a: 'Ja – eine Tranchen-Strategie mit verschiedenen Laufzeiten ist häufig die beste Lösung. So diversifizieren Sie das Zinsrisiko und können bei Verlängerungen flexibler reagieren.' },
    ],
    body: [
      { h: 'SARON: Variabel, aktuell günstig', p: 'Der SARON (Swiss Average Rate Overnight) hat seit den SNB-Zinssenkungen 2024/25 deutlich nachgegeben. SARON-Hypotheken sind aktuell günstiger als vergleichbare Festhypotheken. Das Risiko: Bei steigenden Zinsen erhöhen sich auch Ihre monatlichen Kosten direkt mit dem Marktzins.' },
      { h: 'Festhypothek: Planungssicherheit', p: 'Wer langfristige Planungssicherheit bevorzugt, wählt die Festhypothek. Laufzeiten von 5–10 Jahren sind am beliebtesten. Der Nachteil: Bei sinkenden Zinsen zahlen Sie weiterhin den ursprünglich vereinbarten Satz. Eine vorzeitige Auflösung ist teuer (Vorfälligkeitsentschädigung).' },
      { h: 'Eigenkapital und Amortisation', p: 'Mindestens 20 % Eigenkapital sind in der Schweiz vorgeschrieben, davon maximal 10 % aus der 2. Säule (Pensionskasse). Die Hypothek muss innerhalb von 15 Jahren oder bis zur Pensionierung auf 65 % des Belehnungswertes amortisiert werden – direkt oder indirekt über die 3. Säule.' },
      { h: 'Tranchen-Strategie als Königsweg', p: 'Statt eine einzige Hypothek aufzunehmen, lohnt sich häufig die Aufteilung in 2–3 Tranchen mit unterschiedlichen Laufzeiten. Das diversifiziert das Zinsrisiko: Bei Verlängerung wird nicht alles auf einmal teurer, und Sie haben mehr Flexibilität für Anpassungen.' },
    ],
    related: ['immobilie-verkaufen-schweiz-2026', 'eigenkapital-hypothek-schweiz', 'tragbarkeit-immobilie-schweiz'],
  },
  {
    slug: 'mehrfamilienhaus-verkaufen-schweiz',
    title: 'Mehrfamilienhaus verkaufen in der Schweiz: Bewertung, Ablauf & Tipps',
    excerpt: 'Ertragswertmethode, Käuferzielgruppen und optimale Verkaufsstrategie für Mehrfamilienhäuser in der Schweiz.',
    category: 'Mehrfamilienhäuser', categorySlug: 'mfh',
    readMin: 10, date: '2026-04-08', updated: '2026-04-15',
    author: 'sajeevan-satkunam',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1800&q=88&auto=format&fit=crop',
    keywords: ['Mehrfamilienhaus verkaufen Schweiz', 'MFH Bewertung', 'Renditeobjekt verkaufen'],
    faq: [
      { q: 'Wie wird ein Mehrfamilienhaus bewertet?', a: 'Mehrfamilienhäuser werden primär nach der Ertragswertmethode bewertet: Nettomieteinnahmen werden mit einem Kapitalisierungssatz multipliziert. Ergänzend wird auch der Sachwert (Bodenwert plus Bauwert minus Altersentwertung) berechnet.' },
      { q: 'Was ist eine gute Bruttorendite in Bern?', a: 'In der Region Bern liegen die Bruttorenditen für MFH zwischen 3.5 % und 5.5 %. Lagen wie Köniz oder Liebefeld erzielen aufgrund hoher Nachfrage tendenziell tiefere Renditen, dafür höhere Wertstabilität und Liquidität.' },
      { q: 'Wer kauft Mehrfamilienhäuser?', a: 'Hauptsächlich private Investoren, Family Offices, Pensionskassen und institutionelle Anleger. Die Ansprache muss entsprechend zielgruppengerecht und diskret erfolgen – reine Online-Inserate reichen nicht aus.' },
    ],
    body: [
      { h: 'Die Ertragswertmethode im Detail', p: 'Anders als beim Einfamilienhaus steht beim Mehrfamilienhaus der nachhaltige Ertrag im Vordergrund. Die Bewertung erfolgt über die Kapitalisierung der Nettomieteinnahmen. Formel: Nettomieteinnahmen geteilt durch Kapitalisierungssatz ergibt den Ertragswert. Ein gut gemietetes MFH in Liebefeld mit CHF 80\u2019000 Nettomieteinnahmen und einem Kapitalisierungssatz von 4 % ergibt beispielsweise einen Ertragswert von CHF 2 Millionen.' },
      { h: 'Die richtige Käuferzielgruppe ansprechen', p: 'Mehrfamilienhäuser werden überwiegend von professionellen Investoren gekauft. Die Vermarktung muss entsprechend fachlich, datenbasiert und diskret erfolgen – ein professionelles Verkaufsdossier mit Mieterspiegel, Sanierungshistorie und Renditeberechnung ist Pflicht.' },
      { h: 'Off-Market vs. öffentliche Vermarktung', p: 'Viele MFH-Transaktionen werden Off-Market abgewickelt – über etablierte Investoren-Netzwerke, ohne Online-Inserat. Vorteile: maximale Diskretion und gezielte Käuferansprache. Nachteil: kleinerer Käuferpool. Die optimale Strategie hängt vom Objekt und Verkäuferziel ab.' },
    ],
    related: ['immobilie-verkaufen-schweiz-2026', 'immobilienbewertung-methoden-schweiz'],
  },
  {
    slug: 'immobilienbewertung-methoden-schweiz',
    title: 'Immobilienbewertung Schweiz: Hedonisch, Ertragswert & Sachwert',
    excerpt: 'Welche Bewertungsmethode passt zu welchem Immobilientyp? Ein verständlicher Überblick der drei wichtigsten Methoden.',
    category: 'Bewertung', categorySlug: 'bewertung',
    readMin: 8, date: '2026-04-10', updated: '2026-04-10',
    author: 'sajeevan-satkunam',
    image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=1800&q=88&auto=format&fit=crop',
    keywords: ['Immobilienbewertung Schweiz', 'Hedonische Bewertung', 'Verkehrswert Immobilie'],
    faq: [
      { q: 'Was ist die hedonische Bewertungsmethode?', a: 'Die hedonische Methode vergleicht Ihre Immobilie statistisch mit Tausenden von Transaktionsdaten. Sie ist besonders für Eigentumswohnungen und Einfamilienhäuser geeignet, da diese Objekttypen gut vergleichbar sind.' },
      { q: 'Wann wird die Ertragswertmethode angewendet?', a: 'Bei Renditeobjekten – Mehrfamilienhäusern, Wohn- und Geschäftshäusern, Anlageliegenschaften. Hier zählt der nachhaltige Ertrag, nicht der individuelle Wohnwert.' },
    ],
    body: [
      { h: 'Hedonische Methode: Statistik trifft Markt', p: 'Die hedonische Bewertung nutzt grosse Datenbanken mit realen Transaktionspreisen. Lage, Grösse, Zustand, Alter, Ausstattung – alle Merkmale werden gewichtet und mit vergleichbaren Objekten abgeglichen. Besonders geeignet für standardisierte Wohnobjekte wie Eigentumswohnungen.' },
      { h: 'Ertragswertmethode: Für Renditeobjekte', p: 'Für Renditeobjekte ist der Ertragswert die primäre Methode. Basis sind die nachhaltigen Nettomieteinnahmen, die mit einem marktüblichen Kapitalisierungssatz diskontiert werden. Erfahrene Bewerter kennen die aktuellen Sätze für jede Region und Lage.' },
      { h: 'Sachwertmethode als Ergänzung', p: 'Der Sachwert berechnet sich aus Bodenwert plus Bauwert (abzüglich Altersentwertung). Er dient meist als Plausibilisierung – besonders bei sehr individuellen Objekten oder bei der Bewertung von Sanierungspotenzial.' },
    ],
    related: ['mehrfamilienhaus-verkaufen-schweiz', 'immobilie-verkaufen-schweiz-2026'],
  },
  {
    slug: 'immobilienmarkt-bern-koeniz-2026',
    title: 'Immobilienmarkt Bern & Köniz 2026: Preise, Trends & Prognosen',
    excerpt: 'Aktuelle Marktdaten für die Region Bern-Köniz: Preisentwicklung, Nachfrage und unsere Experteneinschätzung.',
    category: 'Marktanalyse', categorySlug: 'markt',
    readMin: 9, date: '2026-04-15', updated: '2026-04-22',
    author: 'sayan-satkunam',
    image: 'https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=1800&q=88&auto=format&fit=crop',
    keywords: ['Immobilienmarkt Bern 2026', 'Köniz Immobilien', 'Liebefeld Immobilienpreise'],
    faq: [
      { q: 'Wie sind die Immobilienpreise in Köniz?', a: 'Köniz gehört zu den gefragten Gemeinden im Grossraum Bern. Einfamilienhäuser kosten je nach Lage zwischen CHF 950\u2019000 und CHF 1.6 Mio., Eigentumswohnungen zwischen CHF 650\u2019000 und CHF 1.2 Mio.' },
      { q: 'Wie entwickeln sich die Preise 2026?', a: 'Nach der leichten Korrektur 2024 haben sich die Preise stabilisiert. Die SNB-Zinssenkungen 2024/25 haben die Nachfrage wieder belebt. Für 2026 erwarten wir in der Region Bern-Köniz eine moderate Preisstabilisierung bei weiterhin hoher Nachfrage.' },
    ],
    body: [
      { h: 'Preisniveau Köniz und Liebefeld', p: 'Die Gemeinde Köniz – zu der auch Liebefeld gehört – zählt zu den attraktivsten Agglomerationsgemeinden im Grossraum Bern. Die Nähe zur Bundesstadt, gute Schulen und grüne Wohnquartiere machen die Region besonders bei Familien und Investoren beliebt. Das Angebot ist begrenzt, die Nachfrage konstant hoch.' },
      { h: 'Marktentwicklung 2025/2026', p: 'Nach der leichten Korrektur 2024 haben sich die Preise stabilisiert. Die Zinssenkungen 2024 und 2025 haben die Nachfrage wieder spürbar belebt. Für 2026 erwarten wir in der Region Bern-Köniz eine moderate Preisstabilisierung bei strukturell hoher Nachfrage – besonders im mittleren bis gehobenen Segment.' },
    ],
    related: ['immobilie-verkaufen-schweiz-2026', 'mehrfamilienhaus-verkaufen-schweiz'],
  },
  {
    slug: 'grundstueckgewinnsteuer-schweiz',
    title: 'Grundstückgewinnsteuer Schweiz: Was Verkäufer wissen müssen',
    excerpt: 'Wie wird die Grundstückgewinnsteuer berechnet? Welche Abzüge gibt es? Tipps zur legalen Steueroptimierung.',
    category: 'Steuern', categorySlug: 'steuern',
    readMin: 9, date: '2026-04-18', updated: '2026-04-18',
    author: 'sajeevan-satkunam',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1800&q=88&auto=format&fit=crop',
    keywords: ['Grundstückgewinnsteuer Schweiz', 'Immobilien Steuern Bern'],
    faq: [
      { q: 'Wer zahlt die Grundstückgewinnsteuer?', a: 'In der Schweiz zahlt grundsätzlich der Verkäufer die Grundstückgewinnsteuer. Sie wird auf dem realisierten Gewinn (Verkaufspreis minus Anlagekosten) erhoben.' },
      { q: 'Wie wird sie berechnet?', a: 'Die Steuer wird auf dem Gewinn erhoben: Verkaufspreis minus ursprüngliche Anlagekosten (Kaufpreis, wertvermehrende Investitionen, Notarkosten etc.). Der Steuersatz variiert je nach Kanton und Haltedauer.' },
    ],
    body: [
      { h: 'Berechnungsbasis', p: 'Die Steuer wird auf dem Gewinn erhoben: Verkaufspreis minus ursprüngliche Anlagekosten. Anlagekosten umfassen Kaufpreis, wertvermehrende Investitionen, Notar- und Maklerkosten, Grundbuchgebühren. Werterhaltende Reparaturen und laufender Unterhalt zählen nicht dazu.' },
      { h: 'Haltedauer-Rabatt', p: 'In den meisten Kantonen sinkt der Steuersatz mit der Haltedauer. Im Kanton Bern beispielsweise reduziert sich die Steuer ab 5 Jahren Besitz progressiv – nach 25+ Jahren kann der Abschlag erheblich sein.' },
    ],
    related: ['immobilie-verkaufen-schweiz-2026'],
  },
  {
    slug: 'eigenkapital-hypothek-schweiz',
    title: 'Eigenkapital für die Hypothek: 20 %-Regel, Pensionskasse, 3. Säule',
    excerpt: 'Wie viel Eigenkapital brauchen Sie wirklich? Was zählt als Eigenkapital und wie nutzen Sie 2. und 3. Säule optimal?',
    category: 'Finanzierung', categorySlug: 'finanzierung',
    readMin: 8, date: '2026-04-19', updated: '2026-04-19',
    author: 'sayan-satkunam',
    image: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=1800&q=88&auto=format&fit=crop',
    keywords: ['Eigenkapital Hypothek Schweiz', 'WEF-Bezug', '3. Säule Immobilie'],
    faq: [
      { q: 'Wie viel Eigenkapital braucht man?', a: 'Mindestens 20 % des Kaufpreises. Davon dürfen maximal 10 % aus der 2. Säule (Pensionskasse) stammen, mindestens 10 % müssen "harte Eigenmittel" sein (Ersparnisse, Wertschriften, 3. Säule).' },
    ],
    body: [
      { h: 'Was zählt als Eigenkapital?', p: 'Harte Eigenmittel: Bargeld, Wertschriften, Säule 3a-Guthaben, Schenkungen oder Erbvorbezüge. Weiche Eigenmittel: Pensionskassengelder (max. 10 % der Kaufsumme). Auch Vorbezüge oder Verpfändungen sind möglich – jede Variante hat steuerliche Konsequenzen.' },
    ],
    related: ['hypothek-schweiz-saron-festhypothek-2026', 'tragbarkeit-immobilie-schweiz'],
  },
  {
    slug: 'tragbarkeit-immobilie-schweiz',
    title: 'Tragbarkeit Immobilie Schweiz: Die 33 %-Regel verständlich erklärt',
    excerpt: 'Tragbarkeit ist die wichtigste Hürde beim Immobilienkauf. So funktioniert die Berechnung der Schweizer Banken.',
    category: 'Finanzierung', categorySlug: 'finanzierung',
    readMin: 7, date: '2026-04-20', updated: '2026-04-20',
    author: 'sayan-satkunam',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1800&q=88&auto=format&fit=crop',
    keywords: ['Tragbarkeit Immobilie Schweiz', 'Hypothek Tragbarkeit'],
    faq: [
      { q: 'Was bedeutet Tragbarkeit?', a: 'Die Tragbarkeit stellt sicher, dass Sie sich die Hypothek auch bei höheren Zinsen leisten können. Die Bank kalkuliert mit 5 % theoretischem Zinssatz, unabhängig vom aktuellen Marktzins.' },
    ],
    body: [
      { h: 'Die 33 %-Regel', p: 'Ihre gesamten Wohnkosten dürfen maximal ein Drittel Ihres Bruttoeinkommens betragen. Das umfasst kalkulatorischen Zins (5 %), Amortisation und Nebenkosten (1 % des Liegenschaftswerts pro Jahr).' },
    ],
    related: ['hypothek-schweiz-saron-festhypothek-2026', 'eigenkapital-hypothek-schweiz'],
  },
  {
    slug: 'stockwerkeigentum-kaufen-schweiz',
    title: 'Stockwerkeigentum kaufen: Rechte, Pflichten & Tipps',
    excerpt: 'Was Sie vor dem Kauf einer Eigentumswohnung wissen sollten: Erneuerungsfonds, Hausordnung, Miteigentum.',
    category: 'Kaufen', categorySlug: 'kaufen',
    readMin: 8, date: '2026-04-20', updated: '2026-04-20',
    author: 'sajeevan-satkunam',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1800&q=88&auto=format&fit=crop',
    keywords: ['Stockwerkeigentum Schweiz', 'Eigentumswohnung kaufen'],
    faq: [
      { q: 'Was ist der Erneuerungsfonds?', a: 'Eine gemeinschaftliche Rücklage für Unterhalts- und Renovationsarbeiten am Gemeinschaftseigentum. Ein gut dotierter Fonds (mindestens 0.5 % des Gebäudewerts pro Jahr) ist ein Qualitätsmerkmal.' },
    ],
    body: [
      { h: 'Miteigentum und Sonderrecht', p: 'Beim Stockwerkeigentum wird zwischen Sonderrecht (Ihre Wohnung) und Miteigentum (Treppenhaus, Fassade, Dach, Heizung) unterschieden. Das Begründungsdokument und die Hausordnung regeln Details.' },
    ],
    related: ['hypothek-schweiz-saron-festhypothek-2026'],
  },
]

export const CATEGORIES = [
  { slug: 'verkauf', name: 'Verkauf' },
  { slug: 'finanzierung', name: 'Finanzierung' },
  { slug: 'mfh', name: 'Mehrfamilienhäuser' },
  { slug: 'bewertung', name: 'Bewertung' },
  { slug: 'markt', name: 'Marktanalyse' },
  { slug: 'steuern', name: 'Steuern' },
  { slug: 'kaufen', name: 'Kaufen' },
]

// ═════════════════════════════════════════════════════════
//  STATS für Hero
// ═════════════════════════════════════════════════════════
export const STATS = [
  { value: '15+', label: 'Jahre Marktexpertise im Schweizer Immobilienmarkt' },
  { value: 'CHF 80M+', label: 'Transaktionsvolumen über alle Mandate' },
  { value: '25+', label: 'Bankenpartner für Hypothekarfinanzierung' },
  { value: '100 %', label: 'Direkte Betreuung durch den Verwaltungsrat' },
]
