import React, { useEffect, useRef, useState } from "react";
import {
  Mail, MapPin, Sun, Moon, ArrowUpRight, Sparkles,
  Trophy, Users, Camera, PenLine, PartyPopper, Palette,
  Languages, Database, Code2, FileSpreadsheet
} from "lucide-react";

/* ---------------------------------------------------------------
   DESIGN TOKENS
   Subject: an 18-year-old Business Analytics student whose real
   edge is that she already runs an audience-facing content brand —
   i.e. she has lived experience turning attention into insight.
   The site's job: read as premium and serious to a recruiter,
   without inventing a career she hasn't had yet.

   Palette — "ledger ink" instead of the AI-default cream/terracotta
   or near-black/acid-green:
     --ink      #0B0F14  deep charcoal-navy, dark mode base
     --paper    #F6F4EE  warm bone paper, light mode base
     --signal   #E8B04B  ledger gold — the one accent, used sparingly
     --line     #2E7D6B  quiet analytical teal — data / structure
     --ink-mut  #8B93A0  muted ink for secondary text (dark)
     --paper-mut #6B6558 muted paper text (light)

   Type:
     Display — "Fraunces" (editorial serif, restrained, not the
       cream/terracotta cliché because it sits on ink, not paper)
     Body    — "Inter"
     Utility/data — "IBM Plex Mono" for dates, labels, coordinates —
       ties the "analytics" idea into the type system itself.

   Signature element: a single hand-drawn ascending ledger-line that
   threads through the timeline — not a fake KPI chart with invented
   numbers, just an honest visual metaphor for trajectory: exam →
   exam → program start → internship → leadership → (in progress).
------------------------------------------------------------------ */

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');`;

function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setShown(true),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, shown];
}

function Reveal({ children, delay = 0 }) {
  const [ref, shown] = useReveal();
  return (
    <div
      ref={ref}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0px)" : "translateY(18px)",
        transition: `opacity 0.7s cubic-bezier(.16,1,.3,1) ${delay}s, transform 0.7s cubic-bezier(.16,1,.3,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

const TIMELINE = [
  { year: "2023", label: "Class X", detail: "St. Soldier Public School, Gurugram — 73.4%" },
  { year: "2025", label: "Class XII", detail: "St. Soldier Public School, Gurugram — 74%" },
  { year: "2025", label: "BBA, Business Analytics begins", detail: "ITM Skills University, Navi Mumbai" },
  { year: "Feb 2026", label: "Student Intern, Aarine Foundation", detail: "Led events, secured donations, ran awareness campaigns" },
  { year: "Now", label: "VP, The Phantom Opera", detail: "ITM Business School — student leadership" },
  { year: "2028", label: "Graduating, Business Analytics", detail: "Building toward BI & data storytelling roles" },
];

const TOOLKIT = [
  { icon: Code2, name: "Python", note: "core analytics toolkit" },
  { icon: Database, name: "MySQL", note: "core analytics toolkit" },
  { icon: FileSpreadsheet, name: "MS 365", note: "core analytics toolkit" },
  { icon: Languages, name: "English & German", note: "working languages" },
];

const ACHIEVEMENTS = [
  "Silver, District Badminton",
  "Gold, Inter-School Badminton Competition",
  "Gold, School Badminton Competition",
  "Silver, 4Km Global Energy Race",
  "Silver, District 200m Sprint",
  "Bronze, Inter-School 200m Sprint",
];

const INTERESTS = [
  { icon: Camera, label: "Photography" },
  { icon: PenLine, label: "Writing" },
  { icon: PartyPopper, label: "Event planning" },
  { icon: Palette, label: "Art, craft & sketching" },
];

export default function Portfolio() {
  const [theme, setTheme] = useState("dark");
  const dark = theme === "dark";

  const c = dark
    ? {
        bg: "#0B0F14", bgSoft: "#11161D", paper: "#F6F4EE",
        text: "#F1EFEA", textMut: "#8B93A0", line: "#23303A",
        signal: "#E8B04B", teal: "#4FA893", card: "#12181F",
      }
    : {
        bg: "#F6F4EE", bgSoft: "#EFEBE1", paper: "#0B0F14",
        text: "#1B1C19", textMut: "#6B6558", line: "#DFD9C8",
        signal: "#B5791C", teal: "#2E7D6B", card: "#FFFFFF",
      };

  const displayFont = "'Fraunces', Georgia, serif";
  const bodyFont = "'Inter', -apple-system, sans-serif";
  const monoFont = "'IBM Plex Mono', ui-monospace, monospace";

  return (
    <div style={{ background: c.bg, color: c.text, fontFamily: bodyFont, minHeight: "100vh", transition: "background 0.4s ease, color 0.4s ease" }}>
      <style>{FONT_IMPORT}</style>
      <style>{`
        * { box-sizing: border-box; }
        .rule { border-color: ${c.line}; }
        a { color: inherit; }
        .chip { border: 1px solid ${c.line}; }
        .hover-lift { transition: transform 0.25s ease, border-color 0.25s ease; }
        .hover-lift:hover { transform: translateY(-3px); border-color: ${c.signal}; }
        ::selection { background: ${c.signal}; color: ${c.bg}; }
        @media (prefers-reduced-motion: reduce) {
          * { transition: none !important; animation: none !important; }
        }
      `}</style>

      {/* NAV */}
      <header style={{ position: "sticky", top: 0, zIndex: 20, backdropFilter: "blur(10px)", background: dark ? "rgba(11,15,20,0.75)" : "rgba(246,244,238,0.75)", borderBottom: `1px solid ${c.line}` }}>
        <div style={{ maxWidth: 1040, margin: "0 auto", padding: "18px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: displayFont, fontSize: 19, letterSpacing: 0.2 }}>Tanisha Gautam</span>
          <nav style={{ display: "flex", alignItems: "center", gap: 22, fontFamily: monoFont, fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>
            <a href="#trajectory" style={{ color: c.textMut, textDecoration: "none" }}>Trajectory</a>
            <a href="#leadership" style={{ color: c.textMut, textDecoration: "none" }}>Leadership</a>
            <a href="#contact" style={{ color: c.textMut, textDecoration: "none" }}>Contact</a>
            <button
              onClick={() => setTheme(dark ? "light" : "dark")}
              aria-label="Toggle theme"
              style={{ background: "none", border: `1px solid ${c.line}`, borderRadius: 999, width: 32, height: 32, display: "grid", placeItems: "center", cursor: "pointer", color: c.text }}
            >
              {dark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section style={{ maxWidth: 1040, margin: "0 auto", padding: "88px 24px 64px" }}>
        <Reveal>
          <div style={{ fontFamily: monoFont, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: c.teal, marginBottom: 22 }}>
            BBA · Business Analytics · ITM Skills University · 2025–2028
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 style={{ fontFamily: displayFont, fontWeight: 500, fontSize: "clamp(40px, 7vw, 76px)", lineHeight: 1.03, letterSpacing: -1, margin: 0, maxWidth: 820 }}>
            Reads a room the way she reads a spreadsheet.
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p style={{ maxWidth: 560, fontSize: 17, lineHeight: 1.7, color: c.textMut, marginTop: 26 }}>
            First-year Business Analytics student in Navi Mumbai, building fluency in Python, MySQL and MS 365 —
            with a genuine head start: years of running a content brand that lives and dies by audience data.
            Turning attention into insight isn't theoretical for her; it's Tuesday.
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <div style={{ display: "flex", gap: 12, marginTop: 34, flexWrap: "wrap" }}>
            <a href="mailto:2025.tanishag@isu.ac.in" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: c.signal, color: c.bg, padding: "12px 20px", borderRadius: 8, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>
              <Mail size={15} /> Get in touch
            </a>
            <a href="#trajectory" style={{ display: "inline-flex", alignItems: "center", gap: 8, border: `1px solid ${c.line}`, padding: "12px 20px", borderRadius: 8, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>
              See the trajectory <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>
      </section>

      {/* TRAJECTORY — the signature element: an honest ascending ledger line */}
      <section id="trajectory" style={{ borderTop: `1px solid ${c.line}`, borderBottom: `1px solid ${c.line}`, background: c.bgSoft }}>
        <div style={{ maxWidth: 1040, margin: "0 auto", padding: "72px 24px" }}>
          <Reveal>
            <h2 style={{ fontFamily: displayFont, fontSize: 30, fontWeight: 500, margin: "0 0 8px" }}>Trajectory, not a highlight reel</h2>
            <p style={{ color: c.textMut, fontSize: 14, marginBottom: 48, maxWidth: 480 }}>
              Every entry here is a real date from a real transcript — no invented projects, no inflated titles.
            </p>
          </Reveal>

          <div style={{ position: "relative", paddingLeft: 4 }}>
            <svg width="2" height={TIMELINE.length * 108} style={{ position: "absolute", left: 5, top: 4 }}>
              <line x1="1" y1="0" x2="1" y2={TIMELINE.length * 108} stroke={c.line} strokeWidth="2" />
            </svg>
            {TIMELINE.map((t, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div style={{ display: "flex", gap: 22, position: "relative", paddingBottom: 40 }}>
                  <div style={{ width: 12, height: 12, borderRadius: "50%", background: i === TIMELINE.length - 1 ? c.signal : c.teal, marginTop: 6, flexShrink: 0, zIndex: 1 }} />
                  <div>
                    <div style={{ fontFamily: monoFont, fontSize: 12, color: c.signal, marginBottom: 4, letterSpacing: 0.5 }}>{t.year}</div>
                    <div style={{ fontSize: 18, fontWeight: 600 }}>{t.label}</div>
                    <div style={{ fontSize: 14, color: c.textMut, marginTop: 2 }}>{t.detail}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLKIT */}
      <section style={{ maxWidth: 1040, margin: "0 auto", padding: "72px 24px" }}>
        <Reveal>
          <h2 style={{ fontFamily: displayFont, fontSize: 30, fontWeight: 500, margin: "0 0 32px" }}>Working toolkit</h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
          {TOOLKIT.map((tItem, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div className="hover-lift chip" style={{ borderRadius: 12, padding: 20, background: c.card }}>
                <tItem.icon size={20} color={c.teal} />
                <div style={{ fontWeight: 600, marginTop: 12, fontSize: 15 }}>{tItem.name}</div>
                <div style={{ fontSize: 12.5, color: c.textMut, fontFamily: monoFont, marginTop: 4 }}>{tItem.note}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* THE CROSSOVER — honest differentiator */}
      <section style={{ background: c.bgSoft, borderTop: `1px solid ${c.line}`, borderBottom: `1px solid ${c.line}` }}>
        <div style={{ maxWidth: 1040, margin: "0 auto", padding: "72px 24px", display: "grid", gridTemplateColumns: "1fr", gap: 20 }}>
          <Reveal>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
              <Sparkles size={18} color={c.signal} />
              <span style={{ fontFamily: monoFont, fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase", color: c.textMut }}>The crossover</span>
            </div>
            <p style={{ fontFamily: displayFont, fontSize: "clamp(22px, 3vw, 30px)", lineHeight: 1.45, fontWeight: 500, maxWidth: 760 }}>
              Most first-year analytics students have only worked with sample datasets. She's spent years as a
              digital creator — which means she already understands audiences, iteration, and what makes a number
              worth acting on. That instinct is the head start a classroom can't teach.
            </p>
          </Reveal>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section id="leadership" style={{ maxWidth: 1040, margin: "0 auto", padding: "72px 24px" }}>
        <Reveal>
          <h2 style={{ fontFamily: displayFont, fontSize: 30, fontWeight: 500, margin: "0 0 32px" }}>Leadership & community</h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          <Reveal>
            <div className="chip" style={{ borderRadius: 12, padding: 24, background: c.card, height: "100%" }}>
              <Users size={18} color={c.teal} />
              <div style={{ fontWeight: 600, marginTop: 12 }}>Student Intern, Aarine Foundation</div>
              <div style={{ fontFamily: monoFont, fontSize: 12, color: c.textMut, margin: "4px 0 12px" }}>Feb 2026</div>
              <p style={{ fontSize: 14, color: c.textMut, lineHeight: 1.6, margin: 0 }}>
                Led team initiatives, managed events, and secured donations. Built awareness through posters and
                seminars, and coordinated NGO volunteer work including children's visits.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="chip" style={{ borderRadius: 12, padding: 24, background: c.card, height: "100%" }}>
              <Users size={18} color={c.teal} />
              <div style={{ fontWeight: 600, marginTop: 12 }}>Vice President, The Phantom Opera</div>
              <div style={{ fontFamily: monoFont, fontSize: 12, color: c.textMut, margin: "4px 0 12px" }}>ITM Business School</div>
              <p style={{ fontSize: 14, color: c.textMut, lineHeight: 1.6, margin: 0 }}>
                Student leadership role within ITM's performance arts society.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="chip" style={{ borderRadius: 12, padding: 24, background: c.card, height: "100%" }}>
              <Trophy size={18} color={c.signal} />
              <div style={{ fontWeight: 600, marginTop: 12 }}>Captain & Event Operations Lead</div>
              <div style={{ fontFamily: monoFont, fontSize: 12, color: c.textMut, margin: "4px 0 12px" }}>Badminton Team, high school</div>
              <p style={{ fontSize: 14, color: c.textMut, lineHeight: 1.6, margin: 0 }}>
                Captained the school badminton team and led event operations for school sporting fixtures.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ACHIEVEMENTS + INTERESTS */}
      <section style={{ borderTop: `1px solid ${c.line}`, background: c.bgSoft }}>
        <div style={{ maxWidth: 1040, margin: "0 auto", padding: "72px 24px", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 48 }}>
          <Reveal>
            <h3 style={{ fontFamily: displayFont, fontSize: 22, fontWeight: 500, marginBottom: 20 }}>Competitive record</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {ACHIEVEMENTS.map((a, i) => (
                <li key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14.5, color: c.text }}>
                  <Trophy size={14} color={c.signal} style={{ flexShrink: 0 }} />
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 style={{ fontFamily: displayFont, fontSize: 22, fontWeight: 500, marginBottom: 20 }}>Outside the spreadsheet</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {INTERESTS.map((it, i) => (
                <div key={i} className="chip" style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 14px", borderRadius: 999, fontSize: 13.5, background: c.card }}>
                  <it.icon size={14} color={c.teal} /> {it.label}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ maxWidth: 1040, margin: "0 auto", padding: "96px 24px" }}>
        <Reveal>
          <div style={{ fontFamily: monoFont, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: c.teal, marginBottom: 18 }}>
            Let's talk
          </div>
          <h2 style={{ fontFamily: displayFont, fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 500, lineHeight: 1.1, maxWidth: 620, margin: 0 }}>
            Early in the career. Not early in the work ethic.
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 36, fontSize: 14 }}>
            <a href="mailto:2025.tanishag@isu.ac.in" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", borderBottom: `1px solid ${c.line}`, paddingBottom: 4 }}>
              <Mail size={15} color={c.signal} /> 2025.tanishag@isu.ac.in
            </a>
            <span style={{ display: "flex", alignItems: "center", gap: 8, color: c.textMut }}>
              <MapPin size={15} /> Navi Mumbai / Kharghar, Maharashtra
            </span>
          </div>
        </Reveal>
      </section>

      <footer style={{ borderTop: `1px solid ${c.line}`, padding: "24px", textAlign: "center", fontFamily: monoFont, fontSize: 11.5, color: c.textMut }}>
        Tanisha Gautam — Business Analytics, ITM Skills University — 2025–2028
      </footer>
    </div>
  );
}
