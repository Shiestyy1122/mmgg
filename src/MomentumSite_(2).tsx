import { useEffect, useRef, useState, CSSProperties, FormEvent } from "react"
import { Link } from "react-router-dom"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)

const T = {
  accent:      "#E85D26",
  accent2:     "#F59B4A",
  blue:        "#0891B2",
  card:        "#0A0A0A",
  card2:       "#0F0F0F",
  border:      "rgba(255,255,255,0.06)",
  borderAccent:"rgba(232,93,38,0.25)",
  g:           "#71717A",
}

function useBreakpoint() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200)
  useEffect(() => {
    const handler = () => setW(window.innerWidth)
    window.addEventListener("resize", handler)
    return () => window.removeEventListener("resize", handler)
  }, [])
  return { isMobile: w < 640, isTablet: w < 1024, w }
}

function GlobalSetup() {
  useEffect(() => {
    if (!document.getElementById("mgm-fonts")) {
      const link = document.createElement("link")
      link.id   = "mgm-fonts"
      link.rel  = "stylesheet"
      link.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Instrument+Sans:wght@300;400;500;600&display=swap"
      document.head.appendChild(link)
    }
    if (!document.getElementById("mgm-kf")) {
      const s = document.createElement("style")
      s.id = "mgm-kf"
      s.textContent = `
        @keyframes mgm-slideUp { from{opacity:0;transform:translateY(60px)} to{opacity:1;transform:translateY(0)} }
        @keyframes mgm-fadeIn  { from{opacity:0} to{opacity:1} }
        @keyframes mgm-blink   { 0%,100%{opacity:1} 50%{opacity:0.15} }
        @keyframes mgm-marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: rgba(232,93,38,0.4); border-radius: 2px; }
        .mgm-input::placeholder { color: rgba(255,255,255,0.22); }
        .mgm-input:focus { outline: none; border-color: rgba(232,93,38,0.5) !important; background: rgba(255,255,255,0.04) !important; }
        .mgm-select option { background: #111; color: #fff; }
      `
      document.head.appendChild(s)
    }
  }, [])
  return null
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect() } }, { threshold: 0.08 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, vis }
}

function Reveal({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: CSSProperties }) {
  const { ref, vis } = useReveal()
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(28px)", transition: `opacity 0.85s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.85s cubic-bezier(0.16,1,0.3,1) ${delay}ms`, ...style }}>
      {children}
    </div>
  )
}

function GradText({ children }: { children: React.ReactNode }) {
  return <span style={{ background: `linear-gradient(135deg,${T.accent},${T.accent2})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>{children}</span>
}

function Tag({ label }: { label: string }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:12, fontSize:10, fontWeight:600, letterSpacing:"4px", textTransform:"uppercase", color:T.accent, marginBottom:18 }}>
      <span style={{ width:24, height:1, background:T.accent, display:"block", flexShrink:0 }} />{label}
    </div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <Reveal>
      <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(36px,5.5vw,76px)", letterSpacing:2, lineHeight:0.92, margin:"0 0 24px" }}>{children}</h2>
    </Reveal>
  )
}

function CTABtn({ label, onClick, fullWidth, type = "button" }: { label: string; onClick?: () => void; fullWidth?: boolean; type?: "button" | "submit" }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      type={type}
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ padding:"15px 38px", borderRadius:3, fontSize:12, fontWeight:600, fontFamily:"'Instrument Sans',sans-serif", letterSpacing:2, textTransform:"uppercase", cursor:"pointer", background:`linear-gradient(135deg,${T.accent},${T.accent2})`, color:"#fff", border:"none", boxShadow: hov ? `0 0 60px rgba(232,93,38,0.55)` : `0 0 32px rgba(232,93,38,0.3)`, transform: hov ? "translateY(-2px)" : "none", transition:"all 0.25s", whiteSpace:"nowrap", width: fullWidth ? "100%" : "auto" }}
    >
      {label}
    </button>
  )
}

const INDUSTRIES = [
  { label:"Plumber Lead Generation Australia",     path:"/plumber-lead-generation-sydney" },
  { label:"Electrician Lead Generation Australia", path:"/electrician-lead-generation-sydney" },
  { label:"Builder Lead Generation Australia",     path:"/builder-lead-generation-sydney" },
]

// ─── NAV ────────────────────────────────────────────────────────────────────
function Nav({ scrolled }: { scrolled: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [indOpen, setIndOpen] = useState(false)
  const [mobileIndOpen, setMobileIndOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { isMobile, isTablet } = useBreakpoint()

  const navLinks = ["Services","Results","Process","Contact"]

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const openInd = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setIndOpen(true)
  }
  const closeInd = () => {
    closeTimer.current = setTimeout(() => setIndOpen(false), 120)
  }

  return (
    <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:500, background: scrolled || menuOpen ? "rgba(0,0,0,0.96)" : "transparent", backdropFilter: scrolled || menuOpen ? "blur(20px) saturate(1.8)" : "none", WebkitBackdropFilter: scrolled || menuOpen ? "blur(20px) saturate(1.8)" : "none", borderBottom: `1px solid ${scrolled || menuOpen ? T.border : "transparent"}`, transition:"background 0.4s,border-color 0.4s" }}>
      <div style={{ maxWidth:1160, margin:"0 auto", padding: isMobile ? "16px 20px" : scrolled ? "16px 40px" : "28px 40px", display:"flex", alignItems:"center", justifyContent:"space-between", transition:"padding 0.4s" }}>
        <Link to="/" style={{ textDecoration:"none" }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:26, letterSpacing:4, background:`linear-gradient(120deg,#fff 30%,${T.accent} 100%)`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>MGM</div>
        </Link>

        {!isMobile && !isTablet && (
          <div style={{ display:"flex", gap:36, alignItems:"center" }}>
            {navLinks.map(l => (
              <button key={l} onClick={() => scrollTo(l)} style={{ background:"none", border:"none", color:"rgba(255,255,255,0.4)", cursor:"pointer", fontSize:12, fontWeight:500, letterSpacing:"1.5px", textTransform:"uppercase", fontFamily:"'Instrument Sans',sans-serif" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}
              >{l}</button>
            ))}
            <div style={{ position:"relative" }} onMouseEnter={openInd} onMouseLeave={closeInd}>
              <button style={{ background:"none", border:"none", color:"rgba(255,255,255,0.4)", cursor:"pointer", fontSize:12, fontWeight:500, letterSpacing:"1.5px", textTransform:"uppercase", fontFamily:"'Instrument Sans',sans-serif", display:"flex", alignItems:"center", gap:5, padding:"8px 0" }}>
                Who We Help <span style={{ fontSize:8, opacity:0.5 }}>▼</span>
              </button>
              <div style={{ position:"absolute", top:"100%", left:0, paddingTop:8, minWidth:290, zIndex:600, pointerEvents: indOpen ? "auto" : "none" }} onMouseEnter={openInd} onMouseLeave={closeInd}>
                <div style={{ background:"rgba(0,0,0,0.97)", border:`1px solid ${T.border}`, borderRadius:4, padding:"8px 0", backdropFilter:"blur(20px)", opacity: indOpen ? 1 : 0, transform: indOpen ? "translateY(0)" : "translateY(-6px)", transition:"opacity 0.18s,transform 0.18s", pointerEvents: indOpen ? "auto" : "none" }}>
                  {INDUSTRIES.map(i => (
                    <Link key={i.path} to={i.path} onClick={() => setIndOpen(false)} style={{ display:"block", padding:"10px 20px", fontSize:12, color:"rgba(255,255,255,0.5)", textDecoration:"none", letterSpacing:"0.5px", fontFamily:"'Instrument Sans',sans-serif", transition:"color 0.2s,background 0.2s" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.03)" }}
                      onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.5)"; (e.currentTarget as HTMLAnchorElement).style.background = "transparent" }}
                    >{i.label}</Link>
                  ))}
                </div>
              </div>
            </div>
            <a href="tel:+61414809941" style={{ display:"flex", alignItems:"center", gap:8, textDecoration:"none", fontSize:13, fontWeight:600, fontFamily:"'Instrument Sans',sans-serif", letterSpacing:"0.5px", color:"#fff", borderLeft:`1px solid ${T.border}`, paddingLeft:28, marginLeft:4 }}>
              <span style={{ width:28, height:28, borderRadius:"50%", background:`linear-gradient(135deg,${T.accent},${T.accent2})`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6 6l.94-.94a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </span>
              <span style={{ background:`linear-gradient(135deg,#fff,${T.accent2})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>+61 414 809 941</span>
            </a>
          </div>
        )}

        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          {!isMobile && !isTablet && (
            <CTABtn label="Get More Jobs →" onClick={() => scrollTo('contact')} />
          )}
          {(isMobile || isTablet) && (
            <>
              <a href="tel:+61414809941" style={{ display:"flex", alignItems:"center", gap:6, textDecoration:"none", fontSize:12, fontWeight:600, color:T.accent, fontFamily:"'Instrument Sans',sans-serif" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={T.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6 6l.94-.94a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                {!isMobile && "+61 414 809 941"}
              </a>
              <button onClick={() => setMenuOpen(o => !o)} style={{ background:"none", border:`1px solid ${T.border}`, borderRadius:4, padding:"8px 10px", cursor:"pointer", color:"#fff", display:"flex", flexDirection:"column", gap:5 }}>
                <span style={{ display:"block", width:22, height:1.5, background: menuOpen ? T.accent : "rgba(255,255,255,0.6)", transition:"0.3s", transform: menuOpen ? "rotate(45deg) translateY(6.5px)" : "none" }} />
                <span style={{ display:"block", width:22, height:1.5, background: menuOpen ? "transparent" : "rgba(255,255,255,0.6)", transition:"0.3s", opacity: menuOpen ? 0 : 1 }} />
                <span style={{ display:"block", width:22, height:1.5, background: menuOpen ? T.accent : "rgba(255,255,255,0.6)", transition:"0.3s", transform: menuOpen ? "rotate(-45deg) translateY(-6.5px)" : "none" }} />
              </button>
            </>
          )}
        </div>
      </div>

      {(isMobile || isTablet) && menuOpen && (
        <div style={{ borderTop:`1px solid ${T.border}`, padding:"20px", display:"flex", flexDirection:"column", gap:4 }}>
          {navLinks.map(l => (
            <button key={l} onClick={() => scrollTo(l)} style={{ background:"none", border:"none", color:"rgba(255,255,255,0.6)", cursor:"pointer", fontSize:13, fontWeight:500, letterSpacing:"2px", textTransform:"uppercase", fontFamily:"'Instrument Sans',sans-serif", textAlign:"left", padding:"12px 0", borderBottom:`1px solid ${T.border}` }}>{l}</button>
          ))}
          <div style={{ borderBottom:`1px solid ${T.border}` }}>
            <button onClick={() => setMobileIndOpen(o => !o)} style={{ background:"none", border:"none", color:T.accent, cursor:"pointer", fontSize:10, letterSpacing:"3px", textTransform:"uppercase", fontFamily:"'Instrument Sans',sans-serif", textAlign:"left", padding:"12px 0", width:"100%", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              Who We Help
              <span style={{ fontSize:9, transition:"0.3s", transform: mobileIndOpen ? "rotate(180deg)" : "none", display:"inline-block" }}>▼</span>
            </button>
            {mobileIndOpen && (
              <div style={{ paddingBottom:8 }}>
                {INDUSTRIES.map(i => (
                  <Link key={i.path} to={i.path} onClick={() => setMenuOpen(false)} style={{ display:"block", fontSize:12, color:"rgba(255,255,255,0.5)", textDecoration:"none", padding:"8px 12px", letterSpacing:"0.5px", fontFamily:"'Instrument Sans',sans-serif" }}>{i.label}</Link>
                ))}
              </div>
            )}
          </div>
          <div style={{ padding:"12px 0", borderBottom:`1px solid ${T.border}` }}>
            <a href="tel:+61414809941" style={{ display:"flex", alignItems:"center", gap:8, textDecoration:"none", fontSize:13, fontWeight:600, color:T.accent, fontFamily:"'Instrument Sans',sans-serif" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={T.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6 6l.94-.94a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              +61 414 809 941
            </a>
          </div>
          <div style={{ marginTop:12 }}>
            <CTABtn label="Get More Jobs →" onClick={() => scrollTo('contact')} fullWidth />
          </div>
        </div>
      )}
    </nav>
  )
}

// ─── MARQUEE ────────────────────────────────────────────────────────────────
const WORDS = ["Tradie Marketing Australia","Plumber Lead Generation","Electrician Marketing","Builder Lead Generation","Google Ads for Tradies","SEO for Tradies","More Calls","More Quote Requests","High-Converting Funnels","Consistent Work","Australia-Wide Lead Generation","Tradie Growth Systems"]
function Marquee() {
  const items = [...WORDS, ...WORDS, ...WORDS, ...WORDS]
  return (
    <div style={{ width:"100%", overflow:"hidden", borderTop:`1px solid ${T.border}`, borderBottom:`1px solid ${T.border}`, padding:"14px 0", marginTop:72 }}>
      <div style={{ display:"flex", animation:"mgm-marquee 30s linear infinite", width:"max-content" }}>
        {[0,1].map(k => (
          <div key={k} style={{ display:"flex", alignItems:"center" }}>
            {items.map((w,i) => (
              <span key={i} style={{ display:"inline-flex", alignItems:"center" }}>
                <span style={{ fontSize:10, fontWeight:500, letterSpacing:4, textTransform:"uppercase", color:"rgba(255,255,255,0.18)", padding:"0 28px" }}>{w}</span>
                <span style={{ width:3, height:3, borderRadius:"50%", background:T.accent, display:"inline-block", flexShrink:0 }} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── HERO ───────────────────────────────────────────────────────────────────
function Hero() {
  const [hg, setHg] = useState(false)
  const { isMobile } = useBreakpoint()
  const lineBase: CSSProperties = { display:"block", fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(52px,10vw,140px)", lineHeight:0.9, letterSpacing:isMobile ? 1 : 3 }
  return (
    <section aria-label="Hero" style={{ minHeight:"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center", padding: isMobile ? "140px 20px 80px" : "180px 40px 100px", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", inset:0, background:`radial-gradient(ellipse 90% 70% at 50% -10%,rgba(232,93,38,0.18) 0%,transparent 65%),radial-gradient(ellipse 50% 40% at 85% 85%,rgba(245,155,74,0.08) 0%,transparent 60%),radial-gradient(ellipse 40% 30% at 5% 55%,rgba(8,145,178,0.06) 0%,transparent 60%)`, zIndex:0 }} />
      <div style={{ position:"absolute", inset:0, zIndex:0, pointerEvents:"none", backgroundImage:"linear-gradient(rgba(255,255,255,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.02) 1px,transparent 1px)", backgroundSize:"80px 80px", maskImage:"radial-gradient(ellipse 80% 80% at 50% 50%,black 30%,transparent 100%)", WebkitMaskImage:"radial-gradient(ellipse 80% 80% at 50% 50%,black 30%,transparent 100%)" }} />
      <div style={{ position:"relative", zIndex:2, maxWidth:1040, width:"100%" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:10, border:`1px solid ${T.borderAccent}`, background:"rgba(232,93,38,0.07)", borderRadius:2, padding:"8px 18px", fontSize:11, fontWeight:500, letterSpacing:3, textTransform:"uppercase", color:T.accent, marginBottom:isMobile ? 32 : 48, opacity:0, animation:"mgm-fadeIn 0.6s ease 0.2s forwards" }}>
          <span style={{ width:6, height:6, borderRadius:"50%", background:T.accent, display:"inline-block", animation:"mgm-blink 2s infinite" }} />
          Tradie Marketing Agency — Australia
        </div>
        <h1 style={{ margin:"0 0 32px" }}>
          <span style={{ ...lineBase, opacity:0, animation:"mgm-slideUp 1s cubic-bezier(0.16,1,0.3,1) 0.25s forwards" }}>WE GET AUSSIE</span>
          <span style={{ ...lineBase, color:"transparent", WebkitTextStroke:`2px rgba(232,93,38,0.75)`, opacity:0, animation:"mgm-slideUp 1s cubic-bezier(0.16,1,0.3,1) 0.4s forwards" }}>TRADIES MORE JOBS.</span>
        </h1>
        <p style={{ fontSize:"clamp(15px,1.7vw,18px)", color:"rgba(255,255,255,0.5)", maxWidth:580, margin:"0 auto 12px", lineHeight:1.85, fontWeight:300, opacity:0, animation:"mgm-fadeIn 0.7s ease 0.65s forwards", padding: isMobile ? "0 8px" : 0 }}>
          We build high-converting lead generation systems for plumbers, electricians, and builders across Australia that turn traffic into real paying jobs.
        </p>
        <p style={{ fontSize:13, color:"rgba(255,255,255,0.28)", maxWidth:500, margin:"0 auto 44px", lineHeight:1.8, fontWeight:300, opacity:0, animation:"mgm-fadeIn 0.7s ease 0.75s forwards", padding: isMobile ? "0 8px" : 0 }}>
          Helping tradies across Australia — Sydney, Melbourne, Brisbane, Perth, Adelaide and beyond — generate more calls, quotes, and consistent work.
        </p>
        <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap", opacity:0, animation:"mgm-fadeIn 0.7s ease 0.85s forwards", padding: isMobile ? "0 8px" : 0 }}>
          <CTABtn label="Get More Jobs →" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} fullWidth={isMobile} />
          <button
            onClick={() => document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' })}
            onMouseEnter={() => setHg(true)}
            onMouseLeave={() => setHg(false)}
            style={{ padding: isMobile ? "14px 28px" : "15px 38px", borderRadius:3, fontSize:12, fontWeight:500, fontFamily:"'Instrument Sans',sans-serif", letterSpacing:2, textTransform:"uppercase", cursor:"pointer", background:"transparent", color: hg ? "#fff" : "rgba(255,255,255,0.55)", border:`1px solid ${hg ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.1)"}`, transition:"all 0.25s", width: isMobile ? "100%" : "auto" }}
          >
            See Results ↓
          </button>
        </div>
        <Marquee />
      </div>
    </section>
  )
}

// ─── STATS ───────────────────────────────────────────────────────────────────
function StatBox({ num, label, last, isTablet, isMobile }: { num: string; label: string; last?: boolean; isTablet?: boolean; isMobile?: boolean }) {
  const [hov, setHov] = useState(false)
  const showBorder = isMobile ? false : (isTablet ? false : !last)
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ flex: isMobile ? "1 1 calc(50% - 1px)" : 1, background: hov ? "#0f0f0f" : T.card, padding: isMobile ? "32px 20px" : "56px 36px", textAlign:"center", borderRight: showBorder ? `1px solid ${T.border}` : "none", borderBottom: isMobile ? `1px solid ${T.border}` : "none", position:"relative", overflow:"hidden", transition:"background 0.3s" }}>
      {hov && <div style={{ position:"absolute", inset:0, background:"linear-gradient(135deg,rgba(232,93,38,0.06),transparent)" }} />}
      <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(36px,5vw,68px)", letterSpacing:2, background:`linear-gradient(135deg,#fff 0%,${T.accent} 100%)`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text", display:"block", marginBottom:8, position:"relative" }}>{num}</div>
      <div style={{ fontSize:10, color:T.g, letterSpacing:2, textTransform:"uppercase", fontWeight:500, position:"relative" }}>{label}</div>
    </div>
  )
}

// ─── WHO WE WORK WITH ───────────────────────────────────────────────────────
function TradeCard({ icon, trade, desc, linkTo }: { icon: React.ReactNode; trade: string; desc: string; linkTo: string }) {
  const [hov, setHov] = useState(false)
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ flex:1, minWidth:200, background: hov ? T.card2 : T.card, border:`1px solid ${hov ? T.borderAccent : T.border}`, borderRadius:6, padding:"40px 32px", textAlign:"center", transition:"all 0.3s", position:"relative", overflow:"hidden", display:"flex", flexDirection:"column" }}>
      {hov && <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(90deg,transparent,${T.accent} 50%,transparent)` }} />}
      <div style={{ fontSize:36, marginBottom:18 }} aria-hidden="true">{icon}</div>
      <h3 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:26, letterSpacing:2, margin:"0 0 12px" }}>{trade}</h3>
      <div style={{ fontSize:13, color:"rgba(255,255,255,0.4)", lineHeight:1.85, fontWeight:300, flex:1 }}>{desc}</div>
      <Link to={linkTo} style={{ display:"inline-block", marginTop:24, fontSize:11, fontWeight:600, letterSpacing:"2px", textTransform:"uppercase", color:T.accent, textDecoration:"none", fontFamily:"'Instrument Sans',sans-serif" }}>
        Learn More →
      </Link>
    </div>
  )
}

function WhoWeWorkWith() {
  const { isMobile } = useBreakpoint()
  const pad = isMobile ? "0 20px" : "0 40px"
  return (
    <section id="who" aria-label="Who We Work With" style={{ padding: isMobile ? "80px 0" : "128px 0", background:"#040404" }}>
      <div style={{ maxWidth:1160, margin:"0 auto", padding: pad }}>
        <Tag label="Who We Work With" />
        <SectionTitle>Built For The<br />Trades Industry</SectionTitle>
        <Reveal delay={100}>
          <p style={{ fontSize:15, color:"rgba(255,255,255,0.38)", lineHeight:1.9, maxWidth:560, fontWeight:300, marginBottom:52 }}>
            We specialise in helping Australian tradies generate consistent work through high-converting lead generation systems. If you're a plumber, electrician, or builder — anywhere in Australia — we know exactly what it takes to keep your phone ringing.
          </p>
        </Reveal>
        <Reveal delay={150}>
          <div style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
            <TradeCard
              icon="🔧"
              trade="Plumbers"
              desc="Plumber lead generation built to convert — Google Ads, local SEO, and high-converting landing pages that keep your calendar booked out weeks ahead, Australia-wide."
              linkTo="/plumber-lead-generation-sydney"
            />
            <TradeCard
              icon="⚡"
              trade="Electricians"
              desc="Electrician lead generation that drives daily inbound calls. We run your paid ads, improve your Google rankings, and build consistent job flow — across every state and territory."
              linkTo="/electrician-lead-generation-sydney"
            />
            <TradeCard
              icon="🏗️"
              trade="Builders"
              desc="Builder lead generation through Google Ads, SEO, and high-converting landing pages — attracting the right renovation and construction clients Australia-wide."
              linkTo="/builder-lead-generation-sydney"
            />
          </div>
        </Reveal>

        <Reveal delay={200} style={{ marginTop:48 }}>
          <div style={{ borderTop:`1px solid ${T.border}`, paddingTop:40 }}>
            <div style={{ fontSize:10, fontWeight:600, letterSpacing:4, textTransform:"uppercase", color:"rgba(255,255,255,0.3)", marginBottom:24 }}>We Cover Every Major City</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:12 }}>
              {[
                { label:"Plumbers Sydney",        path:"/plumber-lead-generation-sydney" },
                { label:"Plumbers Melbourne",     path:"/plumber-lead-generation-melbourne" },
                { label:"Plumbers Brisbane",      path:"/plumber-lead-generation-brisbane" },
                { label:"Plumbers Perth",         path:"/plumber-lead-generation-perth" },
                { label:"Electricians Sydney",    path:"/electrician-lead-generation-sydney" },
                { label:"Electricians Melbourne", path:"/electrician-lead-generation-melbourne" },
                { label:"Electricians Brisbane",  path:"/electrician-lead-generation-brisbane" },
                { label:"Builders Sydney",        path:"/builder-lead-generation-sydney" },
                { label:"Builders Melbourne",     path:"/builder-lead-generation-melbourne" },
                { label:"Builders Perth",         path:"/builder-lead-generation-perth" },
              ].map(l => (
                <Link key={l.path} to={l.path} style={{ fontSize:11, fontWeight:500, letterSpacing:"1.5px", textTransform:"uppercase", color:"rgba(255,255,255,0.4)", textDecoration:"none", border:`1px solid ${T.border}`, borderRadius:2, padding:"8px 16px", fontFamily:"'Instrument Sans',sans-serif", transition:"all 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = T.accent; (e.currentTarget as HTMLAnchorElement).style.borderColor = T.borderAccent }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.4)"; (e.currentTarget as HTMLAnchorElement).style.borderColor = T.border }}
                >{l.label}</Link>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── SERVICES ───────────────────────────────────────────────────────────────
function ServiceCard({ num, title, body, accent }: { num: string; title: string; body: string; accent?: boolean }) {
  const [hov, setHov] = useState(false)
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ background: hov ? T.card2 : T.card, padding:"38px 32px", position:"relative", overflow:"hidden", transition:"background 0.3s", ...(accent ? { background:`linear-gradient(140deg,rgba(232,93,38,0.1),rgba(245,155,74,0.04))` } : {}) }}>
      {hov && <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background:`linear-gradient(90deg,transparent,${T.accent} 50%,transparent)` }} />}
      <div style={{ fontSize:11, fontFamily:"'Bebas Neue',sans-serif", letterSpacing:3, color:"rgba(232,93,38,0.35)", marginBottom:26 }}>{num}</div>
      <h3 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:24, letterSpacing:1, margin:"0 0 12px" }}>{title}</h3>
      <div style={{ fontSize:13, color:"rgba(255,255,255,0.4)", lineHeight:1.9, fontWeight:300 }}>{body}</div>
    </div>
  )
}

function Services() {
  const { isMobile, isTablet } = useBreakpoint()
  const pad = isMobile ? "0 20px" : "0 40px"
  const cols = isMobile ? "1fr" : isTablet ? "1fr 1fr" : "repeat(2,1fr)"
  return (
    <section id="services" aria-label="Services" style={{ padding: isMobile ? "80px 0" : "128px 0" }}>
      <div style={{ maxWidth:1160, margin:"0 auto", padding: pad }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:24 }}>
          <div>
            <Tag label="What We Do" />
            <SectionTitle>Everything You Need<br />To Win More Work</SectionTitle>
          </div>
          <Reveal delay={100}>
            <p style={{ fontSize:15, color:"rgba(255,255,255,0.38)", lineHeight:1.9, maxWidth:380, fontWeight:300 }}>
              One tradie marketing partner for everything — lead generation, paid ads, and SEO. All built to generate jobs right across Australia, not just clicks.
            </p>
          </Reveal>
        </div>
        <Reveal delay={150} style={{ marginTop:56 }}>
          <div style={{ borderRadius:6, overflow:"hidden", border:`1px solid ${T.border}`, display:"grid", gridTemplateColumns: cols, gap:1, background:T.border }}>
            <ServiceCard num="01" accent title="Lead Generation for Tradies" body="High-converting lead generation systems built to turn online traffic into real booked jobs — fast, targeted, and designed specifically for plumbers, electricians, and builders across Australia." />
            <ServiceCard num="02" title="Google Ads for Tradies" body="We drive targeted traffic from Google that turns into real enquiries — not tyre-kickers. More calls, more quotes, more work. Across every state and territory." />
            <ServiceCard num="03" title="SEO for Tradies" body="We help you rank on Google for high-paying local jobs wherever you operate in Australia. When someone searches 'plumber near me' or 'electrician near me', your business comes up first." />
            <ServiceCard num="04" title="Conversion Optimisation" body="We turn your existing online presence into a job-generating machine. Every element tested and refined to maximise the number of visitors who call or submit a quote request." />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── RESULTS / BENEFITS ─────────────────────────────────────────────────────
function BenefitItem({ text }: { text: string }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:16, padding:"18px 0", borderBottom:`1px solid ${T.border}` }}>
      <div style={{ width:20, height:20, borderRadius:"50%", background:`linear-gradient(135deg,${T.accent},${T.accent2})`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M1.5 5L3.5 7L8.5 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
      <span style={{ fontSize:15, color:"rgba(255,255,255,0.72)", fontWeight:400, lineHeight:1.5 }}>{text}</span>
    </div>
  )
}

function ResultRow({ tag, title, desc, metric, rnd, isMobile }: { tag:string; title:string; desc:string; metric:string; rnd?: string; isMobile?: boolean }) {
  const [hov, setHov] = useState(false)
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ display:"flex", alignItems: isMobile ? "flex-start" : "center", justifyContent:"space-between", flexDirection: isMobile ? "column" : "row", gap: isMobile ? 16 : 40, background: hov ? T.card2 : T.card, padding: isMobile ? "32px 28px" : "44px 52px", borderLeft:`2px solid ${hov ? T.accent : "transparent"}`, position:"relative", overflow:"hidden", transition:"all 0.3s", borderRadius: rnd }}>
      {hov && <div style={{ position:"absolute", inset:0, background:`linear-gradient(90deg,rgba(232,93,38,0.04),transparent)`, pointerEvents:"none" }} />}
      <div style={{ position:"relative", zIndex:1 }}>
        <div style={{ fontSize:10, fontWeight:600, letterSpacing:3, textTransform:"uppercase", color:T.accent, marginBottom:10 }}>{tag}</div>
        <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize: isMobile ? 22 : 28, letterSpacing:1, marginBottom:8 }}>{title}</div>
        <div style={{ fontSize:13, color:"rgba(255,255,255,0.38)", fontWeight:300 }}>{desc}</div>
      </div>
      <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize: isMobile ? "clamp(52px,14vw,72px)" : "clamp(52px,7vw,92px)", letterSpacing:2, background:`linear-gradient(135deg,${T.accent},${T.accent2})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text", flexShrink:0 }}>{metric}</div>
    </div>
  )
}

function Results() {
  const { isMobile } = useBreakpoint()
  const rows = [
    { tag:"Plumber Lead Generation — Sydney NSW", title:"Sydney plumber goes from 5 leads a week to 30+", desc:"New high-converting lead generation funnel + Google Ads. Booked out 6 weeks in advance within 3 months.", metric:"6x", rnd:"6px 6px 0 0" },
    { tag:"Electrician Lead Generation — Brisbane QLD", title:"Brisbane electrician cuts reliance on referrals by 80%", desc:"Local SEO, Google Ads, and a high-converting landing page. Consistent inbound leads rolling in every single day.", metric:"80%", rnd:undefined },
  ]
  const pad = isMobile ? "0 20px" : "0 40px"
  return (
    <section id="results" aria-label="Case Studies and Results" style={{ padding: isMobile ? "80px 0" : "128px 0", background:"#040404" }}>
      <div style={{ maxWidth:1160, margin:"0 auto", padding: pad }}>
        <div style={{ display:"flex", gap: isMobile ? 60 : 80, flexDirection: isMobile ? "column" : "row", alignItems:"flex-start" }}>
          <div style={{ flex:"0 0 auto", width: isMobile ? "100%" : "45%" }}>
            <Tag label="Why It Matters" />
            <SectionTitle>What Happens<br />When You Work<br />With Us</SectionTitle>
            <Reveal delay={100}>
              <div style={{ marginTop:8 }}>
                {[
                  "More calls from real people ready to book",
                  "More quote requests from high-paying jobs",
                  "Consistent, predictable work — week after week",
                  "Less reliance on referrals and word of mouth",
                  "Rank ahead of competitors on Google Australia-wide",
                  "A website that generates jobs while you sleep",
                ].map(t => <BenefitItem key={t} text={t} />)}
              </div>
            </Reveal>
          </div>
          <div style={{ flex:1, width:"100%" }}>
            <Tag label="Case Studies" />
            <SectionTitle>Numbers That<br />Don't Lie.</SectionTitle>
            <Reveal delay={100} style={{ display:"flex", flexDirection:"column", gap:1 }}>
              {rows.map(r => <ResultRow key={r.tag} {...r} isMobile={isMobile} />)}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── PROCESS ────────────────────────────────────────────────────────────────
function PStep({ n, title, desc }: { n:string; title:string; desc:string }) {
  const [hov, setHov] = useState(false)
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ background: hov ? T.card2 : T.card, padding:"48px 36px", transition:"background 0.3s", position:"relative", overflow:"hidden" }}>
      {hov && <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(90deg,${T.accent},${T.accent2})` }} />}
      <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:80, letterSpacing:2, color:"rgba(232,93,38,0.07)", lineHeight:1, marginBottom:20 }}>{n}</div>
      <h3 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:26, letterSpacing:1, margin:"0 0 12px" }}>{title}</h3>
      <div style={{ fontSize:13, color:"rgba(255,255,255,0.38)", lineHeight:1.9, fontWeight:300 }}>{desc}</div>
    </div>
  )
}

function Process() {
  const { isMobile, isTablet } = useBreakpoint()
  const pad = isMobile ? "0 20px" : "0 40px"
  const cols = isMobile ? "1fr" : isTablet ? "1fr 1fr 1fr" : "repeat(3,1fr)"
  return (
    <section id="process" aria-label="Our Process" style={{ padding: isMobile ? "80px 0" : "128px 0" }}>
      <div style={{ maxWidth:1160, margin:"0 auto", padding: pad }}>
        <Tag label="How It Works" />
        <SectionTitle>How We Get<br />Aussie Tradies<br />More Jobs</SectionTitle>
        <Reveal delay={100} style={{ marginTop:48 }}>
          <div style={{ display:"grid", gridTemplateColumns: cols, gap:1, background:T.border, borderRadius:6, overflow:"hidden" }}>
            <PStep n="01" title="Build" desc="We build your high-converting lead generation system — designed to turn visitors into enquiries and optimised for the areas you work in, anywhere in Australia." />
            <PStep n="02" title="Optimise" desc="We improve your conversions, refine your Google Ads, and sharpen your SEO until every dollar is generating the maximum number of jobs possible." />
            <PStep n="03" title="Generate" desc="We bring in leads — consistently. Calls, quote requests, and booked jobs flowing in week after week while you focus on the actual work." />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── TESTIMONIALS ───────────────────────────────────────────────────────────
function TCard({ i, name, role, quote }: { i:string; name:string; role:string; quote:string }) {
  const [hov, setHov] = useState(false)
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ flex:"1 1 0", background: hov ? T.card2 : T.card, border:`1px solid ${hov ? T.borderAccent : T.border}`, borderRadius:6, padding:38, display:"flex", flexDirection:"column", transition:"border-color 0.3s,background 0.3s", position:"relative", overflow:"hidden" }}>
      {hov && <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(90deg,transparent,${T.accent} 50%,transparent)` }} />}
      <div style={{ display:"flex", gap:2, marginBottom:20 }}>{[1,2,3,4,5].map(s => <span key={s} style={{ color:T.accent, fontSize:14 }}>★</span>)}</div>
      <p style={{ fontSize:14, lineHeight:1.9, color:"rgba(255,255,255,0.65)", fontStyle:"italic", marginBottom:28, fontWeight:300, flex:1 }}>"{quote}"</p>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginTop:"auto" }}>
        <div style={{ width:40, height:40, borderRadius:"50%", background:`linear-gradient(135deg,${T.accent},${T.accent2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, flexShrink:0, color:"#fff" }}>{i}</div>
        <div><div style={{ fontSize:14, fontWeight:600, marginBottom:3 }}>{name}</div><div style={{ fontSize:12, color:T.g }}>{role}</div></div>
      </div>
    </div>
  )
}

function Testimonials() {
  const { isMobile, isTablet } = useBreakpoint()
  const cards = [
    { i:"NV", name:"Nicholas Viterale",   role:"Owner, NV Plumbing — Sydney NSW",         quote:"I was skeptical at first. Now our lead generation brings in more leads in a week than we used to get in a whole month. These guys actually know tradie marketing. Couldn't recommend them enough." },
    { i:"AC", name:"Andrew Constantinou", role:"Owner, AC Electrical — Brisbane QLD",      quote:"Within 3 months we'd doubled our job bookings. They set up Google Ads, built our whole funnel, and now the phone doesn't stop. Best investment I've made for my business, full stop." },
    { i:"JT", name:"James Thornton",      role:"Builder, JT Constructions — Melbourne VIC", quote:"We used to rely 100% on referrals. Now we have a consistent stream of quote requests coming in every week from homeowners across Victoria. Absolutely unreal results — wouldn't go back." },
  ]
  const pad = isMobile ? "0 20px" : "0 40px"
  return (
    <section aria-label="Testimonials" style={{ padding: isMobile ? "0 0 80px" : "0 0 128px", background:"#040404" }}>
      <div style={{ maxWidth:1160, margin:"0 auto", padding: pad }}>
        <Tag label="What Our Tradies Say" />
        <SectionTitle>Straight From The<br />Tradies We've Helped.</SectionTitle>
        <Reveal delay={100}>
          <div style={{ display:"flex", gap:16, flexDirection: isMobile ? "column" : isTablet ? "column" : "row", alignItems:"stretch" }}>
            {cards.map(c => <TCard key={c.i} {...c} />)}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── CONTACT FORM ────────────────────────────────────────────────────────────
const inputStyle: CSSProperties = {
  width:"100%",
  background:"rgba(255,255,255,0.03)",
  border:`1px solid rgba(255,255,255,0.1)`,
  borderRadius:4,
  padding:"14px 18px",
  fontSize:14,
  color:"#fff",
  fontFamily:"'Instrument Sans',sans-serif",
  fontWeight:400,
  transition:"border-color 0.2s, background 0.2s",
  appearance:"none",
  WebkitAppearance:"none",
}

const labelStyle: CSSProperties = {
  display:"block",
  fontSize:11,
  fontWeight:600,
  letterSpacing:"2px",
  textTransform:"uppercase",
  color:"rgba(255,255,255,0.45)",
  marginBottom:8,
  fontFamily:"'Instrument Sans',sans-serif",
}

function ContactForm() {
  const { isMobile } = useBreakpoint()
  const [form, setForm] = useState({ firstName:"", lastName:"", phone:"", email:"", tradeType:"", city:"", message:"" })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError("")
    const { error: dbErr } = await supabase.from("contact_leads").insert({
      first_name: form.firstName,
      last_name: form.lastName,
      phone: form.phone,
      email: form.email,
      trade_type: form.tradeType,
      city: form.city,
      message: form.message,
    })
    setSubmitting(false)
    if (dbErr) { setError("Something went wrong. Please try again or call us directly."); return }
    setSubmitted(true)
  }

  return (
    <section id="contact" aria-label="Contact" style={{ padding: isMobile ? "0 20px 80px" : "0 40px 100px" }}>
      <div style={{ maxWidth:1160, margin:"0 auto", background:`linear-gradient(135deg,rgba(232,93,38,0.10),rgba(245,155,74,0.03))`, border:`1px solid ${T.borderAccent}`, borderRadius:8, overflow:"hidden", position:"relative" }}>
        <div style={{ position:"absolute", width:700, height:700, borderRadius:"50%", background:"radial-gradient(circle,rgba(232,93,38,0.1),transparent 70%)", top:"50%", left:"50%", transform:"translate(-50%,-50%)", pointerEvents:"none" }} />

        <div style={{ display:"flex", flexDirection: isMobile ? "column" : "row", position:"relative", zIndex:1 }}>
          <div style={{ flex:"0 0 auto", width: isMobile ? "100%" : "42%", padding: isMobile ? "56px 28px 36px" : "72px 56px", borderRight: isMobile ? "none" : `1px solid ${T.borderAccent}`, borderBottom: isMobile ? `1px solid ${T.borderAccent}` : "none" }}>
            <Tag label="Free Strategy Call" />
            <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(32px,5vw,68px)", letterSpacing:2, lineHeight:0.92, marginBottom:20 }}>
              Stop Losing Jobs To<br />Competitors With<br /><GradText>Better Marketing</GradText>
            </h2>
            <p style={{ fontSize:15, color:"rgba(255,255,255,0.38)", lineHeight:1.9, fontWeight:300, marginBottom:36 }}>
              Get a system that consistently brings you new jobs. One free strategy call — we'll audit your current setup and show you exactly how to fix it.
            </p>
            <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
              {[
                { icon:"⚡", text:"We'll call you within 24 hours" },
                { icon:"🔒", text:"No lock-in contracts — ever" },
                { icon:"🇦🇺", text:"Australia-Wide coverage" },
                { icon:"📈", text:"Free marketing audit included" },
              ].map(item => (
                <div key={item.text} style={{ display:"flex", alignItems:"center", gap:14 }}>
                  <div style={{ width:36, height:36, borderRadius:6, background:"rgba(232,93,38,0.12)", border:`1px solid ${T.borderAccent}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>{item.icon}</div>
                  <span style={{ fontSize:14, color:"rgba(255,255,255,0.6)", fontWeight:400 }}>{item.text}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop:40, paddingTop:32, borderTop:`1px solid ${T.border}` }}>
              <div style={{ fontSize:10, fontWeight:600, letterSpacing:3, textTransform:"uppercase", color:"rgba(255,255,255,0.25)", marginBottom:12 }}>Or call us directly</div>
              <a href="tel:+61414809941" style={{ fontSize:20, fontWeight:600, color:"#fff", textDecoration:"none", fontFamily:"'Bebas Neue',sans-serif", letterSpacing:2, background:`linear-gradient(135deg,#fff,${T.accent2})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>+61 414 809 941</a>
            </div>
          </div>

          <div style={{ flex:1, padding: isMobile ? "36px 28px 56px" : "72px 56px" }}>
            {submitted ? (
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100%", textAlign:"center", padding:"60px 0" }}>
                <div style={{ width:72, height:72, borderRadius:"50%", background:`linear-gradient(135deg,${T.accent},${T.accent2})`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:28 }}>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M6 16L13 23L26 9" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <h3 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:36, letterSpacing:2, marginBottom:12 }}>You're In!</h3>
                <p style={{ fontSize:16, color:"rgba(255,255,255,0.55)", lineHeight:1.8, maxWidth:380, fontWeight:300 }}>
                  Thanks! We'll call you within 24 hours to discuss your free strategy call.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap:"20px 20px", marginBottom:20 }}>
                  <div>
                    <label style={labelStyle}>First Name</label>
                    <input className="mgm-input" type="text" required placeholder="John" value={form.firstName} onChange={set("firstName")} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Last Name</label>
                    <input className="mgm-input" type="text" required placeholder="Smith" value={form.lastName} onChange={set("lastName")} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Phone Number</label>
                    <input className="mgm-input" type="tel" required placeholder="0400 000 000" value={form.phone} onChange={set("phone")} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Email Address</label>
                    <input className="mgm-input" type="email" required placeholder="john@example.com" value={form.email} onChange={set("email")} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Trade Type</label>
                    <select className="mgm-input mgm-select" required value={form.tradeType} onChange={set("tradeType")} style={{ ...inputStyle, cursor:"pointer", backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1L6 7L11 1' stroke='rgba(255,255,255,0.3)' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`, backgroundRepeat:"no-repeat", backgroundPosition:"right 16px center", paddingRight:40 }}>
                      <option value="" disabled>Select your trade</option>
                      <option value="Plumber">Plumber</option>
                      <option value="Electrician">Electrician</option>
                      <option value="Builder">Builder</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>City / Location</label>
                    <input className="mgm-input" type="text" required placeholder="Sydney, NSW" value={form.city} onChange={set("city")} style={inputStyle} />
                  </div>
                </div>
                <div style={{ marginBottom:28 }}>
                  <label style={labelStyle}>Tell Us About Your Business</label>
                  <textarea className="mgm-input" rows={4} placeholder="Tell us how many jobs you want per week, your current biggest challenge, what you've tried before..." value={form.message} onChange={set("message")} style={{ ...inputStyle, resize:"vertical", minHeight:110 }} />
                </div>
                {error && <div style={{ fontSize:13, color:"#f87171", marginBottom:16, padding:"12px 16px", background:"rgba(248,113,113,0.08)", borderRadius:4, border:"1px solid rgba(248,113,113,0.2)" }}>{error}</div>}
                <CTABtn label={submitting ? "Sending..." : "Book My Free Strategy Call →"} type="submit" fullWidth />
                <p style={{ fontSize:11, color:"rgba(255,255,255,0.2)", marginTop:18, textAlign:"center", letterSpacing:"2px", textTransform:"uppercase", lineHeight:1.8 }}>
                  ⚡ Response within 24 hours &nbsp;·&nbsp; 🔒 No lock-in contracts &nbsp;·&nbsp; 🇦🇺 Australia-Wide
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── FOOTER ─────────────────────────────────────────────────────────────────
function Footer() {
  const { isMobile } = useBreakpoint()
  return (
    <footer style={{ borderTop:`1px solid ${T.border}`, padding: isMobile ? "36px 20px" : "44px 40px" }}>
      <div style={{ maxWidth:1160, margin:"0 auto", display:"flex", justifyContent: isMobile ? "center" : "space-between", alignItems:"center", flexWrap:"wrap", gap:20, flexDirection: isMobile ? "column" : "row", textAlign: isMobile ? "center" : "left" }}>
        <div>
          <Link to="/" style={{ textDecoration:"none" }}>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:26, letterSpacing:4, background:`linear-gradient(120deg,#fff 30%,${T.accent} 100%)`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text", marginBottom:6 }}>MGM</div>
          </Link>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.2)", letterSpacing:1 }}>Tradie Marketing Agency — Australia-Wide</div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:10, alignItems: isMobile ? "center" : "flex-start" }}>
          <div style={{ display:"flex", gap:20, flexWrap:"wrap", justifyContent:"center" }}>
            {INDUSTRIES.map(i => <Link key={i.path} to={i.path} style={{ color:"rgba(255,255,255,0.3)", textDecoration:"none", fontSize:11 }}>{i.label}</Link>)}
          </div>
          <div style={{ display:"flex", gap:20, flexWrap:"wrap", justifyContent:"center" }}>
            {[
              { label:"Privacy", href:"/privacy" },
              { label:"Terms", href:"/terms" },
              { label:"Instagram", href:"https://instagram.com/momentumgroupmarketing" },
              { label:"LinkedIn", href:"https://linkedin.com/company/momentum-group-marketing" },
            ].map(l => <a key={l.label} href={l.href} style={{ color:"rgba(255,255,255,0.22)", textDecoration:"none", fontSize:11 }}>{l.label}</a>)}
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:8, alignItems: isMobile ? "center" : "flex-start" }}>
          <div style={{ fontSize:10, color:"rgba(255,255,255,0.2)", letterSpacing:"3px", textTransform:"uppercase", marginBottom:4 }}>Locations</div>
          {[
            { label:"Plumbers Sydney",       path:"/plumber-lead-generation-sydney" },
            { label:"Plumbers Melbourne",    path:"/plumber-lead-generation-melbourne" },
            { label:"Plumbers Brisbane",     path:"/plumber-lead-generation-brisbane" },
            { label:"Plumbers Perth",        path:"/plumber-lead-generation-perth" },
            { label:"Electricians Melbourne",path:"/electrician-lead-generation-melbourne" },
            { label:"Electricians Brisbane", path:"/electrician-lead-generation-brisbane" },
            { label:"Builders Melbourne",    path:"/builder-lead-generation-melbourne" },
            { label:"Builders Perth",        path:"/builder-lead-generation-perth" },
          ].map(l => <Link key={l.path} to={l.path} style={{ color:"rgba(255,255,255,0.28)", textDecoration:"none", fontSize:11 }}>{l.label}</Link>)}
        </div>
        <p style={{ fontSize:11, color:"rgba(255,255,255,0.14)", letterSpacing:1 }}>© 2026 Momentum Group Marketing</p>
      </div>
    </footer>
  )
}

// ─── ROOT ───────────────────────────────────────────────────────────────────
export default function MomentumSite() {
  const [scrolled, setScrolled] = useState(false)
  const statsRef  = useRef<HTMLDivElement>(null)
  const counted   = useRef(false)
  const [counts, setCounts] = useState({ calls:312, leads:6.4, tradies:50, days:14 })
  const { isMobile, isTablet } = useBreakpoint()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll)
    const el = statsRef.current
    if (el) {
      const obs = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true
          setCounts({ calls:0, leads:0, tradies:0, days:0 })
          const dur = 2200, start = performance.now()
          const tick = (now: number) => {
            const p = Math.min((now - start) / dur, 1)
            const e = 1 - Math.pow(1 - p, 4)
            setCounts({ calls:Math.round(e*312), leads:parseFloat((e*6.4).toFixed(1)), tradies:Math.round(e*50), days:Math.round(e*14) })
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      }, { threshold: 0.4 })
      obs.observe(el)
      return () => { window.removeEventListener("scroll", onScroll); obs.disconnect() }
    }
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const statItems = [
    { num:`${counts.calls}+`, label:"Tradie Calls Generated / Month" },
    { num:`${counts.leads}x`, label:"Average Lead Increase" },
    { num:`${counts.tradies}+`, label:"Tradies Scaled Australia-Wide" },
    { num:`${counts.days} Days`, label:"Avg. Launch Time" },
  ]

  return (
    <div style={{ background:"#000", color:"#fff", fontFamily:"'Instrument Sans',sans-serif", overflowX:"hidden", minHeight:"100vh" }}>
      <GlobalSetup />
      <div style={{ position:"fixed", inset:0, zIndex:1, pointerEvents:"none", backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`, opacity:0.6 }} />

      <Nav scrolled={scrolled} />
      <main>
        <Hero />

        <div style={{ padding: isMobile ? "0 20px" : "0 40px" }} ref={statsRef}>
          <Reveal>
            <div style={{ maxWidth:1160, margin:"0 auto", display:"flex", flexWrap: isMobile ? "wrap" : "nowrap", border:`1px solid ${T.border}`, borderRadius:6, overflow:"hidden" }}>
              {statItems.map((s, i, arr) => (
                <StatBox key={s.label} num={s.num} label={s.label} last={i === arr.length - 1} isTablet={isTablet} isMobile={isMobile} />
              ))}
            </div>
          </Reveal>
        </div>

        <WhoWeWorkWith />
        <Services />
        <Results />
        <Process />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
