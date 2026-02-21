import { useState, useEffect } from "react";
/* ─── COMPANY SVG LOGOS ──────────────────────────────────────── */
const Logo = ({ name }) => {
  const logos = {
    Accenture: (
      <svg viewBox="0 0 240 60" height="42" xmlns="http://www.w3.org/2000/svg">
        <text x="8" y="46" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="44" fill="#a100ff">&gt;</text>
        <text x="54" y="43" fontFamily="Arial,sans-serif" fontWeight="400" fontSize="26" fill="#a100ff">Accenture</text>
      </svg>
    ),
    Capgemini: (
      <svg viewBox="0 0 220 60" height="42" xmlns="http://www.w3.org/2000/svg">
        <text x="8" y="44" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="30" fill="#0070AD">Capgemini</text>
      </svg>
    ),
    "HCL Tech": (
      <svg viewBox="0 0 190 60" height="42" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="48" height="48" rx="6" fill="#0000A0"/>
        <text x="9" y="42" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="22" fill="#ffffff">HCL</text>
        <text x="64" y="42" fontFamily="Arial,sans-serif" fontWeight="600" fontSize="24" fill="#0000A0">Tech</text>
      </svg>
    ),
    Cognizant: (
      <svg viewBox="0 0 240 60" height="42" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="30" r="18" fill="#1a4ca1"/>
        <text x="12" y="37" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="20" fill="#ffffff">C</text>
        <text x="50" y="42" fontFamily="Arial,sans-serif" fontWeight="600" fontSize="22" fill="#1a4ca1">Cognizant</text>
      </svg>
    ),
    "Tech Mahindra": (
      <svg viewBox="0 0 260 60" height="42" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="8" width="9" height="44" fill="#c8102e"/>
        <rect x="19" y="8" width="9" height="44" fill="#c8102e"/>
        <rect x="32" y="8" width="9" height="44" fill="#c8102e"/>
        <text x="50" y="38" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="18" fill="#c8102e">Tech Mahindra</text>
      </svg>
    ),
    IBM: (
      <svg viewBox="0 0 130 60" height="42" xmlns="http://www.w3.org/2000/svg">
        <text x="4" y="50" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="52" fill="#0530ad" letterSpacing="2">IBM</text>
      </svg>
    ),
    Deloitte: (
      <svg viewBox="0 0 210 60" height="42" xmlns="http://www.w3.org/2000/svg">
        <text x="8" y="44" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="32" fill="#000000">Deloitte</text>
        <circle cx="194" cy="14" r="10" fill="#86BC25"/>
      </svg>
    ),
    Amazon: (
      <svg viewBox="0 0 180 60" height="42" xmlns="http://www.w3.org/2000/svg">
        <text x="6" y="38" fontFamily="Arial,sans-serif" fontWeight="900" fontSize="30" fill="#232F3E">amazon</text>
        <path d="M6 48 Q88 64 170 44" stroke="#FF9900" strokeWidth="4.5" fill="none" strokeLinecap="round"/>
        <polygon points="162,40 170,44 164,50" fill="#FF9900"/>
      </svg>
    ),
    Microsoft: (
      <svg viewBox="0 0 210 60" height="42" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="20" height="20" fill="#F25022"/>
        <rect x="29" y="6" width="20" height="20" fill="#7FBA00"/>
        <rect x="6" y="29" width="20" height="20" fill="#00A4EF"/>
        <rect x="29" y="29" width="20" height="20" fill="#FFB900"/>
        <text x="58" y="42" fontFamily="Arial,sans-serif" fontWeight="300" fontSize="22" fill="#737373">Microsoft</text>
      </svg>
    ),
  };
  return logos[name] || <span style={{fontWeight:800,fontSize:"1rem",color:"#333"}}>{name}</span>;
};


/* ─── GLOBAL STYLES ─────────────────────────────────────────── */
const G = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --navy:   #0b1628;
    --navy2:  #112240;
    --navy3:  #1a3256;
    --gold:   #c9a84c;
    --gold2:  #e8c96a;
    --gold3:  #f5e6b2;
    --cream:  #faf8f2;
    --white:  #ffffff;
    --muted:  rgba(255,255,255,0.55);
    --serif:  'Cormorant Garamond', Georgia, serif;
    --sans:   'DM Sans', sans-serif;
  }
  html { scroll-behavior: smooth; }
  body { font-family: var(--sans); background: var(--navy); color: var(--white); overflow-x: hidden; }

  /* scrollbar */
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: var(--navy); }
  ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 10px; }

  /* nav */
  .nav-link {
    font-family: var(--sans); font-size: 0.78rem; font-weight: 500;
    letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted);
    cursor: pointer; transition: color 0.25s; padding: 4px 0;
    border-bottom: 2px solid transparent;
  }
  .nav-link:hover, .nav-link.active { color: var(--gold); border-bottom-color: var(--gold); }

  /* buttons */
  .btn-gold {
    background: linear-gradient(135deg, var(--gold), #a07828);
    color: var(--navy); border: none; padding: 13px 34px;
    font-family: var(--sans); font-weight: 700; font-size: 0.82rem;
    letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer;
    transition: all 0.3s; clip-path: polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px));
    position: relative; overflow: hidden;
  }
  .btn-gold::after { content:''; position:absolute; inset:0; background:rgba(255,255,255,0); transition: background 0.3s; }
  .btn-gold:hover::after { background: rgba(255,255,255,0.12); }
  .btn-gold:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(201,168,76,0.4); }

  .btn-ghost {
    background: transparent; color: var(--gold); border: 1.5px solid var(--gold);
    padding: 12px 32px; font-family: var(--sans); font-weight: 600; font-size: 0.82rem;
    letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer; transition: all 0.3s;
  }
  .btn-ghost:hover { background: var(--gold); color: var(--navy); }

  /* cards */
  .card-glass {
    background: rgba(255,255,255,0.04); border: 1px solid rgba(201,168,76,0.2);
    backdrop-filter: blur(12px); transition: all 0.3s;
  }
  .card-glass:hover { background: rgba(255,255,255,0.08); border-color: rgba(201,168,76,0.5); transform: translateY(-5px); box-shadow: 0 20px 50px rgba(0,0,0,0.4); }

  /* section label */
  .sec-label {
    font-family: var(--sans); font-size: 0.7rem; font-weight: 700;
    letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold);
    display: flex; align-items: center; gap: 12px; margin-bottom: 12px;
  }
  .sec-label::before { content:''; display:block; width:40px; height:1px; background:var(--gold); }

  /* divider */
  .gold-line { width: 60px; height: 2px; background: linear-gradient(90deg, var(--gold), transparent); margin: 16px 0 36px; }

  /* grid helpers */
  .g2 { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
  .g3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; }
  .g4 { display: grid; grid-template-columns: repeat(4,1fr); gap: 20px; }

  @media(max-width:900px){ .g3{grid-template-columns:1fr 1fr;} .g4{grid-template-columns:1fr 1fr;} }
  @media(max-width:620px){ .g2,.g3,.g4{grid-template-columns:1fr;} }

  /* animations */
  @keyframes fadeUp   { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
  @keyframes float    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
  @keyframes shimmer  { 0%{background-position:200% center} 100%{background-position:-200% center} }
  @keyframes ticker   { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
  @keyframes pulse    { 0%,100%{opacity:1} 50%{opacity:0.5} }
  @keyframes rotateSlow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

  .afu { animation: fadeUp 0.7s ease both; }
  .afu1 { animation-delay: 0.1s; }
  .afu2 { animation-delay: 0.2s; }
  .afu3 { animation-delay: 0.3s; }
  .afu4 { animation-delay: 0.4s; }

  .shimmer-text {
    background: linear-gradient(90deg, var(--gold) 0%, var(--gold3) 40%, var(--gold) 60%, var(--gold2) 100%);
    background-size: 200% auto;
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    animation: shimmer 4s linear infinite;
  }

  /* form */
  .form-field {
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.12);
    color: white; padding: 13px 16px; width: 100%; font-family: var(--sans);
    font-size: 0.92rem; outline: none; transition: border-color 0.2s;
  }
  .form-field::placeholder { color: rgba(255,255,255,0.35); }
  .form-field:focus { border-color: var(--gold); background: rgba(255,255,255,0.08); }
  select.form-field option { background: var(--navy2); }

  /* tag */
  .tag {
    display: inline-block; padding: 4px 12px; font-size: 0.68rem; font-weight: 700;
    letter-spacing: 0.1em; text-transform: uppercase; border: 1px solid;
  }

  /* hexagon deco */
  .hex-bg {
    position: absolute; width: 500px; height: 500px; opacity: 0.04;
    background: repeating-linear-gradient(60deg,var(--gold) 0,var(--gold) 1px,transparent 1px,transparent 60px),
                repeating-linear-gradient(120deg,var(--gold) 0,var(--gold) 1px,transparent 1px,transparent 60px),
                repeating-linear-gradient(0deg,var(--gold) 0,var(--gold) 1px,transparent 1px,transparent 60px);
  }

  /* mobile menu */
  .mob-menu { display:none; flex-direction:column; gap:20px; position:fixed; inset:0; background:rgba(11,22,40,0.97); z-index:999; padding:100px 40px; }
  .mob-menu.open { display:flex; }
  .mob-link { font-size:1.6rem; font-family:var(--serif); color:var(--white); cursor:pointer; transition:color 0.2s; }
  .mob-link:hover { color:var(--gold); }

  /* youtube badge */
  .yt-badge { background:#ff0000; color:white; font-size:0.7rem; font-weight:700; padding:3px 8px; border-radius:2px; }
`;

/* ─── DATA ──────────────────────────────────────────────────── */
const TOPICS = [
  { icon: "🐍", title: "Python & SQL", desc: "Core programming & database fundamentals for every data engineer.", level: "Beginner" },
  { icon: "⚡", title: "Apache Spark & PySpark", desc: "Distributed computing & big data processing at enterprise scale.", level: "Intermediate" },
  { icon: "☁️", title: "Azure Data Engineering", desc: "ADF, ADLS, Synapse Analytics & Azure Databricks end-to-end.", level: "Intermediate" },
  { icon: "🟠", title: "AWS Data Services", desc: "Glue, Redshift, S3, Athena, EMR & the full AWS data stack.", level: "Intermediate" },
  { icon: "📡", title: "Kafka & Streaming", desc: "Real-time event streaming, topics, consumers & producers.", level: "Advanced" },
  { icon: "🏗️", title: "DBT & Data Warehousing", desc: "Modern data transformation, modeling & warehouse best practices.", level: "Intermediate" },
  { icon: "🌬️", title: "Airflow & Orchestration", desc: "DAG design, scheduling, monitoring & production pipelines.", level: "Advanced" },
  { icon: "🧱", title: "Databricks", desc: "Lakehouse architecture, Delta Lake, Unity Catalog & MLflow.", level: "Advanced" },
  { icon: "📊", title: "Power BI / Tableau", desc: "Data storytelling, dashboards & business intelligence reporting.", level: "Beginner" },
];

const SERVICES = [
  { icon: "▶️", title: "Free YouTube Content", desc: "Deep-dive tutorials, real project walkthroughs and concept explanations — free forever on Maithili Soft Tech YouTube.", cta: "Watch Now", link: "https://www.youtube.com/@MaithiliSoftTech" },
  { icon: "🖥️", title: "Live Online Batches", desc: "Instructor-led weekend & weekday batches with hands-on labs, Q&A sessions and peer learning.", cta: "Join Next Batch", link: "#contact" },
  { icon: "🎬", title: "Recorded Courses", desc: "Lifetime access to structured recorded modules. Learn at your own pace, revisit anytime.", cta: "Browse Courses", link: "#courses" },
  { icon: "🎯", title: "1-on-1 Mentorship", desc: "Personalised guidance sessions tailored to your career goals, project reviews and skill gaps.", cta: "Book Session", link: "#contact" },
  { icon: "📄", title: "Resume & Interview Prep", desc: "ATS-optimized resume building, mock technical interviews and real-world project talking points.", cta: "Get Started", link: "#contact" },
  { icon: "🤝", title: "Job Placement Support", desc: "Active referral network, job drives with hiring partners and post-placement follow-up.", cta: "Enquire Now", link: "#contact" },
];

const STATS = [
  { value: "15+", label: "Batches Trained" },
  { value: "7+", label: "Years IT Experience" },
  { value: "500+", label: "Students Placed" },
  { value: "9", label: "Topics Covered" },
];

const PLACEMENTS = [
  { co: "Accenture",     role: "Cloud Data Engineer",    pkg: "11 LPA" },
  { co: "Capgemini",     role: "Data Architect",          pkg: "12 LPA" },
  { co: "HCL Tech",      role: "Databricks Engineer",     pkg: "10.5 LPA" },
  { co: "Cognizant",     role: "Kafka Engineer",          pkg: "9.5 LPA" },
  { co: "Tech Mahindra", role: "Power BI Developer",      pkg: "8.5 LPA" },
  { co: "IBM",           role: "Data Pipeline Engineer",  pkg: "13 LPA" },
  { co: "Deloitte",      role: "Azure DE Consultant",     pkg: "14 LPA" },
  { co: "Amazon",        role: "Data Engineer (AWS)",     pkg: "18 LPA" },
  { co: "Microsoft",     role: "Azure Data Engineer",     pkg: "20 LPA" },
];

const TESTIMONIALS = [
  { name: "Rahul Verma", role: "Azure DE @ Infosys", av: "RV", stars: 5, text: "Coming from a manual testing background, I switched to Data Engineering after completing the Azure + PySpark batch. The trainer explains every concept with real project scenarios — not just theory. Got placed in 2 months!" },
  { name: "Sneha Patil", role: "Data Engineer @ TCS", av: "SP", stars: 5, text: "The live batch was incredibly structured. From Python basics to Databricks Lakehouse — everything was covered with industry use cases. The resume prep and mock interviews gave me so much confidence." },
  { name: "Aditya Kumar", role: "PySpark Dev @ Wipro", av: "AK", stars: 5, text: "I was a working professional with 3 years experience wanting to upskill. The weekend batch was perfect. The 1-on-1 mentorship helped me clear doubts specific to my existing project. 100% worth it." },
];

const BATCHES = [
  { name: "Azure Data Engineering — Batch 16", date: "March 10, 2025", time: "7:00 AM IST (Weekdays)", mode: "Live Online", seats: "12 seats left", hot: true },
  { name: "PySpark & Databricks — Batch 5", date: "March 22, 2025", time: "8:00 AM IST (Weekends)", mode: "Live Online", seats: "8 seats left", hot: false },
  { name: "Full Data Engineering Stack", date: "April 5, 2025", time: "7:30 PM IST (Weekdays)", mode: "Live Online", seats: "20 seats left", hot: false },
];

const BLOG = [
  { cat: "Career", title: "How I Transitioned from Manual Testing to Data Engineering", date: "Feb 10, 2025", min: "6 min" },
  { cat: "Tech", title: "PySpark vs Pandas: When to Use What in 2025", date: "Jan 28, 2025", min: "5 min" },
  { cat: "Azure", title: "Building End-to-End Azure Data Pipelines from Scratch", date: "Jan 14, 2025", min: "8 min" },
];

const NAV = ["Home", "About", "Courses", "Services", "Batches", "Placements", "Testimonials", "Blog", "Contact"];

/* ─── COMPONENT ─────────────────────────────────────────────── */
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", topic: "", type: "", msg: "" });
  const [sent, setSent] = useState(false);
  const [activeCourse, setActiveCourse] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const sid = (n) => n.toLowerCase();

  const levelColor = (l) => l === "Beginner" ? "#27ae60" : l === "Intermediate" ? "#e67e22" : "#e74c3c";

  return (
    <>
      <style>{G}</style>

      {/* ── MOBILE MENU ── */}
      <div className={`mob-menu ${menuOpen ? "open" : ""}`}>
        <div style={{ position: "absolute", top: 24, right: 28, fontSize: "1.8rem", cursor: "pointer", color: "var(--gold)" }} onClick={() => setMenuOpen(false)}>✕</div>
        {NAV.map(n => <div key={n} className="mob-link" onClick={() => go(sid(n))}>{n}</div>)}
      </div>

      {/* ── NAVBAR ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 900,
        padding: "0 5%",
        background: scrolled ? "rgba(11,22,40,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.2)" : "none",
        transition: "all 0.4s"
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <div onClick={() => go("home")} style={{ cursor: "pointer", display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
            <span style={{ fontFamily: "var(--serif)", fontSize: "1.45rem", fontWeight: 800, color: "var(--white)" }}>
              Maithili <span className="shimmer-text">Soft Tech</span>
            </span>
            <span style={{ fontSize: "0.6rem", letterSpacing: "0.18em", color: "var(--muted)", textTransform: "uppercase", fontFamily: "var(--sans)" }}>Data Engineering Excellence</span>
          </div>

          {/* Desktop nav */}
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            {NAV.slice(0, 7).map(n => (
              <span key={n} className={`nav-link ${activeNav === n ? "active" : ""}`} onClick={() => { setActiveNav(n); go(sid(n)); }}>{n}</span>
            ))}
            <button className="btn-gold" style={{ padding: "9px 22px", fontSize: "0.75rem" }} onClick={() => go("contact")}>Enroll Now</button>
          </div>

          {/* Hamburger */}
          <div style={{ display: "none", cursor: "pointer", flexDirection: "column", gap: 5, padding: 8 }} onClick={() => setMenuOpen(true)} id="ham">
            {[0,1,2].map(i => <div key={i} style={{ width: 24, height: 2, background: "var(--gold)" }} />)}
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", padding: "130px 5% 80px", background: "linear-gradient(135deg, #060e1a 0%, #0b1628 40%, #112240 100%)" }}>
        {/* Background decorations */}
        <div style={{ position: "absolute", top: "-20%", right: "-10%", width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-10%", left: "-5%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(201,168,76,0.06) 1px, transparent 1px)", backgroundSize: "50px 50px", pointerEvents: "none" }} />
        {/* Rotating ring */}
        <div style={{ position: "absolute", top: "15%", right: "8%", width: 320, height: 320, border: "1px solid rgba(201,168,76,0.12)", borderRadius: "50%", animation: "rotateSlow 40s linear infinite", pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: "10%", left: "10%", right: "10%", bottom: "10%", border: "1px solid rgba(201,168,76,0.08)", borderRadius: "50%" }} />
        </div>

        <div style={{ maxWidth: 1280, margin: "0 auto", width: "100%" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 60, alignItems: "center" }}>
            <div>
              {/* YouTube badge */}
              <div className="afu" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
                <span className="yt-badge">▶ YouTube</span>
                <a href="https://www.youtube.com/@MaithiliSoftTech" target="_blank" rel="noreferrer"
                  style={{ color: "var(--muted)", fontSize: "0.8rem", fontFamily: "var(--sans)", textDecoration: "none" }}>
                  @MaithiliSoftTech — Free Data Engineering Content
                </a>
              </div>

              <div className="sec-label afu afu1">Data Engineering Trainer</div>

              <h1 className="afu afu2" style={{ fontFamily: "var(--serif)", fontSize: "clamp(2.6rem, 5.5vw, 4.5rem)", fontWeight: 800, lineHeight: 1.1, marginBottom: 10 }}>
                Master Data Engineering
              </h1>
              <h1 className="afu afu2" style={{ fontFamily: "var(--serif)", fontSize: "clamp(2.6rem, 5.5vw, 4.5rem)", fontWeight: 800, lineHeight: 1.1, marginBottom: 28 }}>
                <span className="shimmer-text">From Scratch to Pro</span>
              </h1>

              <p className="afu afu3" style={{ fontSize: "1.05rem", color: "var(--muted)", lineHeight: 1.85, maxWidth: 560, marginBottom: 16, fontFamily: "var(--sans)", fontWeight: 300 }}>
                Learn from a Data Engineer with <strong style={{ color: "var(--gold)" }}>7+ years of IT experience</strong> and <strong style={{ color: "var(--gold)" }}>15+ successful training batches</strong>. Real projects. Industry tools. Guaranteed placement support.
              </p>
              <p className="afu afu3" style={{ fontSize: "0.88rem", color: "rgba(201,168,76,0.8)", fontFamily: "var(--sans)", marginBottom: 36, fontStyle: "italic" }}>
                Python • Spark • Azure • AWS • Kafka • DBT • Airflow • Databricks • Power BI
              </p>

              <div className="afu afu4" style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 52 }}>
                <button className="btn-gold" onClick={() => go("batches")}>Join Next Batch</button>
                <button className="btn-ghost" onClick={() => go("courses")}>Explore Curriculum</button>
                <a href="https://www.youtube.com/@MaithiliSoftTech" target="_blank" rel="noreferrer">
                  <button className="btn-ghost" style={{ borderColor: "#ff4444", color: "#ff4444" }}>▶ Free Videos</button>
                </a>
              </div>

              {/* Stats row */}
              <div className="afu afu4" style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
                {STATS.map(s => (
                  <div key={s.label}>
                    <div style={{ fontFamily: "var(--serif)", fontSize: "2.2rem", fontWeight: 800, color: "var(--gold)" }}>{s.value}</div>
                    <div style={{ fontSize: "0.72rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "var(--sans)" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right panel */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16, animation: "fadeUp 0.8s 0.35s both" }}>
              {/* Trainer card */}
              <div className="card-glass" style={{ padding: 28, borderLeft: "3px solid var(--gold)", position: "relative" }}>
                <div style={{ position: "absolute", top: 16, right: 16 }}>
                  <span style={{ background: "#27ae60", color: "white", fontSize: "0.65rem", padding: "3px 8px", fontFamily: "var(--sans)", fontWeight: 700, borderRadius: 2 }}>● LIVE BATCH OPEN</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
                  <div style={{ width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(135deg, var(--gold), #6b4f10)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.6rem", border: "2px solid var(--gold)", flexShrink: 0 }}>👨‍💻</div>
                  <div>
                    <div style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", fontWeight: 700, color: "var(--white)" }}>Your Trainer</div>
                    <div style={{ color: "var(--gold)", fontSize: "0.8rem", fontFamily: "var(--sans)" }}>Founder, Maithili Soft Tech</div>
                  </div>
                </div>
                {[
                  { icon: "💼", text: "7+ Years IT Industry Experience" },
                  { icon: "🎓", text: "15+ Batches Successfully Trained" },
                  { icon: "📍", text: "Hyderabad, India (Online Worldwide)" },
                  { icon: "▶️", text: "Active YouTube Educator" },
                ].map(f => (
                  <div key={f.text} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
                    <span style={{ fontSize: "1rem" }}>{f.icon}</span>
                    <span style={{ fontSize: "0.84rem", color: "rgba(255,255,255,0.75)", fontFamily: "var(--sans)" }}>{f.text}</span>
                  </div>
                ))}
              </div>

              {/* Tool badges */}
              <div className="card-glass" style={{ padding: 20 }}>
                <div style={{ fontSize: "0.7rem", color: "var(--gold)", fontFamily: "var(--sans)", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 14 }}>Tools & Technologies</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["Python", "SQL", "PySpark", "Spark", "Azure ADF", "Azure Synapse", "ADLS", "AWS Glue", "Redshift", "Kafka", "Airflow", "DBT", "Databricks", "Delta Lake", "Power BI", "Tableau"].map(t => (
                    <span key={t} className="tag" style={{ borderColor: "rgba(201,168,76,0.35)", color: "rgba(255,255,255,0.75)", fontSize: "0.65rem" }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TICKER ── */}
      <div style={{ background: "linear-gradient(90deg, var(--gold), #a07828, var(--gold))", padding: "11px 0", overflow: "hidden" }}>
        <div style={{ display: "flex" }}>
          <div style={{ display: "flex", gap: 60, animation: "ticker 22s linear infinite", whiteSpace: "nowrap" }}>
            {[...PLACEMENTS, ...PLACEMENTS].map((p, i) => (
              <span key={i} style={{ color: "var(--navy)", fontFamily: "var(--sans)", fontWeight: 600, fontSize: "0.82rem", letterSpacing: "0.05em" }}>
                ✦ {p.co} · {p.role} · {p.pkg} &nbsp;|&nbsp;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: "100px 5%", background: "var(--navy2)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div>
              <div className="sec-label">Who I Am</div>
              <h2 style={{ fontFamily: "var(--serif)", fontSize: "2.8rem", fontWeight: 800, lineHeight: 1.15, marginBottom: 0 }}>
                Real Experience.<br /><span className="shimmer-text">Real Results.</span>
              </h2>
              <div className="gold-line" />
              <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: 20, fontFamily: "var(--sans)", fontSize: "0.96rem" }}>
                I'm a Data Engineer with over <strong style={{ color: "var(--gold)" }}>7 years of hands-on industry experience</strong> — working across Azure, AWS, Apache Spark, Databricks, Kafka and more in production environments for global clients.
              </p>
              <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: 20, fontFamily: "var(--sans)", fontSize: "0.96rem" }}>
                After training <strong style={{ color: "var(--gold)" }}>15+ successful batches</strong> and seeing my students land roles at TCS, Infosys, Accenture and more, I founded <strong style={{ color: "var(--white)" }}>Maithili Soft Tech</strong> — a dedicated institute focused on practical, placement-driven Data Engineering education.
              </p>
              <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: 36, fontFamily: "var(--sans)", fontSize: "0.96rem" }}>
                I also run a <a href="https://www.youtube.com/@MaithiliSoftTech" target="_blank" rel="noreferrer" style={{ color: "#ff4444", textDecoration: "none", fontWeight: 600 }}>▶ YouTube channel</a> with free, in-depth tutorials — because quality education should be accessible to everyone.
              </p>
              <div style={{ display: "flex", gap: 16 }}>
                <button className="btn-gold" onClick={() => go("contact")}>Work With Me</button>
                <a href="https://www.youtube.com/@MaithiliSoftTech" target="_blank" rel="noreferrer">
                  <button className="btn-ghost" style={{ borderColor: "#ff4444", color: "#ff4444" }}>▶ YouTube Channel</button>
                </a>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { n: "15+", l: "Training Batches", i: "🎓", d: "Freshers & working professionals successfully trained" },
                { n: "7+", l: "Years Experience", i: "💼", d: "Production-grade Data Engineering in top IT firms" },
                { n: "9", l: "Topic Modules", i: "📚", d: "Comprehensive end-to-end Data Engineering curriculum" },
                { n: "500+", l: "Students Placed", i: "🚀", d: "Placed across MNCs with competitive packages" },
              ].map(s => (
                <div key={s.l} className="card-glass" style={{ padding: 24, borderTop: "2px solid var(--gold)" }}>
                  <div style={{ fontSize: "1.8rem", marginBottom: 8 }}>{s.i}</div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: "2rem", fontWeight: 800, color: "var(--gold)" }}>{s.n}</div>
                  <div style={{ fontFamily: "var(--sans)", fontWeight: 700, color: "var(--white)", fontSize: "0.85rem", marginBottom: 4 }}>{s.l}</div>
                  <div style={{ fontSize: "0.77rem", color: "var(--muted)", lineHeight: 1.6, fontFamily: "var(--sans)" }}>{s.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── COURSES ── */}
      <section id="courses" style={{ padding: "100px 5%", background: "var(--navy)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="sec-label" style={{ justifyContent: "center" }}>Curriculum</div>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "2.8rem", fontWeight: 800 }}>What You Will <span className="shimmer-text">Learn</span></h2>
            <div className="gold-line" style={{ margin: "16px auto 0" }} />
            <p style={{ color: "var(--muted)", maxWidth: 560, margin: "0 auto", fontFamily: "var(--sans)", lineHeight: 1.8, fontSize: "0.95rem" }}>
              Every module is built from real industry experience — not textbooks. You'll work on projects that mirror actual enterprise Data Engineering pipelines.
            </p>
          </div>
          <div className="g3">
            {TOPICS.map((t, i) => (
              <div key={t.title} className="card-glass" style={{ padding: 28, cursor: "pointer", borderTop: activeCourse === i ? "2px solid var(--gold)" : "2px solid transparent" }}
                onClick={() => setActiveCourse(activeCourse === i ? null : i)}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                  <span style={{ fontSize: "2rem" }}>{t.icon}</span>
                  <span className="tag" style={{ borderColor: levelColor(t.level), color: levelColor(t.level), fontSize: "0.6rem" }}>{t.level}</span>
                </div>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", fontWeight: 700, color: "var(--white)", marginBottom: 10 }}>{t.title}</h3>
                <p style={{ fontSize: "0.83rem", color: "var(--muted)", lineHeight: 1.7, fontFamily: "var(--sans)" }}>{t.desc}</p>
                {activeCourse === i && (
                  <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid rgba(201,168,76,0.2)" }}>
                    <button className="btn-gold" style={{ fontSize: "0.72rem", padding: "9px 18px" }} onClick={() => go("contact")}>Enquire About This Module</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" style={{ padding: "100px 5%", background: "var(--navy2)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="sec-label">How I Help</div>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "2.8rem", fontWeight: 800 }}>Services <span className="shimmer-text">Offered</span></h2>
          <div className="gold-line" />
          <div className="g3">
            {SERVICES.map(s => (
              <div key={s.title} className="card-glass" style={{ padding: 32 }}>
                <div style={{ fontSize: "2.2rem", marginBottom: 16 }}>{s.icon}</div>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.15rem", fontWeight: 700, color: "var(--white)", marginBottom: 12 }}>{s.title}</h3>
                <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.8, marginBottom: 24, fontFamily: "var(--sans)" }}>{s.desc}</p>
                <a href={s.link} target={s.link.startsWith("http") ? "_blank" : "_self"} rel="noreferrer" style={{ textDecoration: "none" }}>
                  <button className="btn-ghost" style={{ fontSize: "0.75rem", padding: "9px 20px" }}>{s.cta} →</button>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UPCOMING BATCHES ── */}
      <section id="batches" style={{ padding: "100px 5%", background: "var(--navy)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="sec-label">Limited Seats</div>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "2.8rem", fontWeight: 800 }}>Upcoming <span className="shimmer-text">Batches</span></h2>
          <div className="gold-line" />
          <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 860 }}>
            {BATCHES.map(b => (
              <div key={b.name} className="card-glass" style={{ padding: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20, borderLeft: b.hot ? "3px solid var(--gold)" : "3px solid rgba(255,255,255,0.1)" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                    <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", fontWeight: 700, color: "var(--white)" }}>{b.name}</h3>
                    {b.hot && <span style={{ background: "#c0392b", color: "white", fontSize: "0.6rem", padding: "2px 8px", fontFamily: "var(--sans)", fontWeight: 700, borderRadius: 2 }}>HOT</span>}
                  </div>
                  <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                    {[{ i: "📅", v: b.date }, { i: "🕐", v: b.time }, { i: "💻", v: b.mode }].map(x => (
                      <span key={x.v} style={{ fontSize: "0.8rem", color: "var(--muted)", fontFamily: "var(--sans)" }}>{x.i} {x.v}</span>
                    ))}
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
                  <span style={{ color: "#e74c3c", fontSize: "0.75rem", fontFamily: "var(--sans)", fontWeight: 600, animation: "pulse 2s infinite" }}>🔴 {b.seats}</span>
                  <button className="btn-gold" style={{ fontSize: "0.75rem", padding: "10px 20px" }} onClick={() => go("contact")}>Reserve Seat</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PLACEMENTS ── */}
      <section id="placements" style={{ padding: "100px 5%", background: "var(--navy2)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="sec-label">Track Record</div>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "2.8rem", fontWeight: 800 }}>Student <span className="shimmer-text">Placements</span></h2>
          <div className="gold-line" />
          <div className="g3">
            {PLACEMENTS.map(p => (
              <div key={p.co} className="card-glass" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ width: "100%", height: 80, background: "#ffffff", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", padding: "12px 20px" }}>
                  <Logo name={p.co} />
                </div>
                <div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: "1rem", fontWeight: 700, color: "var(--white)", marginBottom: 4 }}>{p.co}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--muted)", fontFamily: "var(--sans)", marginBottom: 8 }}>{p.role}</div>
                  <div style={{ color: "var(--gold)", fontWeight: 700, fontFamily: "var(--sans)", fontSize: "0.95rem" }}>&#8377; {p.pkg}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, padding: 20, background: "rgba(201,168,76,0.07)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: 2 }}>
            <p style={{ color: "var(--muted)", fontFamily: "var(--sans)", fontSize: "0.82rem", textAlign: "center" }}>
              ✦ These represent a sample of recent placements. Full placement records shared during counselling sessions.
            </p>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" style={{ padding: "100px 5%", background: "var(--navy)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="sec-label">Student Stories</div>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "2.8rem", fontWeight: 800 }}>What Students <span className="shimmer-text">Say</span></h2>
          <div className="gold-line" />
          <div className="g3">
            {TESTIMONIALS.map(t => (
              <div key={t.name} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.15)", padding: 32, borderTop: "3px solid var(--gold)" }}>
                <div style={{ color: "var(--gold)", fontSize: "2.5rem", fontFamily: "serif", lineHeight: 1, marginBottom: 16 }}>"</div>
                <div style={{ display: "flex", gap: 2, marginBottom: 16 }}>
                  {Array(t.stars).fill(0).map((_, i) => <span key={i} style={{ color: "var(--gold)", fontSize: "0.9rem" }}>★</span>)}
                </div>
                <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.85, fontFamily: "var(--sans)", fontSize: "0.9rem", marginBottom: 24, fontStyle: "italic" }}>{t.text}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12, borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 20 }}>
                  <div style={{ width: 42, height: 42, borderRadius: "50%", background: "linear-gradient(135deg, var(--gold), #6b4f10)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--navy)", fontWeight: 800, fontSize: "0.8rem", fontFamily: "var(--sans)", flexShrink: 0 }}>{t.av}</div>
                  <div>
                    <div style={{ fontFamily: "var(--serif)", fontWeight: 700, color: "var(--white)", fontSize: "0.95rem" }}>{t.name}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--gold)", fontFamily: "var(--sans)", fontWeight: 600 }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG ── */}
      <section id="blog" style={{ padding: "100px 5%", background: "var(--navy2)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 20 }}>
            <div>
              <div className="sec-label">Knowledge Hub</div>
              <h2 style={{ fontFamily: "var(--serif)", fontSize: "2.8rem", fontWeight: 800 }}>Blog & <span className="shimmer-text">Resources</span></h2>
              <div className="gold-line" style={{ marginBottom: 0 }} />
            </div>
            <a href="https://www.youtube.com/@MaithiliSoftTech" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
              <button className="btn-ghost" style={{ borderColor: "#ff4444", color: "#ff4444" }}>▶ Watch Free Videos</button>
            </a>
          </div>
          <div className="g3">
            {BLOG.map(b => (
              <div key={b.title} className="card-glass" style={{ cursor: "pointer", overflow: "hidden" }}>
                <div style={{ height: 160, background: "linear-gradient(135deg, var(--navy3), var(--navy))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3.5rem", borderBottom: "1px solid rgba(201,168,76,0.15)" }}>
                  {b.cat === "Career" ? "🎯" : b.cat === "Tech" ? "⚡" : "☁️"}
                </div>
                <div style={{ padding: 24 }}>
                  <span className="tag" style={{ borderColor: "var(--gold)", color: "var(--gold)", marginBottom: 14, display: "inline-block" }}>{b.cat}</span>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.05rem", fontWeight: 700, color: "var(--white)", marginBottom: 10, lineHeight: 1.4 }}>{b.title}</h3>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted)", fontFamily: "var(--sans)" }}>{b.date} · {b.min} read</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── YOUTUBE CTA ── */}
      <section style={{ padding: "70px 5%", background: "linear-gradient(135deg, #1a0a0a, #2d0f0f, #1a0a0a)", borderTop: "1px solid rgba(255,68,68,0.2)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: "3rem", marginBottom: 16 }}>▶</div>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "2.2rem", fontWeight: 800, color: "var(--white)", marginBottom: 16 }}>
            Start Learning for <span style={{ color: "#ff4444" }}>Free</span> on YouTube
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--sans)", marginBottom: 32, lineHeight: 1.8 }}>
            Explore free tutorials on Python, PySpark, Azure, Spark and more on the Maithili Soft Tech YouTube channel. Subscribe and stay updated.
          </p>
          <a href="https://www.youtube.com/@MaithiliSoftTech" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
            <button style={{ background: "#ff0000", color: "white", border: "none", padding: "14px 36px", fontFamily: "var(--sans)", fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s" }}
              onMouseEnter={e => e.target.style.background = "#cc0000"}
              onMouseLeave={e => e.target.style.background = "#ff0000"}>
              ▶ Subscribe to Maithili Soft Tech
            </button>
          </a>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "100px 5%", background: "var(--navy)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 80 }}>
            {/* Left */}
            <div>
              <div className="sec-label">Get In Touch</div>
              <h2 style={{ fontFamily: "var(--serif)", fontSize: "2.8rem", fontWeight: 800, lineHeight: 1.15 }}>
                Start Your <span className="shimmer-text">Journey</span> Today
              </h2>
              <div className="gold-line" />
              <p style={{ color: "var(--muted)", lineHeight: 1.9, fontFamily: "var(--sans)", marginBottom: 40, fontSize: "0.95rem" }}>
                Have questions about a course, batch schedule, or pricing? Fill out the form and I'll personally get back to you within 24 hours.
              </p>
              {[
                { i: "\uD83D\uDCE7", l: "Email", v: "saidugolla5@gmail.com" },
                { i: "\uD83D\uDCDE", l: "Phone / WhatsApp", v: "+91 90143 97303" },
                { i: "\uD83D\uDCCD", l: "Location", v: "Hyderabad,Bangalore,Chennai,Mumbai, India (Online Worldwide)" },
                { i: "\u25B6", l: "YouTube", v: "youtube.com/@MaithiliSoftTech" },
                { i: "\uD83D\uDD50", l: "Response Time", v: "Within 24 hours on weekdays" },
              ].map(c => (
                <div key={c.l} style={{ display: "flex", gap: 16, marginBottom: 22, alignItems: "flex-start" }}>
                  <span style={{ fontSize: "1.1rem", marginTop: 2 }}>{c.i}</span>
                  <div>
                    <div style={{ fontSize: "0.68rem", color: "var(--gold)", fontFamily: "var(--sans)", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}>{c.l}</div>
                    <div style={{ color: "rgba(255,255,255,0.8)", fontFamily: "var(--sans)", fontSize: "0.9rem" }}>{c.v}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right — Form */}
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.2)", padding: 40 }}>
              {sent ? (
                <div style={{ textAlign: "center", padding: "60px 20px" }}>
                  <div style={{ fontSize: "4rem", marginBottom: 20 }}>✅</div>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.6rem", color: "var(--gold)", marginBottom: 14 }}>Enquiry Received!</h3>
                  <p style={{ color: "var(--muted)", fontFamily: "var(--sans)", lineHeight: 1.8 }}>
                    Thank you for reaching out to Maithili Soft Tech. I'll personally review your enquiry and get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.5rem", color: "var(--white)", marginBottom: 28, borderBottom: "1px solid rgba(201,168,76,0.2)", paddingBottom: 16 }}>Enquiry Form</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <div className="g2">
                      <input className="form-field" placeholder="Full Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                      <input className="form-field" placeholder="Phone / WhatsApp *" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                    </div>
                    <input className="form-field" placeholder="Email Address *" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                    <select className="form-field" value={form.topic} onChange={e => setForm({ ...form, topic: e.target.value })}>
                      <option value="">Select Course / Topic</option>
                      {TOPICS.map(t => <option key={t.title} value={t.title}>{t.title}</option>)}
                    </select>
                    <select className="form-field" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                      <option value="">I'm interested in...</option>
                      {SERVICES.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                    </select>
                    <textarea className="form-field" placeholder="Your message or questions..." rows={4} value={form.msg} onChange={e => setForm({ ...form, msg: e.target.value })} style={{ resize: "vertical" }} />
                    <button className="btn-gold" style={{ width: "100%", padding: "14px" }}
                      onClick={() => { if (form.name && form.email) setSent(true); }}>
                      Submit Enquiry →
                    </button>
                    <p style={{ textAlign: "center", fontSize: "0.75rem", color: "var(--muted)", fontFamily: "var(--sans)" }}>
                      Or WhatsApp directly for faster response
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#050d18", padding: "48px 5%", borderTop: "1px solid rgba(201,168,76,0.15)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24, marginBottom: 32 }}>
            <div>
              <div style={{ fontFamily: "var(--serif)", fontSize: "1.4rem", fontWeight: 800, color: "var(--white)" }}>
                Maithili <span className="shimmer-text">Soft Tech</span>
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--muted)", fontFamily: "var(--sans)", letterSpacing: "0.12em", textTransform: "uppercase" }}>Data Engineering Excellence</div>
            </div>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              {NAV.map(n => (
                <span key={n} style={{ color: "var(--muted)", fontSize: "0.78rem", cursor: "pointer", fontFamily: "var(--sans)", transition: "color 0.2s" }}
                  onClick={() => go(sid(n))}
                  onMouseEnter={e => e.target.style.color = "var(--gold)"}
                  onMouseLeave={e => e.target.style.color = "var(--muted)"}>
                  {n}
                </span>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <p style={{ color: "rgba(255,255,255,0.3)", fontFamily: "var(--sans)", fontSize: "0.78rem" }}>
              © 2025 Maithili Soft Tech. All rights reserved.
            </p>
            <div style={{ display: "flex", gap: 20 }}>
              <a href="https://www.youtube.com/@MaithiliSoftTech" target="_blank" rel="noreferrer" style={{ color: "#ff4444", fontSize: "0.78rem", fontFamily: "var(--sans)", textDecoration: "none" }}>▶ YouTube</a>
              <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.78rem", fontFamily: "var(--sans)" }}>Privacy Policy</span>
              <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.78rem", fontFamily: "var(--sans)" }}>Terms of Use</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
