import { useEffect, useRef, useState, CSSProperties } from "react"
import { Link } from "react-router-dom"

const CALENDLY = "https://calendly.com/australiaeliteresell/30min"

const T = {
  accent:       "#E85D26",
  accent2:      "#F59B4A",
  card:         "#0A0A0A",
  card2:        "#0F0F0F",
  border:       "rgba(255,255,255,0.06)",
  borderAccent: "rgba(232,93,38,0.25)",
  g:            "#71717A",
}

const INDUSTRIES = [
  { label: "Plumber Lead Generation",     path: "/plumber-lead-generation-sydney" },
  { label: "Electrician Lead Generation", path: "/electrician-lead-generation-sydney" },
  { label: "Builder Lead Generation",     path: "/builder-lead-generation-sydney" },
]

function useBreakpoint() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200)
  useEffect(() => {
    const h = () => setW(window.innerWidth)
    window.addEventListener("resize", h)
    return () => window.removeEventListener("resize", h)
  }, [])
  return { isMobile: w < 640, isTablet: w < 1024 }
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect() } }, { threshold: 0.06 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, vis }
}

function Reveal({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: CSSProperties }) {
  const { ref, vis } = useReveal()
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(24px)", transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}ms`, ...style }}>
      {children}
    </div>
  )
}

function GradText({ children }: { children: React.ReactNode }) {
  return <span style={{ background: `linear-gradient(135deg,${T.accent},${T.accent2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{children}</span>
}

function Tag({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 10, fontWeight: 600, letterSpacing: "4px", textTransform: "uppercase", color: T.accent, marginBottom: 16 }}>
      <span style={{ width: 22, height: 1, background: T.accent, display: "block", flexShrink: 0 }} />
      {label}
    </div>
  )
}

function PrimaryBtn({ label, onClick, fullWidth }: { label: string; onClick: () => void; fullWidth?: boolean }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ padding: "16px 40px", borderRadius: 3, fontSize: 13, fontWeight: 700, fontFamily: "'Instrument Sans',sans-serif", letterSpacing: "1.5px", textTransform: "uppercase", cursor: "pointer", background: `linear-gradient(135deg,${T.accent},${T.accent2})`, color: "#fff", border: "none", boxShadow: hov ? `0 0 70px rgba(232,93,38,0.6)` : `0 0 36px rgba(232,93,38,0.32)`, transform: hov ? "translateY(-2px) scale(1.01)" : "none", transition: "all 0.22s", whiteSpace: "nowrap", width: fullWidth ? "100%" : "auto" }}
    >
      {label}
    </button>
  )
}

function GhostBtn({ label, onClick, fullWidth }: { label: string; onClick: () => void; fullWidth?: boolean }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ padding: "15px 38px", borderRadius: 3, fontSize: 12, fontWeight: 500, fontFamily: "'Instrument Sans',sans-serif", letterSpacing: "1.5px", textTransform: "uppercase", cursor: "pointer", background: "transparent", color: hov ? "#fff" : "rgba(255,255,255,0.55)", border: `1px solid ${hov ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.12)"}`, transition: "all 0.22s", width: fullWidth ? "100%" : "auto" }}
    >
      {label}
    </button>
  )
}

function Check() {
  return (
    <div style={{ width: 22, height: 22, borderRadius: "50%", background: `linear-gradient(135deg,${T.accent},${T.accent2})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <svg width="11" height="11" viewBox="0 0 10 10" fill="none"><path d="M1.5 5L3.5 7L8.5 2" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>
  )
}

export interface TradePageConfig {
  trade: string
  tradePlural: string
  metaTitle: string
  metaDesc: string
  heroHeadline: string
  heroSub: string
  trustLine: string
  problemHeadline: string
  problemIntro: string
  problemCards: { n: string; t: string; d: string }[]
  whatWeDoHeadline: string
  whatWeDoSub: string
  services: { icon: string; title: string; body: string }[]
  resultsStat: string
  resultsStatLabel: string
  resultsBody: string
  benefits: string[]
  processSteps: { n: string; title: string; desc: string }[]
  h2Local: string
  localBody: string
  suburbs: string[]
  ctaHeadline: string
  ctaSub: string
  canonicalPath: string
}

export default function TradePage({ cfg }: { cfg: TradePageConfig }) {
  const { isMobile, isTablet } = useBreakpoint()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [indOpen, setIndOpen] = useState(false)

  const openCalendly = () => window.open(CALENDLY, "_blank", "noopener,noreferrer")

  useEffect(() => {
    document.title = cfg.metaTitle
    const d = document.querySelector('meta[name="description"]')
    if (d) d.setAttribute("content", cfg.metaDesc)
    const c = document.querySelector('link[rel="canonical"]')
    if (c) c.setAttribute("href", `https://momentumgroupmarketing.com${cfg.canonicalPath}`)
    window.scrollTo(0, 0)
  }, [cfg])

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", h)
    return () => window.removeEventListener("scroll", h)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setMenuOpen(false)
  }

  const navLinks = [
    { label: "Services", id: "services" },
    { label: "Results", id: "results" },
    { label: "Process", id: "process" },
    { label: "Contact", id: "contact" },
  ]

  return (
    <div style={{ background: "#000", color: "#fff", fontFamily: "'Instrument Sans',sans-serif", overflowX: "hidden", minHeight: "100vh" }}>
      <div style={{ position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none", backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`, opacity: 0.6 }} />

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 500, background: scrolled || menuOpen ? "rgba(0,0,0,0.97)" : "transparent", backdropFilter: scrolled || menuOpen ? "blur(20px) saturate(1.8)" : "none", WebkitBackdropFilter: scrolled || menuOpen ? "blur(20px) saturate(1.8)" : "none", borderBottom: `1px solid ${scrolled || menuOpen ? T.border : "transparent"}`, transition: "background 0.4s,border-color 0.4s" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: isMobile ? "16px 20px" : scrolled ? "16px 40px" : "26px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", transition: "padding 0.4s" }}>
          <Link to="/" style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, letterSpacing: 4, background: `linear-gradient(120deg,#fff 30%,${T.accent} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", textDecoration: "none" }}>MGM</Link>

          {!isMobile && !isTablet && (
            <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
              {navLinks.map(l => (
                <button key={l.label} onClick={() => scrollTo(l.id)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontSize: 12, fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase", fontFamily: "'Instrument Sans',sans-serif", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}
                >{l.label}</button>
              ))}
              <div style={{ position: "relative" }} onMouseEnter={() => setIndOpen(true)} onMouseLeave={() => setIndOpen(false)}>
                <button style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontSize: 12, fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase", fontFamily: "'Instrument Sans',sans-serif", display: "flex", alignItems: "center", gap: 5 }}>
                  Who We Help <span style={{ fontSize: 8, opacity: 0.5 }}>▼</span>
                </button>
                {indOpen && (
                  <div style={{ position: "absolute", top: "calc(100% + 10px)", left: 0, background: "rgba(5,5,5,0.98)", border: `1px solid ${T.border}`, borderRadius: 4, padding: "8px 0", minWidth: 260, backdropFilter: "blur(20px)", zIndex: 600 }}>
                    {INDUSTRIES.map(i => (
                      <Link key={i.path} to={i.path} style={{ display: "block", padding: "10px 20px", fontSize: 12, color: "rgba(255,255,255,0.5)", textDecoration: "none", fontFamily: "'Instrument Sans',sans-serif", transition: "color 0.2s,background 0.2s" }}
                        onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.03)" }}
                        onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.5)"; (e.currentTarget as HTMLAnchorElement).style.background = "transparent" }}
                      >{i.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {!isMobile && <PrimaryBtn label="Book Free Call →" onClick={openCalendly} />}
            {(isMobile || isTablet) && (
              <button onClick={() => setMenuOpen(o => !o)} style={{ background: "none", border: `1px solid ${T.border}`, borderRadius: 4, padding: "8px 10px", cursor: "pointer", color: "#fff", display: "flex", flexDirection: "column", gap: 5 }}>
                {[0, 1, 2].map(i => (
                  <span key={i} style={{ display: "block", width: 22, height: 1.5, background: menuOpen && i !== 1 ? T.accent : menuOpen && i === 1 ? "transparent" : "rgba(255,255,255,0.6)", transition: "0.3s", transform: menuOpen && i === 0 ? "rotate(45deg) translateY(6.5px)" : menuOpen && i === 2 ? "rotate(-45deg) translateY(-6.5px)" : "none", opacity: menuOpen && i === 1 ? 0 : 1 }} />
                ))}
              </button>
            )}
          </div>
        </div>

        {(isMobile || isTablet) && menuOpen && (
          <div style={{ borderTop: `1px solid ${T.border}`, padding: "20px", display: "flex", flexDirection: "column", gap: 2 }}>
            {navLinks.map(l => (
              <button key={l.label} onClick={() => scrollTo(l.id)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.6)", cursor: "pointer", fontSize: 13, fontWeight: 500, letterSpacing: "2px", textTransform: "uppercase", fontFamily: "'Instrument Sans',sans-serif", textAlign: "left", padding: "13px 0", borderBottom: `1px solid ${T.border}` }}>{l.label}</button>
            ))}
            <div style={{ padding: "12px 0", borderBottom: `1px solid ${T.border}` }}>
              <div style={{ fontSize: 10, color: T.accent, letterSpacing: "3px", textTransform: "uppercase", marginBottom: 10 }}>Who We Help</div>
              {INDUSTRIES.map(i => <Link key={i.path} to={i.path} onClick={() => setMenuOpen(false)} style={{ display: "block", fontSize: 12, color: "rgba(255,255,255,0.5)", textDecoration: "none", padding: "8px 0" }}>{i.label}</Link>)}
            </div>
            <div style={{ paddingTop: 16 }}>
              <PrimaryBtn label="Book Free Call →" onClick={() => { openCalendly(); setMenuOpen(false) }} fullWidth />
            </div>
          </div>
        )}
      </nav>

      <main>
        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section aria-label="Hero" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: isMobile ? "140px 20px 80px" : "180px 40px 100px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 90% 70% at 50% -10%,rgba(232,93,38,0.16) 0%,transparent 65%),radial-gradient(ellipse 50% 40% at 85% 85%,rgba(245,155,74,0.07) 0%,transparent 60%)`, zIndex: 0 }} />
          <div style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none", backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.02) 1px,transparent 1px)", backgroundSize: "80px 80px", maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%,black 30%,transparent 100%)", WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%,black 30%,transparent 100%)" }} />

          <div style={{ position: "relative", zIndex: 2, maxWidth: 1060, width: "100%" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, border: `1px solid ${T.borderAccent}`, background: "rgba(232,93,38,0.07)", borderRadius: 2, padding: "8px 18px", fontSize: 11, fontWeight: 500, letterSpacing: 3, textTransform: "uppercase", color: T.accent, marginBottom: isMobile ? 28 : 44, opacity: 0, animation: "mgm-fadeIn 0.6s ease 0.2s forwards" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: T.accent, display: "inline-block", animation: "mgm-blink 2s infinite" }} />
              {cfg.trade} Marketing — Australia
            </div>

            <h1 style={{ margin: "0 0 28px", fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(38px,7.5vw,106px)", lineHeight: 0.9, letterSpacing: isMobile ? 1 : 3, opacity: 0, animation: "mgm-slideUp 1s cubic-bezier(0.16,1,0.3,1) 0.25s forwards" }}>
              {cfg.heroHeadline}
            </h1>

            <p style={{ fontSize: "clamp(15px,1.7vw,18px)", color: "rgba(255,255,255,0.52)", maxWidth: 580, margin: "0 auto 14px", lineHeight: 1.85, fontWeight: 300, opacity: 0, animation: "mgm-fadeIn 0.7s ease 0.6s forwards" }}>
              {cfg.heroSub}
            </p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.26)", maxWidth: 480, margin: "0 auto 44px", lineHeight: 1.8, fontWeight: 300, opacity: 0, animation: "mgm-fadeIn 0.7s ease 0.72s forwards" }}>
              {cfg.trustLine}
            </p>

            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", opacity: 0, animation: "mgm-fadeIn 0.7s ease 0.84s forwards" }}>
              <PrimaryBtn label="Book Free Strategy Call →" onClick={openCalendly} fullWidth={isMobile} />
              <GhostBtn label="See How It Works ↓" onClick={() => scrollTo("process")} fullWidth={isMobile} />
            </div>

            <div style={{ display: "flex", gap: isMobile ? 28 : 48, justifyContent: "center", marginTop: 56, opacity: 0, animation: "mgm-fadeIn 0.7s ease 1s forwards", flexWrap: "wrap" }}>
              {[{ n: "312+", l: "Calls/Month" }, { n: "6x", l: "Avg. Lead Increase" }, { n: "50+", l: "Tradies Scaled" }, { n: "14 Days", l: "Avg. Launch" }].map(s => (
                <div key={s.l} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: isMobile ? 28 : 34, letterSpacing: 2, background: `linear-gradient(135deg,${T.accent},${T.accent2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{s.n}</div>
                  <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", letterSpacing: "2px", textTransform: "uppercase", marginTop: 2 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROBLEM ──────────────────────────────────────────────── */}
        <section style={{ padding: isMobile ? "80px 20px" : "110px 40px", background: "#040404" }}>
          <div style={{ maxWidth: 1000, margin: "0 auto" }}>
            <Reveal>
              <Tag label="The Problem" />
              <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(28px,4.5vw,60px)", letterSpacing: 2, lineHeight: 0.92, marginBottom: 20 }}>
                {cfg.problemHeadline}
              </h2>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.44)", lineHeight: 1.9, fontWeight: 300, maxWidth: 720, marginBottom: 52 }}>
                {cfg.problemIntro}
              </p>
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)", gap: 1, background: T.border, borderRadius: 6, overflow: "hidden" }}>
                {cfg.problemCards.map(item => (
                  <div key={item.n} style={{ background: T.card, padding: isMobile ? "32px 24px" : "40px 32px" }}>
                    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 11, letterSpacing: 3, color: "rgba(232,93,38,0.35)", marginBottom: 14 }}>{item.n}</div>
                    <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, letterSpacing: 1, margin: "0 0 10px" }}>{item.t}</h3>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.38)", lineHeight: 1.85, fontWeight: 300, margin: 0 }}>{item.d}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── WHAT WE DO ───────────────────────────────────────────── */}
        <section id="services" style={{ padding: isMobile ? "80px 20px" : "120px 40px" }}>
          <div style={{ maxWidth: 1160, margin: "0 auto" }}>
            <Reveal>
              <div style={{ maxWidth: 680, marginBottom: isMobile ? 48 : 64 }}>
                <Tag label="What We Do" />
                <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(30px,4.5vw,64px)", letterSpacing: 2, lineHeight: 0.92, marginBottom: 18 }}>
                  {cfg.whatWeDoHeadline}
                </h2>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.42)", lineHeight: 1.9, fontWeight: 300 }}>
                  {cfg.whatWeDoSub}
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : isTablet ? "1fr 1fr" : "repeat(3,1fr)", gap: 1, background: T.border, borderRadius: 6, overflow: "hidden" }}>
                {cfg.services.map((s, i) => (
                  <ServiceCard key={i} icon={s.icon} title={s.title} body={s.body} />
                ))}
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div style={{ marginTop: 40, textAlign: "center" }}>
                <PrimaryBtn label="Get A Free Marketing Audit →" onClick={openCalendly} fullWidth={isMobile} />
                <p style={{ fontSize: 12, color: "rgba(255,255,255,0.22)", marginTop: 14, letterSpacing: 1 }}>Free strategy call · No obligation · We'll show you exactly what's costing you jobs</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── RESULTS ──────────────────────────────────────────────── */}
        <section id="results" style={{ padding: isMobile ? "80px 20px" : "120px 40px", background: "#040404" }}>
          <div style={{ maxWidth: 1160, margin: "0 auto" }}>
            <div style={{ display: "flex", gap: isMobile ? 52 : 80, flexDirection: isMobile ? "column" : "row", alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                <Reveal>
                  <Tag label="What You Get" />
                  <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(30px,4.5vw,62px)", letterSpacing: 2, lineHeight: 0.92, marginBottom: 32 }}>
                    More Jobs.<br />Less Chasing.
                  </h2>
                  <div>
                    {cfg.benefits.map(b => (
                      <div key={b} style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "14px 0", borderBottom: `1px solid ${T.border}` }}>
                        <Check />
                        <span style={{ fontSize: 15, color: "rgba(255,255,255,0.7)", fontWeight: 400, lineHeight: 1.55 }}>{b}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: 40 }}>
                    <PrimaryBtn label="Start Getting More Jobs →" onClick={openCalendly} fullWidth={isMobile} />
                  </div>
                </Reveal>
              </div>

              <div style={{ flex: "0 0 auto", width: isMobile ? "100%" : "44%" }}>
                <Reveal delay={120}>
                  <div style={{ background: `linear-gradient(140deg,rgba(232,93,38,0.11),rgba(245,155,74,0.04))`, border: `1px solid ${T.borderAccent}`, borderRadius: 8, padding: isMobile ? "40px 28px" : "52px 44px" }}>
                    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(64px,9vw,112px)", letterSpacing: 2, background: `linear-gradient(135deg,${T.accent},${T.accent2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", lineHeight: 0.9, marginBottom: 12 }}>{cfg.resultsStat}</div>
                    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, letterSpacing: 1, marginBottom: 14 }}>{cfg.resultsStatLabel}</div>
                    <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.85, fontWeight: 300, margin: "0 0 32px" }}>
                      {cfg.resultsBody}
                    </p>
                    <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
                      {[{ n: "312+", l: "Calls/Month" }, { n: "50+", l: "Tradies Scaled" }, { n: "14 Days", l: "Avg. Launch" }].map(s => (
                        <div key={s.l}>
                          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 30, letterSpacing: 2, color: "#fff" }}>{s.n}</div>
                          <div style={{ fontSize: 10, color: T.g, letterSpacing: "2px", textTransform: "uppercase" }}>{s.l}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ marginTop: 20, background: T.card, border: `1px solid ${T.border}`, borderRadius: 6, padding: "24px 28px" }}>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 10 }}>What Happens On Your Free Call</div>
                    {["We audit your current online presence", "We identify exactly where you're losing jobs", "We show you a custom growth plan — no fluff", "You decide if you want to work together"].map(t => (
                      <div key={t} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: `1px solid ${T.border}` }}>
                        <span style={{ width: 5, height: 5, borderRadius: "50%", background: T.accent, flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.55)" }}>{t}</span>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ── PROCESS ──────────────────────────────────────────────── */}
        <section id="process" style={{ padding: isMobile ? "80px 20px" : "120px 40px" }}>
          <div style={{ maxWidth: 1160, margin: "0 auto" }}>
            <Reveal>
              <Tag label="How It Works" />
              <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(30px,4.5vw,64px)", letterSpacing: 2, lineHeight: 0.92, marginBottom: 52 }}>
                From Invisible<br />To <GradText>Booked Out</GradText>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)", gap: 1, background: T.border, borderRadius: 6, overflow: "hidden" }}>
                {cfg.processSteps.map((step, i) => <ProcessCard key={i} n={step.n} title={step.title} desc={step.desc} />)}
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div style={{ marginTop: 40, textAlign: "center" }}>
                <PrimaryBtn label="Start The Process Today →" onClick={openCalendly} fullWidth={isMobile} />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── LOCAL SEO ────────────────────────────────────────────── */}
        <section style={{ padding: isMobile ? "80px 20px" : "110px 40px", background: "#040404" }}>
          <div style={{ maxWidth: 960, margin: "0 auto" }}>
            <Reveal>
              <Tag label="Serving All Of Australia" />
              <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(28px,4vw,58px)", letterSpacing: 2, lineHeight: 0.92, marginBottom: 20 }}>
                {cfg.h2Local}
              </h2>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", lineHeight: 1.9, fontWeight: 300, marginBottom: 36, maxWidth: 680 }}>
                {cfg.localBody}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 44 }}>
                {cfg.suburbs.map(s => (
                  <span key={s} style={{ padding: "6px 14px", border: `1px solid ${T.border}`, borderRadius: 2, fontSize: 12, color: "rgba(255,255,255,0.35)", letterSpacing: 1 }}>{s}</span>
                ))}
              </div>
              <PrimaryBtn label="Get More Jobs Australia-Wide →" onClick={openCalendly} fullWidth={isMobile} />
            </Reveal>
          </div>
        </section>

        {/* ── FINAL CTA ────────────────────────────────────────────── */}
        <section id="contact" style={{ padding: isMobile ? "60px 20px 80px" : "80px 40px 100px" }}>
          <div style={{ maxWidth: 1160, margin: "0 auto", background: `linear-gradient(135deg,rgba(232,93,38,0.13),rgba(245,155,74,0.04))`, border: `1px solid ${T.borderAccent}`, borderRadius: 8, padding: isMobile ? "64px 24px" : "112px 60px", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle,rgba(232,93,38,0.11),transparent 70%)", top: "50%", left: "50%", transform: "translate(-50%,-50%)", pointerEvents: "none" }} />
            <Reveal>
              <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(28px,5.5vw,76px)", letterSpacing: 3, lineHeight: 0.92, marginBottom: 20, position: "relative", zIndex: 1 }}>
                {cfg.ctaHeadline.split("\\n").map((line, i) => <span key={i}>{i > 0 && <br />}{line}</span>)}
              </h2>
              <p style={{ fontSize: isMobile ? 15 : 16, color: "rgba(255,255,255,0.38)", fontWeight: 300, maxWidth: 520, margin: "0 auto 48px", lineHeight: 1.85, position: "relative", zIndex: 1 }}>
                {cfg.ctaSub}
              </p>
              <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                <PrimaryBtn label="Book Your Free Strategy Call →" onClick={openCalendly} fullWidth={isMobile} />
                <p style={{ fontSize: 11, color: "rgba(255,255,255,0.22)", letterSpacing: 2, textTransform: "uppercase" }}>100% Free · No Lock-In · Australia-Wide · Results Or Your Money Back</p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${T.border}`, padding: isMobile ? "40px 20px" : "52px 40px" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", display: "flex", justifyContent: isMobile ? "center" : "space-between", alignItems: isMobile ? "center" : "flex-start", flexWrap: "wrap", gap: 28, flexDirection: isMobile ? "column" : "row", textAlign: isMobile ? "center" : "left" }}>
          <div>
            <Link to="/" style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, letterSpacing: 4, background: `linear-gradient(120deg,#fff 30%,${T.accent} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", textDecoration: "none", display: "block", marginBottom: 6 }}>MGM</Link>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", letterSpacing: 1 }}>Tradie Marketing Agency — Australia-Wide</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: isMobile ? "center" : "flex-start" }}>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", letterSpacing: "3px", textTransform: "uppercase", marginBottom: 4 }}>Industries</div>
            {INDUSTRIES.map(i => <Link key={i.path} to={i.path} style={{ color: "rgba(255,255,255,0.35)", textDecoration: "none", fontSize: 12, transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
            >{i.label}</Link>)}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: isMobile ? "center" : "flex-start" }}>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", letterSpacing: "3px", textTransform: "uppercase", marginBottom: 4 }}>Locations</div>
            {[
              { label: "Sydney", path: "/plumber-lead-generation-sydney" },
              { label: "Melbourne", path: "/plumber-lead-generation-melbourne" },
              { label: "Brisbane", path: "/plumber-lead-generation-brisbane" },
              { label: "Perth", path: "/plumber-lead-generation-perth" },
            ].map(l => <Link key={l.path} to={l.path} style={{ color: "rgba(255,255,255,0.35)", textDecoration: "none", fontSize: 12, transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
            >{l.label}</Link>)}
          </div>
          <div>
            <button onClick={openCalendly} style={{ background: `linear-gradient(135deg,${T.accent},${T.accent2})`, border: "none", borderRadius: 3, padding: "12px 28px", fontSize: 11, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "#fff", cursor: "pointer", fontFamily: "'Instrument Sans',sans-serif" }}>
              Book Free Call →
            </button>
          </div>
        </div>
        <div style={{ maxWidth: 1160, margin: "24px auto 0", paddingTop: 20, borderTop: `1px solid ${T.border}`, display: "flex", justifyContent: isMobile ? "center" : "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, flexDirection: isMobile ? "column" : "row" }}>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.14)", letterSpacing: 1, margin: 0 }}>© 2026 Momentum Group Marketing</p>
          <div style={{ display: "flex", gap: 20 }}>
            {[
              { label: "Privacy", href: "/privacy" },
              { label: "Terms", href: "/terms" },
            ].map(l => <a key={l.label} href={l.href} style={{ color: "rgba(255,255,255,0.2)", textDecoration: "none", fontSize: 11 }}>{l.label}</a>)}
          </div>
        </div>
      </footer>
    </div>
  )
}

function ServiceCard({ icon, title, body }: { icon: string; title: string; body: string }) {
  const [hov, setHov] = useState(false)
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ background: hov ? T.card2 : T.card, padding: "44px 36px", transition: "background 0.3s", position: "relative", overflow: "hidden" }}>
      {hov && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${T.accent},${T.accent2})` }} />}
      <div style={{ fontSize: 32, marginBottom: 20 }} aria-hidden="true">{icon}</div>
      <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, letterSpacing: 1, margin: "0 0 12px" }}>{title}</h3>
      <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.85, fontWeight: 300, margin: 0 }}>{body}</p>
    </div>
  )
}

function ProcessCard({ n, title, desc }: { n: string; title: string; desc: string }) {
  const [hov, setHov] = useState(false)
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ background: hov ? T.card2 : T.card, padding: "48px 36px", transition: "background 0.3s", position: "relative", overflow: "hidden" }}>
      {hov && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${T.accent},${T.accent2})` }} />}
      <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 88, letterSpacing: 2, color: "rgba(232,93,38,0.06)", lineHeight: 1, marginBottom: 16 }}>{n}</div>
      <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, letterSpacing: 1, margin: "0 0 12px" }}>{title}</h3>
      <p style={{ fontSize: 13, color: "rgba(255,255,255,0.38)", lineHeight: 1.9, fontWeight: 300, margin: 0 }}>{desc}</p>
    </div>
  )
}
