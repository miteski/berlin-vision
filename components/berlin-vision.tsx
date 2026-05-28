"use client"

import { useState, useMemo, useEffect } from "react"

// ─── TRANSLATIONS ──────────────────────────────────────────────────
const L: any = {
  de: {
    nav: { about: "So funktioniert es", calc: "Rechner", join: "Mitmachen", impr: "Impressum" },
    hero: {
      eyebrow: "Was möglich ist, wenn jemand es endlich macht",
      h1: "Dein Neubau.",
      h1b: "499€ im Monat.",
      h1c: "Alles inklusive.",
      p: "Neubau am Tempelhofer Feld. Blick ins Grüne. Was fehlt, sind Politiker, die in deinem Interesse handeln. Wir sind Volt. Das ist unsere Berlin Vision.",
      cta: "Was kostet mein Zuhause?",
    },
    how: {
      title: "So funktioniert der Berliner Wohnverein",
      steps: [
        { n: "01", t: "Berlin investiert das Grundstück", d: "Die Stadt bringt Grundstücke als Sacheinlage in eine Genossenschaft (eG) ein. Kein Verkauf. Kein Geschenk. Eine Beteiligung — die Stadt wird Miteigentümerin mit ~26% der Anteile." },
        { n: "02", t: "Die Genossenschaft baut zum Selbstkostenpreis", d: "KfW-40-Energiestandard. 0,6% Zinsen durch KfW 298. Keine Entwicklermarge. Baukosten basierend auf dem Referenzprojekt Am Horner Moor: 3.000 €/m², 30% unter Markt." },
        { n: "03", t: "Du wohnst darin — so lange du willst", d: "Dauerwohnrecht. Keine Mieterhöhungen. Keine Kündigung. Monatliches Nutzungsentgelt deckt alles: Darlehen, Heizung, Internet, Hausgeld." },
        { n: "04", t: "Ausstieg? Einfach.", d: "Du gibst deinen Genossenschaftsanteil zum Nominalwert zurück. Fertig. Keine Spekulation möglich — die Wohnung gehört der eG, nicht dir." },
      ],
    },
    sub: "Volt Berlin · Wohnverein Modell",
    title: "Zahlen statt Ideologie",
    desc: "Kein Grundstückspreis. Keine Entwicklermarge. Keine Spekulation.",
    loc: "Standort: Tempelhofer Feld · Vorbild: Zürich",
    household: "Für wen ist dein Zuhause?",
    profiles: [
      { label: "Für mich", size: 40, sub: "40 m²", mood: "Ich hab den Schlüssel.", grad: ["#fbbf24", "#d97706"], img: "/images/profile-justme.png" },
      { label: "Für uns", size: 60, sub: "60 m²", mood: "Wir machens zu unserem.", grad: ["#a78bfa", "#6d28d9"], img: "/images/profile-forus.png" },
      { label: "Für die Familie", size: 80, sub: "80 m²", mood: "Hier wachsen sie auf.", grad: ["#34d399", "#059669"], img: "/images/profile-family.png" },
    ],
    finish: "Wie soll es aussehen?",
    finishes: [
      { label: "Rohbau+", fitout: 0, desc: "Keine Küche, Basis-Bad. Du machst den Rest selbst.", icon: "R", grad: ["#78716c", "#57534e"], img: "/images/finish-shell.png" },
      { label: "Berlin Standard", fitout: 8500, desc: "Küche, Bad, Laminat, Beleuchtung. Einzugsfertig.", icon: "B", grad: ["#60a5fa", "#3b82f6"], img: "/images/finish-standard.png" },
      { label: "Voll möbliert", fitout: 13000, desc: "Bring deine Klamotten und fang an zu leben.", icon: "V", grad: ["#f472b6", "#ec4899"], img: "/images/finish-equipped.png" },
    ],
    yourCost: "Deine Wohnung kostet",
    howCalc: "Wie setzt sich der Preis zusammen?",
    rows: { build: "Baukosten", bnk: "Baunebenkosten", fitout: "Innenausbau", total: "Gesamtkosten", grund: "Grundstück", grst: "Grunderwerbsteuer/Notar" },
    free: "Sacheinlage der Stadt (~26% Anteil)",
    noGrst: "Entfällt (Genossenschaftsanteil, kein Immobilienkauf)",
    refNote: "Baukosten: Referenzprojekt Am Horner Moor (KfW-40, 2024). Baunebenkosten reduziert: Architekturentwurf von Volt gespendet, Genehmigungskosten von der Stadt übernommen. Verbleibend: Versicherung, Bauleitung, Energieberater.",
    monthly: "Deine monatlichen Warmkosten gesamt",
    warm: "Alles inklusive: Darlehen + Heizung + Internet + Hausgeld und Rücklage",
    loanDetail: "Finanzierung im Detail",
    ek: "Geschäftsanteil (einmalig, rückzahlbar)",
    kfw298: "KfW 298 via Wohnverein eG",
    bank: "Bankdarlehen (Rest)",
    hausgeld: "Hausgeld",
    heating: "Heizung (KfW-40-Neubau)",
    internet: "Internet (Gebäudevertrag)",
    home: "Energieeffizienter Neubau. Keine Mieterhöhung. Keine Kündigung. Dein Zuhause.",
    vsMarket: "vs. Marktkauf Neubau Tempelhof",
    mktLabel: "Marktkaufpreis", wvCostLabel: "Wohnverein Kosten",
    savedPct: "günstiger",
    mktSource: "Gutachterausschuss Berlin 2025, 6.500 €/m²",
    poster: ["SPD hatte den Senat. CDU hat ihn jetzt.", "Grüne waren in der Koalition.", "Keiner hat es gemacht.", "Wir machen es."],
    zurich: "Das Zürich-Vorbild",
    zurichP: "In Zürich sind 25% aller Mietwohnungen genossenschaftlich. Gebaut wird zur Kostenmiete — 20-40% unter Markt. Die Stadt stellt Grundstücke bereit. Das funktioniert seit über hundert Jahren.",
    why: {
      title: "Warum braucht Berlin neue Genossenschaften?",
      p1: "Die alten Genossenschaften sind geschlossen. Die meisten großen Berliner Wohnungsbaugenossenschaften nehmen keine neuen Mitglieder auf. Wer nicht in den 90ern dabei war, hat Pech gehabt.",
      p2: "Berlin hat zwanzig Jahre lang für sich geworben: Startup-Hauptstadt, Kreativmetropole, Europastadt. Kommt her, baut eure Unternehmen, bringt euer Talent. Und wenn diese Menschen eine Wohnung suchen? Sorry, die Beamten-Wohnungs-Verein eG ist geschlossen. Versuchs mal auf Immoscout für 18€ pro Quadratmeter.",
      p3: "SPD hatte den Senat jahrzehntelang. CDU hat ihn jetzt. Grüne waren in der Koalition. Jede dieser Parteien hatte die Werkzeuge: städtische Grundstücke, KfW-Programme zu 0,6%, steuerbefreite Genossenschaftsgesetze. Keine hat sie genutzt. Nicht weil es unmöglich ist — weil es keine Priorität war.",
      p4: "Der Berliner Wohnverein ändert das. Du lebst seit 3 Jahren hier? Du baust diese Stadt mit auf? Hier ist deine Wohnung. 499€ im Monat. Nicht weil du 1985 hier geboren wurdest. Weil du jetzt hier lebst und bleibst.",
    },
    fine: "So funktioniert der Ausstieg",
    fineP: "Du ziehst aus. Du gibst deinen Genossenschaftsanteil zum Nominalwert zurück. Fertig. Keine Spekulation möglich — die Wohnung gehört der Genossenschaft, nicht dir. Die Struktur schützt sich selbst.",
    sources: "Quellen: Stadtblick Am Horner Moor (2024), KfW 298 (März 2026, 0.6%), Gutachterausschuss Berlin 2025, ARGE Q4/2024, BBU 2025.",
    voltPolicy: "Wähle Volt: Städtische Grundstücke als Sacheinlage in Wohnverein-Genossenschaften.",
    mo: "Monat",
    joinTitle: "Mehr erfahren",
    joinP: "Volt Berlin tritt bei der Abgeordnetenhauswahl am 20. September 2026 an. Erfahre mehr über unser Programm und wie du Teil dieser Vision werden kannst.",
    joinCta: "Volt Berlin kennenlernen",
    joinUrl: "https://voltdeutschland.org/berlin",
    voltUrl: "https://voltdeutschland.org/berlin",
    joinVolt: "Mitmachen bei Volt Berlin",
    joinVoltUrl: "https://voltdeutschland.org/berlin/mitmachen",
    donate: "Spende an Volt Berlin",
    donateUrl: "https://voltdeutschland.org/berlin/spenden",
    program: "Volt Berlin Programm",
    programUrl: "https://voltdeutschland.org/berlin/programm",
    imprTitle: "Impressum",
    imprBody: "Verantwortlich im Sinne des Presserechts und des Telemediengesetzes (TMG):\n\nVolt Deutschland / Landesverband Berlin\nChoriner Str. 34, 10435 Berlin\n\nKontakt: berlin@voltdeutschland.org\nWebsite: voltdeutschland.org/berlin\n\nDiese Website ist ein Projekt von Volt Berlin zur Abgeordnetenhauswahl 2026. Alle Berechnungen sind Modellrechnungen und stellen keine Finanzberatung dar.",
    datenschutz: "Diese Website speichert keine personenbezogenen Daten. Es werden keine Cookies verwendet. Es findet kein Tracking statt.",
    copy: "© 2026 Volt Berlin · berlin.vision — was möglich ist, wenn jemand es endlich macht",
  },
  en: {
    nav: { about: "How it works", calc: "Calculator", join: "Join", impr: "Impressum" },
    hero: {
      eyebrow: "What's possible when someone finally acts",
      h1: "Your new home.",
      h1b: "€499 per month.",
      h1c: "Everything included.",
      p: "New build at Tempelhof Field. Green views. What's missing is politicians who act in your interest. We are Volt. This is our Berlin Vision.",
      cta: "What does my home cost?",
    },
    how: {
      title: "How the Berlin Wohnverein works",
      steps: [
        { n: "01", t: "Berlin invests the land", d: "The city contributes land as equity into a cooperative (eG). No sale. No gift. A partnership — the city becomes co-owner with ~26% of shares." },
        { n: "02", t: "The cooperative builds at cost", d: "KfW-40 energy standard. 0.6% interest via KfW 298. No developer margin. Construction costs based on reference project Am Horner Moor: €3,000/m², 30% below market." },
        { n: "03", t: "You live there — as long as you want", d: "Permanent dwelling right. No rent increases. No eviction. Monthly fee covers everything: loan, heating, internet, building maintenance." },
        { n: "04", t: "Moving out? Simple.", d: "Return your cooperative share at face value. Done. No speculation possible — the apartment belongs to the eG, not to you." },
      ],
    },
    sub: "Volt Berlin · Wohnverein Model",
    title: "Numbers, Not Ideology",
    desc: "No land cost. No developer margin. No speculation.",
    loc: "Location: Tempelhof Field · Model: Zurich",
    household: "Who is your home for?",
    profiles: [
      { label: "Just me", size: 40, sub: "40 m²", mood: "I got the keys.", grad: ["#fbbf24", "#d97706"], img: "/images/profile-justme.png" },
      { label: "For us", size: 60, sub: "60 m²", mood: "Making it ours.", grad: ["#a78bfa", "#6d28d9"], img: "/images/profile-forus.png" },
      { label: "For the family", size: 80, sub: "80 m²", mood: "Where they grow up.", grad: ["#34d399", "#059669"], img: "/images/profile-family.png" },
    ],
    finish: "What should it look like?",
    finishes: [
      { label: "Shell+", fitout: 0, desc: "No kitchen, basic bath. You do the rest.", icon: "R", grad: ["#78716c", "#57534e"], img: "/images/finish-shell.png" },
      { label: "Berlin Standard", fitout: 8500, desc: "Kitchen, bath, laminate, lighting. Move-in ready.", icon: "B", grad: ["#60a5fa", "#3b82f6"], img: "/images/finish-standard.png" },
      { label: "Fully furnished", fitout: 13000, desc: "Bring your clothes and start living.", icon: "V", grad: ["#f472b6", "#ec4899"], img: "/images/finish-equipped.png" },
    ],
    yourCost: "Your apartment costs",
    howCalc: "How is this calculated?",
    rows: { build: "Construction", bnk: "Ancillary costs", fitout: "Interior fit-out", total: "Total cost", grund: "Land", grst: "Transfer tax / Notary" },
    free: "City contribution (~26% cooperative share)",
    noGrst: "None (cooperative share, not property purchase)",
    refNote: "Construction: reference project Am Horner Moor (KfW-40, 2024). Reduced ancillary costs: architecture donated by Volt, permit costs absorbed by the city. Remaining: insurance, site management, energy consultant.",
    monthly: "Your warm monthly total costs",
    warm: "All-in: monthly fee + heating + internet + building maintenance and reserve",
    loanDetail: "Financing details",
    ek: "Cooperative share (one-time, refundable)",
    kfw298: "KfW 298 via Wohnverein eG",
    bank: "Bank loan (remainder)",
    hausgeld: "Building fees",
    heating: "Heating (KfW-40 new build)",
    internet: "Internet (building contract)",
    home: "New energy-efficient home. No rent increases. No eviction. Your home.",
    vsMarket: "vs. Market Purchase Tempelhof",
    mktLabel: "Market purchase price", wvCostLabel: "Wohnverein cost",
    savedPct: "cheaper",
    mktSource: "Gutachterausschuss Berlin 2025, €6,500/m²",
    poster: ["SPD had the Senate. CDU has it now.", "Greens were in the coalition.", "None of them did it.", "We will."],
    zurich: "The Zurich Model",
    zurichP: "In Zurich, 25% of all rental apartments are cooperative. Cost-based rent — 20-40% below market. The city provides the land. Working for over a hundred years.",
    why: {
      title: "Why does Berlin need new cooperatives?",
      p1: "The old cooperatives are closed. Most large Berlin housing cooperatives don't accept new members. If you weren't here in the 90s, too bad.",
      p2: "Berlin spent twenty years marketing itself: startup capital, creative hub, European city. Come build your company, bring your talent. And when those people need a home? Sorry, the Beamten-Wohnungs-Verein is closed. Try Immoscout at €18 per square meter.",
      p3: "SPD had the Senate for decades. CDU has it now. Greens were in the coalition. Every one of them had the tools: city-owned land, KfW programs at 0.6%, tax-exempt cooperative law. None of them used them. Not because it's impossible — because it wasn't their priority.",
      p4: "The Berliner Wohnverein changes that. You've been here 3 years? You're building this city? Here's your apartment. €499 per month. Not because you were born here in 1985. Because you live here now and you're staying.",
    },
    fine: "How exit works",
    fineP: "You move out. You return your cooperative share at face value. Done. No speculation possible — the apartment belongs to the cooperative, not to you.",
    sources: "Sources: Stadtblick Am Horner Moor (2024), KfW 298 (March 2026, 0.6%), Gutachterausschuss Berlin 2025, ARGE Q4/2024, BBU 2025.",
    voltPolicy: "Vote Volt: City land as equity into housing cooperatives.",
    mo: "month",
    joinTitle: "Learn more",
    joinP: "Volt Berlin is running in the state election on September 20, 2026. Learn more about our program and how you can be part of this vision.",
    joinCta: "Discover Volt Berlin",
    joinUrl: "https://voltdeutschland.org/berlin",
    voltUrl: "https://voltdeutschland.org/berlin",
    joinVolt: "Join Volt Berlin",
    joinVoltUrl: "https://voltdeutschland.org/berlin/mitmachen",
    donate: "Donate to Volt Berlin",
    donateUrl: "https://voltdeutschland.org/berlin/spenden",
    program: "Volt Berlin Program",
    programUrl: "https://voltdeutschland.org/berlin/programm",
    imprTitle: "Impressum",
    imprBody: "Responsible under German press and telemedien law (TMG):\n\nVolt Deutschland / Landesverband Berlin\nChoriner Str. 34, 10435 Berlin\n\nContact: berlin@voltdeutschland.org\nWebsite: voltdeutschland.org/berlin\n\nThis website is a project by Volt Berlin for the 2026 state election. All calculations are illustrative and do not constitute financial advice.",
    datenschutz: "This website does not store personal data. No cookies are used. No tracking takes place.",
    copy: "© 2026 Volt Berlin · berlin.vision — what's possible when someone finally acts",
  },
}

// ─── HELPERS ────────────────────────────────────────────────────────
const fmt = (n: number) => n.toLocaleString("de-DE", { maximumFractionDigits: 0 })
const eur = (n: number) => "€" + fmt(Math.round(n))
const ann = (p: number, r: number, y: number) => {
  if (p <= 0) return 0
  const m = r / 100 / 12,
    n = y * 12
  return (p * (m * Math.pow(1 + m, n))) / (Math.pow(1 + m, n) - 1)
}
const COST = 3000,
  BNK = 350,
  MKT = 6500,
  KFW_MAX = 150000,
  KFW_RATE = 0.6,
  BANK_RATE = 3.8
const HAUSGELD = 2.37,
  HEATING_NEW = 0.37,
  INTERNET = 20
const VOLT_PURPLE = "#502379"
const ACC = "#7c5cfc"

// ─── APP ────────────────────────────────────────────────────────────
export default function BerlinVision() {
  const [lang, setLang] = useState<"de" | "en">("de")
  const [dark, setDark] = useState(true)
  const [pi, setPi] = useState(0)
  const [fi, setFi] = useState(1)
  const [ek, setEk] = useState(40000)
  const [showCost, setShowCost] = useState(false)
  const [showLoan, setShowLoan] = useState(false)
  const [showImpr, setShowImpr] = useState(false)
  const [vw, setVw] = useState(1024)
  useEffect(() => {
    const onResize = () => setVw(window.innerWidth)
    onResize()
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])
  const isPhone = vw < 640
  // image heights: smaller on phone, bigger on laptop; selected card grows so the people are clearly visible
  const profImgH = (sel: boolean) => (isPhone ? (sel ? 130 : 96) : sel ? 230 : 170)
  const finImgH = (sel: boolean) => (isPhone ? (sel ? 100 : 76) : sel ? 180 : 130)
  const t = L[lang]
  const p = t.profiles[pi]
  const f = t.finishes[fi]

  const c = useMemo(() => {
    const build = p.size * COST
    const bnk = p.size * BNK
    const fitout = f.fitout
    const total = build + bnk + fitout
    const need = Math.max(0, total - ek)
    const kfw = Math.min(KFW_MAX, need),
      bank = Math.max(0, need - kfw)
    const moLoan = ann(kfw, KFW_RATE, 25) + ann(bank, BANK_RATE, 25)
    const moHaus = p.size * HAUSGELD,
      moHeat = p.size * HEATING_NEW,
      moNet = INTERNET
    const moTotal = moLoan + moHaus + moHeat + moNet
    const mkt = p.size * MKT,
      mktSave = mkt - total,
      mktPct = (mktSave / mkt) * 100
    return { build, bnk, fitout, total, kfw, bank, moLoan, moHaus, moHeat, moNet, moTotal, mkt, mktSave, mktPct }
  }, [pi, fi, ek, p, f])

  const th: any = dark
    ? { bg: "#06060b", card: "#0e0e16", brd: "#1a1a26", tx: "#e4e2dc", tx2: "#888", tx3: "#555", tx4: "#333", acc: ACC, pos: "#4ade80", posBg: "#0a1f12", posBrd: "#1a4d2a", red: "#f87171", w: "#fff", sl: "#252530" }
    : { bg: "#f4f3ee", card: "#fff", brd: "#ddd8cc", tx: "#1a1a1a", tx2: "#666", tx3: "#aaa", tx4: "#ccc", acc: "#5b3cc4", pos: "#16a34a", posBg: "#f0fdf4", posBrd: "#bbf7d0", red: "#dc2626", w: "#111", sl: "#ccc8bb" }

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div style={{ fontFamily: "var(--font-mono),'JetBrains Mono','SF Mono','Fira Code',monospace", background: th.bg, color: th.tx, minHeight: "100vh" }}>
      {/* ─── NAV ─── */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: th.bg + "ee", backdropFilter: "blur(12px)", borderBottom: "1px solid " + th.brd, padding: "0 16px" }}>
        <div style={{ maxWidth: 780, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", height: 48 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src="/images/volt-logo.png" alt="Volt" style={{ height: 18, width: "auto", display: "block", filter: dark ? "brightness(0) invert(1)" : "none" }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: th.w, letterSpacing: 1 }}>berlin.vision</span>
          </div>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <NavLink onClick={() => scrollTo("how")} th={th}>{t.nav.about}</NavLink>
            <NavLink onClick={() => scrollTo("calc")} th={th}>{t.nav.calc}</NavLink>
            <NavLink onClick={() => scrollTo("join")} th={th}>{t.nav.join}</NavLink>
            <div style={{ display: "flex", gap: 6, marginLeft: 8 }}>
              <Tog a="DE" b="EN" v={lang === "de" ? "a" : "b"} set={() => setLang(lang === "de" ? "en" : "de")} th={th} />
              <Tog a="Hell" b="Dunkel" v={dark ? "b" : "a"} set={() => setDark(!dark)} th={th} />
            </div>
          </div>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section style={{ padding: "80px 16px 60px", textAlign: "center", background: `linear-gradient(180deg,${VOLT_PURPLE}18,${th.bg} 80%)` }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <div style={{ fontSize: 10, letterSpacing: 4, color: ACC, textTransform: "uppercase", marginBottom: 16 }}>{t.hero.eyebrow}</div>
          <h1 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.15, margin: 0, color: th.w }}>
            {t.hero.h1}
            <br />
            <span style={{ color: ACC }}>{t.hero.h1b}</span>
            <br />
            {t.hero.h1c}
          </h1>
          <p style={{ fontSize: 14, color: th.tx2, marginTop: 16, lineHeight: 1.6, maxWidth: 480, marginLeft: "auto", marginRight: "auto" }}>{t.hero.p}</p>
          <button onClick={() => scrollTo("calc")} style={{ marginTop: 24, padding: "12px 28px", background: ACC, color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: 0.5 }}>{t.hero.cta}</button>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="how" style={{ padding: "60px 16px", borderTop: "1px solid " + th.brd }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <Lbl text={t.how.title} th={th} />
          <div style={{ display: "grid", gap: 12 }}>
            {t.how.steps.map((s: any, i: number) => (
              <div key={i} style={{ background: th.card, border: "1px solid " + th.brd, borderRadius: 10, padding: "16px 18px", display: "flex", gap: 14, alignItems: "flex-start" }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: ACC, opacity: 0.4, minWidth: 32 }}>{s.n}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: th.w, marginBottom: 4 }}>{s.t}</div>
                  <div style={{ fontSize: 11, color: th.tx2, lineHeight: 1.6 }}>{s.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY NEW COOPERATIVES ─── */}
      <section style={{ padding: "60px 16px", borderTop: "1px solid " + th.brd }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <Lbl text={t.why.title} th={th} />
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[t.why.p1, t.why.p2, t.why.p3].map((para: string, i: number) => (
              <p key={i} style={{ margin: 0, fontSize: 12, color: th.tx2, lineHeight: 1.7 }}>{para}</p>
            ))}
            <p style={{ margin: 0, fontSize: 13, color: th.acc, lineHeight: 1.7, fontWeight: 600 }}>{t.why.p4}</p>
          </div>
        </div>
      </section>

      {/* ─── CALCULATOR ─── */}
      <section id="calc" style={{ padding: "60px 16px", borderTop: "1px solid " + th.brd }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ marginBottom: 36 }}>
            <div style={{ fontSize: 10, letterSpacing: 4, color: th.acc, textTransform: "uppercase", marginBottom: 6 }}>{t.sub}</div>
            <h2 style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.2, margin: 0, color: th.w }}>{t.title}</h2>
            <p style={{ fontSize: 12, color: th.tx2, marginTop: 6, lineHeight: 1.5 }}>{t.desc}<br />{t.loc}</p>
          </div>

          <Lbl text={t.household} th={th} />
          <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
            {t.profiles.map((pr: any, i: number) => {
              const sel = i === pi
              return (
                <button key={i} onClick={() => { setPi(i); setEk(i === 0 ? 40000 : i === 1 ? 50000 : 60000) }}
                  style={{ flex: 1, padding: 0, border: "2px solid " + (sel ? th.acc : th.brd), borderRadius: 10, cursor: "pointer", fontFamily: "inherit", transition: "all .25s", background: th.card, overflow: "hidden", textAlign: "left" }}>
                  <div style={{ height: profImgH(sel), position: "relative", overflow: "hidden", transition: "height .3s" }}>
                    <img src={pr.img || "/placeholder.svg"} alt={pr.label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: sel ? 1 : 0.55, transition: "opacity .3s, height .3s" }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg," + pr.grad[0] + "33," + pr.grad[1] + "55)", opacity: sel ? 0.35 : 0.6, transition: "opacity .3s" }} />
                  </div>
                  <div style={{ padding: "10px 10px 12px" }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: sel ? th.acc : th.tx }}>{pr.label}</div>
                    <div style={{ fontSize: 10, color: th.tx2, marginTop: 2 }}>{pr.sub}</div>
                    <div style={{ fontSize: 10, color: th.tx3, marginTop: 4, fontStyle: "italic" }}>{pr.mood}</div>
                  </div>
                </button>
              )
            })}
          </div>

          <Lbl text={t.finish} th={th} />
          <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
            {t.finishes.map((fn: any, i: number) => {
              const sel = i === fi
              return (
                <button key={i} onClick={() => setFi(i)}
                  style={{ flex: 1, padding: 0, border: "2px solid " + (sel ? th.acc : th.brd), borderRadius: 10, cursor: "pointer", fontFamily: "inherit", transition: "all .25s", background: th.card, overflow: "hidden", textAlign: "left" }}>
                  <div style={{ height: finImgH(sel), position: "relative", overflow: "hidden", transition: "height .3s" }}>
                    <img src={fn.img || "/placeholder.svg"} alt={fn.label} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: sel ? 1 : 0.5, transition: "opacity .3s" }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg," + fn.grad[0] + "22," + fn.grad[1] + "44)", opacity: sel ? 0.4 : 0.6 }} />
                  </div>
                  <div style={{ padding: "8px 10px 10px" }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: sel ? th.acc : th.tx }}>{fn.label}</div>
                    <div style={{ fontSize: 9, color: th.tx3, marginTop: 3, lineHeight: 1.4 }}>{fn.desc}</div>
                  </div>
                </button>
              )
            })}
          </div>

          <Card th={th}>
            <div style={{ textAlign: "center", padding: "12px 0 8px" }}>
              <div style={{ fontSize: 11, color: th.tx2, textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>{t.yourCost}</div>
              <div style={{ fontSize: 40, fontWeight: 800, color: th.acc, letterSpacing: -1 }}>{eur(c.total)}</div>
              <div style={{ fontSize: 11, color: th.tx3, marginTop: 4 }}>{p.size + " m² · " + f.label}</div>
              <div style={{ fontSize: 10, color: th.acc, marginTop: 10, padding: "4px 10px", display: "inline-block", border: "1px solid " + th.acc + "33", borderRadius: 4 }}>{t.voltPolicy}</div>
            </div>
            <Expand label={t.howCalc} open={showCost} toggle={() => setShowCost(!showCost)} th={th}>
              <R l={t.rows.grund} v={t.free} th={th} />
              <R l={t.rows.build} s={p.size + "m² x " + fmt(COST) + "€"} v={eur(c.build)} th={th} />
              <R l={t.rows.bnk} s={p.size + "m² x " + fmt(BNK) + "€"} v={eur(c.bnk)} th={th} />
              <R l={t.rows.fitout} s={f.label} v={eur(c.fitout)} th={th} />
              <R l={t.rows.grst} v={t.noGrst} th={th} />
              <Hr th={th} />
              <R l={t.rows.total} v={eur(c.total)} b ac th={th} />
              <div style={{ fontSize: 10, color: th.tx3, marginTop: 12, lineHeight: 1.5 }}>{t.refNote}</div>
            </Expand>
          </Card>

          <Card th={th}>
            <div style={{ textAlign: "center", padding: "8px 0" }}>
              <div style={{ fontSize: 11, color: th.tx2, textTransform: "uppercase", letterSpacing: 2, marginBottom: 14 }}>{t.monthly}</div>
              <div style={{ fontSize: 44, fontWeight: 800, color: th.pos }}>{fmt(Math.round(c.moTotal))}€<span style={{ fontSize: 14, color: th.tx2, fontWeight: 400 }}>/{t.mo}</span></div>
              <div style={{ fontSize: 10, color: th.tx3, marginTop: 6 }}>{t.warm}</div>
            </div>
            <div style={{ fontSize: 12, color: th.tx2, textAlign: "center", margin: "14px 0 6px", lineHeight: 1.5, fontStyle: "italic" }}>{t.home}</div>
            <Expand label={t.loanDetail} open={showLoan} toggle={() => setShowLoan(!showLoan)} th={th}>
              <R l={t.ek} v={eur(ek)} th={th} />
              <R l={t.kfw298} s="0,6%, 25J" v={eur(c.kfw)} th={th} />
              {c.bank > 0 && <R l={t.bank} s="3,8%, 25J" v={eur(c.bank)} th={th} />}
              <Hr th={th} />
              <R l={t.hausgeld} s={HAUSGELD + " €/m²"} v={eur(c.moHaus) + "/" + t.mo} th={th} />
              <R l={t.heating} s={HEATING_NEW + " €/m²"} v={eur(c.moHeat) + "/" + t.mo} th={th} />
              <R l={t.internet} s="100 Mbit/s" v={eur(INTERNET) + "/" + t.mo} th={th} />
              <div style={{ marginTop: 14 }}>
                <div style={{ fontSize: 10, color: th.tx3, marginBottom: 6 }}>{t.ek}</div>
                <Slider v={ek} set={setEk} min={0} max={150000} step={5000} format={eur} th={th} />
              </div>
            </Expand>
          </Card>

          <Card th={th}>
            <Lbl text={t.vsMarket} th={th} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 11, color: th.tx2 }}>{t.mktLabel}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: th.red, marginTop: 4 }}>{eur(c.mkt)}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 11, color: th.tx2 }}>{t.wvCostLabel}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: th.pos, marginTop: 4 }}>{eur(c.total)}</div>
              </div>
            </div>
            <div style={{ marginTop: 14, padding: "10px 14px", background: th.posBg, borderRadius: 8, textAlign: "center", fontSize: 13, color: th.pos, fontWeight: 600, border: "1px solid " + th.posBrd }}>
              {c.mktPct.toFixed(0) + "% " + t.savedPct + " · " + eur(c.mktSave)}
            </div>
            <div style={{ fontSize: 9, color: th.tx4, marginTop: 8, textAlign: "center" }}>{t.mktSource}</div>
          </Card>

          <div style={{ background: ACC, borderRadius: 12, padding: "28px 20px", textAlign: "center", marginBottom: 18 }}>
            <div style={{ fontSize: 19, fontWeight: 700, color: "#fff", lineHeight: 1.5 }}>
              {t.poster.map((line: string, i: number) => <span key={i}>{line}<br /></span>)}
            </div>
            <div style={{ marginTop: 12, fontSize: 12, color: "rgba(255,255,255,.65)" }}>
              {p.size + " m² · " + eur(c.total) + " · " + fmt(Math.round(c.moTotal)) + "€/" + t.mo + " warm"}
            </div>
          </div>

          <Card th={th}><Lbl text={t.zurich} th={th} /><p style={{ margin: 0, fontSize: 11, color: th.tx2, lineHeight: 1.7 }}>{t.zurichP}</p></Card>
          <Card th={th}><Lbl text={t.fine} th={th} /><p style={{ margin: 0, fontSize: 11, color: th.tx2, lineHeight: 1.7 }}>{t.fineP}</p></Card>
          <div style={{ fontSize: 9, color: th.tx4, textAlign: "center", lineHeight: 1.6 }}>{t.sources}</div>
        </div>
      </section>

      {/* ─── JOIN / CTA ─── */}
      <section id="join" style={{ padding: "60px 16px", borderTop: "1px solid " + th.brd, background: `linear-gradient(180deg,${th.bg},${VOLT_PURPLE}12)` }}>
        <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: th.w, margin: "0 0 12px" }}>{t.joinTitle}</h2>
          <p style={{ fontSize: 13, color: th.tx2, lineHeight: 1.6, maxWidth: 480, margin: "0 auto 24px" }}>{t.joinP}</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
            <a href={t.joinUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", padding: "12px 32px", background: ACC, color: "#fff", borderRadius: 8, fontSize: 13, fontWeight: 700, textDecoration: "none", fontFamily: "inherit" }}>{t.joinCta}</a>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginTop: 8 }}>
              <FooterLink href={t.joinVoltUrl} th={th}>{t.joinVolt}</FooterLink>
              <FooterLink href={t.donateUrl} th={th}>{t.donate}</FooterLink>
              <FooterLink href={t.programUrl} th={th}>{t.program}</FooterLink>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{ padding: "32px 16px", borderTop: "1px solid " + th.brd, background: th.card }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 20 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <img src="/images/volt-logo.png" alt="Volt" style={{ height: 16, width: "auto", display: "block", filter: dark ? "brightness(0) invert(1)" : "none" }} />
                <span style={{ fontSize: 12, fontWeight: 700, color: th.tx }}>{t.copy}</span>
              </div>
              <div style={{ fontSize: 10, color: th.tx3 }}>{t.datenschutz}</div>
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              <FooterLink href={t.voltUrl} th={th}>Volt Berlin</FooterLink>
              <button onClick={() => setShowImpr(!showImpr)} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 10, color: th.tx3, textDecoration: "underline", padding: 0 }}>{t.nav.impr}</button>
            </div>
          </div>
          {showImpr && (
            <div style={{ marginTop: 16, padding: 16, background: th.bg, borderRadius: 8, border: "1px solid " + th.brd }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: th.tx, marginBottom: 8 }}>{t.imprTitle}</div>
              <pre style={{ margin: 0, fontSize: 10, color: th.tx2, lineHeight: 1.6, whiteSpace: "pre-wrap", fontFamily: "inherit" }}>{t.imprBody}</pre>
            </div>
          )}
        </div>
      </footer>
    </div>
  )
}

// ─── COMPONENTS ─────────────────────────────────────────────────────
function Card({ children, th }: any) {
  return <div style={{ background: th.card, borderRadius: 10, padding: 18, marginBottom: 16, border: "1px solid " + th.brd, transition: "all .3s" }}>{children}</div>
}
function Lbl({ text, th }: any) {
  return <div style={{ fontSize: 10, color: th.tx3, textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>{text}</div>
}
function Hr({ th }: any) {
  return <div style={{ borderTop: "1px solid " + th.brd, margin: "6px 0" }} />
}
function NavLink({ onClick, children, th }: any) {
  return <button onClick={onClick} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 10, color: th.tx2, padding: "4px 0", letterSpacing: 0.5 }}>{children}</button>
}
function FooterLink({ href, children, th }: any) {
  return <a href={href} target="_blank" rel="noopener noreferrer" style={{ fontSize: 10, color: th.tx3, textDecoration: "underline" }}>{children}</a>
}
function R({ l, s, v, b, ac, th }: any) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "4px 0", gap: 8 }}>
      <div style={{ minWidth: 0 }}>
        <span style={{ fontSize: 12, color: b ? th.tx : th.tx2, fontWeight: b ? 600 : 400 }}>{l}</span>
        {s && <span style={{ fontSize: 10, color: th.tx3, marginLeft: 6 }}>{s}</span>}
      </div>
      <span style={{ fontSize: 13, fontWeight: b ? 700 : 500, color: ac ? th.acc : b ? th.w : th.tx, whiteSpace: "nowrap" }}>{v}</span>
    </div>
  )
}
function Expand({ label, open, toggle, children, th }: any) {
  return (
    <div style={{ marginTop: 12 }}>
      <button onClick={toggle} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 11, color: th.acc, padding: "6px 0", display: "flex", alignItems: "center", gap: 6, width: "100%" }}>
        <span style={{ transform: open ? "rotate(90deg)" : "rotate(0)", transition: "transform .2s", fontSize: 8 }}>{">"}</span>{label}
      </button>
      {open && <div style={{ padding: "10px 0 4px", borderTop: "1px solid " + th.brd, marginTop: 6 }}>{children}</div>}
    </div>
  )
}
function Slider({ v, set, min, max, step, format, th }: any) {
  const pct = ((v - min) / (max - min)) * 100
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 11, color: th.tx2 }}>{format(min)}</span>
        <span style={{ fontSize: 12, color: th.w, fontWeight: 600 }}>{format(v)}</span>
        <span style={{ fontSize: 11, color: th.tx2 }}>{format(max)}</span>
      </div>
      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 3, background: th.sl, borderRadius: 2, transform: "translateY(-50%)", pointerEvents: "none" }}>
          <div style={{ width: pct + "%", height: "100%", background: th.acc, borderRadius: 2 }} />
        </div>
        <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(+e.target.value)}
          style={{ width: "100%", appearance: "none", WebkitAppearance: "none", background: "transparent", cursor: "pointer", height: 20, position: "relative", zIndex: 1 }} />
      </div>
    </div>
  )
}
function Tog({ a, b, v, set, th }: any) {
  return (
    <div onClick={set} style={{ display: "inline-flex", cursor: "pointer", borderRadius: 6, border: "1px solid " + th.brd, overflow: "hidden", fontSize: 10, fontFamily: "inherit", letterSpacing: 1 }}>
      <div style={{ padding: "4px 8px", background: v === "a" ? th.acc : "transparent", color: v === "a" ? "#fff" : th.tx2, transition: "all .2s" }}>{a}</div>
      <div style={{ padding: "4px 8px", background: v === "b" ? th.acc : "transparent", color: v === "b" ? "#fff" : th.tx2, transition: "all .2s" }}>{b}</div>
    </div>
  )
}
