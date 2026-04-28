# Skycrowd AG — Website

Next.js 15 App Router website for Skycrowd AG (skycrowd.ch).

## Stack
- Next.js 15.3.1 + React 19 + TypeScript
- Tailwind CSS 3.4
- Resend (transactional E-Mail)
- Vercel (Hosting)

## Setup auf Vercel

1. Repository auf GitHub pushen
2. Vercel-Projekt aus dem GitHub-Repo erstellen
3. Environment Variables setzen:

```
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
CONTACT_EMAIL=info@skycrowd.ch
FROM_EMAIL=onboarding@resend.dev
NEXT_PUBLIC_SITE_URL=https://skycrowd.ch
```

Während Test/Preview: `FROM_EMAIL=onboarding@resend.dev`. Sobald Domain `skycrowd.ch` bei Resend verifiziert: `FROM_EMAIL=noreply@skycrowd.ch`.

4. Custom Domain `skycrowd.ch` in Vercel verbinden (DNS A/AAAA-Records oder CNAME)
5. Domain bei Resend verifizieren (DNS-TXT-Records SPF + DKIM)

## Lokale Entwicklung (optional)

```bash
npm install
cp .env.example .env.local   # Werte ergänzen
npm run dev
```

## Struktur

```
app/
  layout.tsx              # Root-Layout mit Fonts, JSON-LD, Nav, Footer
  page.tsx                # Homepage
  globals.css             # Tailwind + Custom CSS
  immobilien-verkaufen/   # Service-Seite
  immobilien-kaufen/
  finanzierung/
  mehrfamilienhaeuser/
  bewertung/              # Tool: Online-Bewertung
  hypothekenrechner/      # Tool: Tragbarkeit
  marktreport/            # Tool: Marktreport-Anmeldung (Differenzierung)
  marktanalyse/
  projekte/               # Referenzen
  ratgeber/               # SEO-Hub
    [slug]/               # 9 Artikel
  standorte/[ort]/        # 8 Standortseiten
  team/[slug]/            # Verwaltungsrat-Profile
  ueber-uns/
  kontakt/
  impressum/              # nDSG-konform
  datenschutz/            # nDSG/DSGVO-konform
  agb/                    # vollumfänglich
  api/
    bewertung/route.ts    # Resend → info@skycrowd.ch + Bestätigung
    contact/route.ts
    marktreport/route.ts
  sitemap.ts
  robots.ts
  not-found.tsx

components/
  Logo.tsx                # PNG + SVG-Light-Variante
  Nav.tsx                 # Sticky Header, Dropdowns, Mobile-Menu
  Footer.tsx              # Vollständiges Footer
  CookieBanner.tsx        # nDSG-konformer Cookie-Banner mit Auswahl
  StickyCTA.tsx           # Mobile Sticky CTA
  Reveal.tsx              # Scroll-Animation
  FAQ.tsx                 # Accordion
  PropertyCard.tsx        # Referenz-Card
  Bewertungstool.tsx      # 5-Step Bewertungsformular
  HypothekRechner.tsx     # Live Tragbarkeitsrechner
  MarktreportForm.tsx     # Marktreport-Anmeldung
  ContactForm.tsx         # Allg. Kontaktformular

lib/
  data.ts                 # Master-Daten (Team, Properties, Standorte, Articles, ...)
  seo.ts                  # meta(), orgSchema, articleSchema, faqSchema, ...

public/
  logo.png                # Original-Logo
```

## Wichtige Eigenheiten

- **Cookie-Banner**: nDSG-konform, 3 Stufen (Alle / Auswahl / Nur nötige), Auswahl wird in localStorage gespeichert
- **Forms**: Alle mit DSG-Consent-Checkbox, posten an Resend-API
- **SEO**: Vollständige JSON-LD-Schemas (Organization, Article, FAQ, Service, LocalBusiness, Breadcrumb)
- **E-E-A-T**: Author-Bylines mit Verlinkung auf Team-Profile, Updated-Dates auf Artikeln
- **Performance**: Static Generation für alle Seiten (43 Pages), `next/image` für alle Bilder

