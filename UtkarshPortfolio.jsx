import { useState, useEffect, useRef } from "react";
import { Github, Mail, Phone, MapPin, ExternalLink, ChevronRight, Code2, Layers, Cpu, Database, Globe, TestTube, ArrowUpRight, Terminal, Zap } from "lucide-react";

// ── Data ──────────────────────────────────────────────────────────────────────
const SKILLS = [
  { icon: <Code2 size={20} />, category: "Programming & Core", pills: ["JavaScript ES6+", "HTML5", "CSS3", "TypeScript"] },
  { icon: <Layers size={20} />, category: "Frameworks & Libraries", pills: ["React.js", "React Router", "Context API"] },
  { icon: <Zap size={20} />, category: "UI Development", pills: ["Tailwind CSS", "Shadcn UI", "Responsive Design"] },
  { icon: <Database size={20} />, category: "State & Data Handling", pills: ["Redux", "Zustand", "TanStack Query"] },
  { icon: <Globe size={20} />, category: "API & Networking", pills: ["Axios", "Data Fetching", "Caching"] },
  { icon: <TestTube size={20} />, category: "Testing & Deployment", pills: ["Vitest", "React Testing Library", "Git", "Vercel", "Netlify"] },
];

const EXPERIENCE = [
  {
    date: "Jan 2025 — Jun 2025",
    company: "Yslogit",
    role: "Frontend Developer Intern",
    points: [
      "Built scalable, reusable UI components with React.js, Tailwind CSS, and Shadcn UI.",
      "Implemented Redux & Zustand state management for predictable data flow.",
      "Managed server-state with TanStack Query, improving caching performance.",
      "Developed responsive layouts for cross-browser and cross-device compatibility.",
      "Reduced unnecessary re-renders through component rendering optimisations.",
      "Wrote unit & component tests with Vitest and React Testing Library.",
      "Used Git/GitHub for version control, code reviews, and team collaboration.",
      "Deployed and tested frontend builds on Vercel and Netlify.",
    ],
  },
  {
    date: "Oct 2020 — Jun 2024",
    company: "G.H. Raisoni College, Pune",
    role: "B.Tech — Computer Science",
    points: [
      "Strong foundations in CS fundamentals, algorithms, and software engineering.",
      "Developed multiple academic and personal projects using modern web technologies.",
    ],
  },
];

const PROJECTS = [
  {
    num: "01",
    tag: "AI-Powered",
    name: "GenUI",
    desc: "An AI-powered web app that generates reusable React UI components from text prompts in real-time, integrating the Gemini AI API with responsive Tailwind styling.",
    stack: ["React.js", "Gemini AI API", "Tailwind CSS", "JavaScript"],
    color: "#00f5c4",
  },
  {
    num: "02",
    tag: "Full-Stack App",
    name: "ReactFlix",
    desc: "A responsive movie streaming app with real-time search, infinite scrolling, and video playback. TMDB API integration, Zustand state, TanStack Query, and Clerk auth.",
    stack: ["React 19", "TypeScript", "Zustand", "TanStack Query", "TMDB API", "Clerk"],
    color: "#7c6dff",
  },
];

// ── Hooks ─────────────────────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function useTypewriter(text, delay = 600, speed = 70) {
  const [display, setDisplay] = useState("");
  useEffect(() => {
    let i = 0;
    const t = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplay(text.slice(0, ++i));
        if (i >= text.length) clearInterval(interval);
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(t);
  }, [text, delay, speed]);
  return display;
}

// ── Sub-components ────────────────────────────────────────────────────────────
function Pill({ label }) {
  return (
    <span
      className="px-3 py-1 text-xs tracking-wider border transition-all duration-200 cursor-default"
      style={{
        background: "rgba(255,255,255,0.03)",
        borderColor: "rgba(255,255,255,0.08)",
        color: "#6b6b80",
        fontFamily: "'JetBrains Mono', monospace",
      }}
      onMouseEnter={e => {
        e.target.style.background = "rgba(0,245,196,0.08)";
        e.target.style.borderColor = "rgba(0,245,196,0.35)";
        e.target.style.color = "#00f5c4";
      }}
      onMouseLeave={e => {
        e.target.style.background = "rgba(255,255,255,0.03)";
        e.target.style.borderColor = "rgba(255,255,255,0.08)";
        e.target.style.color = "#6b6b80";
      }}
    >
      {label}
    </span>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-4" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
      <span className="text-xs tracking-widest uppercase" style={{ color: "#00f5c4" }}>{children}</span>
      <span className="h-px w-12 opacity-40" style={{ background: "#00f5c4" }} />
    </div>
  );
}

function Reveal({ children, delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ── Nav ───────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const links = ["Skills", "Experience", "Projects", "Contact"];
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-5 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(5,5,8,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
      }}
    >
      <a href="#" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.1rem", color: "#e8e8f0", textDecoration: "none" }}>
        UP<span style={{ color: "#00f5c4" }}>.</span>
      </a>
      <div className="flex gap-8">
        {links.map(l => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className="transition-colors duration-200"
            style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6b6b80", textDecoration: "none" }}
            onMouseEnter={e => (e.target.style.color = "#00f5c4")}
            onMouseLeave={e => (e.target.style.color = "#6b6b80")}
          >
            {l}
          </a>
        ))}
      </div>
    </nav>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────────
function CodeWindow() {
  const lines = [
    { n: 1, content: <span style={{ color: "#4a4a60", fontStyle: "italic" }}>// frontend developer</span> },
    { n: 2, content: null },
    { n: 3, content: <><span style={{ color: "#7c6dff" }}>const </span><span style={{ color: "#00f5c4" }}>developer</span> = {"{"}</> },
    { n: 4, content: <><span style={{ color: "#ff9f7a" }}>  name</span>: <span style={{ color: "#ffd080" }}>"Utkarsh Pankar"</span>,</> },
    { n: 5, content: <><span style={{ color: "#ff9f7a" }}>  role</span>: <span style={{ color: "#ffd080" }}>"Frontend Developer"</span>,</> },
    { n: 6, content: <><span style={{ color: "#ff9f7a" }}>  stack</span>: [</> },
    { n: 7, content: <><span style={{ color: "#ffd080" }}>    "React.js"</span>, <span style={{ color: "#ffd080" }}>"TypeScript"</span>,</> },
    { n: 8, content: <><span style={{ color: "#ffd080" }}>    "Zustand"</span>, <span style={{ color: "#ffd080" }}>"TanStack Query"</span></> },
    { n: 9, content: <>  ],</> },
    { n: 10, content: <><span style={{ color: "#ff9f7a" }}>  available</span>: <span style={{ color: "#7c6dff" }}>true</span></> },
    { n: 11, content: <>{"}"}</> },
    { n: 12, content: null },
    { n: 13, content: <><span style={{ color: "#7c6dff" }}>export default </span><span style={{ color: "#00f5c4" }}>developer</span>;</> },
  ];
  return (
    <div className="rounded-xl overflow-hidden shadow-2xl" style={{ background: "#0c0c12", border: "1px solid rgba(255,255,255,0.07)" }}>
      <div className="flex items-center gap-2 px-4 py-3" style={{ background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <span className="w-3 h-3 rounded-full" style={{ background: "#ff5f57" }} />
        <span className="w-3 h-3 rounded-full" style={{ background: "#febc2e" }} />
        <span className="w-3 h-3 rounded-full" style={{ background: "#28c840" }} />
        <span className="ml-3 text-xs" style={{ color: "#6b6b80", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em" }}>utkarsh.tsx</span>
      </div>
      <div className="p-6" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.73rem", lineHeight: "2" }}>
        {lines.map(l => (
          <div key={l.n} className="flex">
            <span className="mr-5 select-none w-4 text-right" style={{ color: "rgba(255,255,255,0.12)" }}>{l.n}</span>
            <span style={{ color: "#e8e8f0" }}>{l.content}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FloatBadge({ children, className = "" }) {
  return (
    <div
      className={`absolute flex items-center gap-2 px-4 py-2 rounded-lg text-xs ${className}`}
      style={{ background: "#0c0c12", border: "1px solid rgba(255,255,255,0.07)", color: "#e8e8f0", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.08em", animation: "float 3s ease-in-out infinite" }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#00f5c4" }} />
      {children}
    </div>
  );
}

function Hero() {
  const tag = useTypewriter("Available for opportunities", 700, 65);
  return (
    <section id="hero" className="min-h-screen flex items-center px-12 pt-28 pb-20" style={{ position: "relative", overflow: "hidden" }}>
      {/* ambient glow */}
      <div style={{ position: "absolute", top: "-200px", right: "-100px", width: "500px", height: "500px", background: "rgba(0,245,196,0.05)", borderRadius: "50%", filter: "blur(120px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "10%", left: "-100px", width: "400px", height: "400px", background: "rgba(124,109,255,0.05)", borderRadius: "50%", filter: "blur(100px)", pointerEvents: "none" }} />

      <div className="w-full max-w-6xl mx-auto grid grid-cols-2 gap-16 items-center" style={{ position: "relative", zIndex: 1 }}>
        {/* Left */}
        <div>
          <div className="flex items-center gap-2 mb-6" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#00f5c4", minHeight: "1.2em" }}>
            <span className="h-px w-8" style={{ background: "#00f5c4" }} />
            {tag}<span style={{ animation: "blink 1s step-end infinite" }}>_</span>
          </div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(3rem,6vw,5.5rem)", lineHeight: 0.92, letterSpacing: "-0.02em", color: "#e8e8f0", marginBottom: "24px" }}>
            Utkarsh<br />
            <span style={{ color: "#00f5c4" }}>Pankar</span>
            <br />
            <span style={{ color: "#6b6b80", fontSize: "0.55em", fontWeight: 600, letterSpacing: "0.02em" }}>Frontend Developer</span>
          </h1>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.83rem", lineHeight: 1.85, color: "#6b6b80", maxWidth: "400px", marginBottom: "40px" }}>
            Building pixel-perfect, performant web experiences with React.js. Specialising in scalable UI architecture, state management, and modern frontend tooling.
          </p>
          <div className="flex gap-4 flex-wrap">
            <a
              href="#projects"
              className="inline-block px-8 py-3 font-bold tracking-widest uppercase transition-all duration-200"
              style={{ background: "#00f5c4", color: "#050508", fontFamily: "'Syne', sans-serif", fontSize: "0.75rem", clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))", textDecoration: "none" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,245,196,0.3)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              View Work
            </a>
            <a
              href="mailto:utkarshpankar33@gmail.com"
              className="inline-block px-8 py-3 font-semibold tracking-widest uppercase transition-all duration-200"
              style={{ background: "transparent", color: "#e8e8f0", fontFamily: "'Syne', sans-serif", fontSize: "0.75rem", border: "1px solid rgba(255,255,255,0.1)", textDecoration: "none" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#00f5c4"; e.currentTarget.style.color = "#00f5c4"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#e8e8f0"; }}
            >
              Get In Touch
            </a>
          </div>
        </div>
        {/* Right */}
        <div style={{ position: "relative" }}>
          <CodeWindow />
          <FloatBadge className="-top-5 -right-5">React.js Expert</FloatBadge>
          <FloatBadge className="-bottom-5 -left-5" style={{ animationDelay: "1.2s" }}>Open to Opportunities</FloatBadge>
        </div>
      </div>

      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>
    </section>
  );
}

// ── Skills ────────────────────────────────────────────────────────────────────
function Skills() {
  return (
    <section id="skills" className="py-28 px-12" style={{ background: "#0c0c12" }}>
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionLabel>Technical Arsenal</SectionLabel>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(2rem,4vw,3.2rem)", lineHeight: 1.05, letterSpacing: "-0.02em", color: "#e8e8f0", marginBottom: "56px" }}>
            Skills &amp;<br />Technologies
          </h2>
        </Reveal>
        <div className="grid gap-px" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          {SKILLS.map((s, i) => (
            <Reveal key={s.category} delay={i * 80}>
              <div
                className="p-8 transition-all duration-300 group"
                style={{ background: "#050508", border: "1px solid rgba(255,255,255,0.05)", position: "relative", overflow: "hidden" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,245,196,0.2)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)"; }}
              >
                <div className="mb-4" style={{ color: "#00f5c4" }}>{s.icon}</div>
                <div className="mb-4 font-bold" style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.9rem", color: "#e8e8f0" }}>{s.category}</div>
                <div className="flex flex-wrap gap-2">
                  {s.pills.map(p => <Pill key={p} label={p} />)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Experience ────────────────────────────────────────────────────────────────
function Experience() {
  return (
    <section id="experience" className="py-28 px-12" style={{ background: "#050508" }}>
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionLabel>Career</SectionLabel>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(2rem,4vw,3.2rem)", lineHeight: 1.05, letterSpacing: "-0.02em", color: "#e8e8f0", marginBottom: "56px" }}>
            Work<br />Experience
          </h2>
        </Reveal>
        {EXPERIENCE.map((exp, i) => (
          <Reveal key={exp.company} delay={i * 100}>
            <div
              className="grid gap-12 py-12"
              style={{ gridTemplateColumns: "220px 1fr", borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div>
                <div className="mb-2 text-xs uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace", color: "#6b6b80" }}>{exp.date}</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#00f5c4" }}>{exp.company}</div>
              </div>
              <div>
                <div className="mb-5" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.35rem", color: "#e8e8f0" }}>{exp.role}</div>
                <ul className="space-y-2">
                  {exp.points.map((pt, j) => (
                    <li key={j} className="flex gap-3 text-sm" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.76rem", lineHeight: 1.75, color: "#6b6b80" }}>
                      <ChevronRight size={14} className="mt-1 shrink-0" style={{ color: "#00f5c4" }} />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }} />
      </div>
    </section>
  );
}

// ── Projects ──────────────────────────────────────────────────────────────────
function Projects() {
  return (
    <section id="projects" className="py-28 px-12" style={{ background: "#0c0c12" }}>
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionLabel>Portfolio</SectionLabel>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(2rem,4vw,3.2rem)", lineHeight: 1.05, letterSpacing: "-0.02em", color: "#e8e8f0", marginBottom: "56px" }}>
            Featured<br />Projects
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 gap-px">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 120}>
              <div
                className="p-10 transition-all duration-300"
                style={{ background: "#050508", border: "1px solid rgba(255,255,255,0.05)", position: "relative", overflow: "hidden", cursor: "default" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = `${p.color}33`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)"; }}
              >
                <div style={{ position: "absolute", top: 16, right: 20, fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "5rem", color: "rgba(255,255,255,0.03)", lineHeight: 1 }}>{p.num}</div>
                <div className="inline-block px-3 py-1 mb-5 text-xs tracking-widest uppercase" style={{ background: `${p.color}14`, border: `1px solid ${p.color}40`, color: p.color, fontFamily: "'JetBrains Mono', monospace" }}>{p.tag}</div>
                <div className="mb-4" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.7rem", color: "#e8e8f0" }}>{p.name}</div>
                <p className="mb-6 text-sm leading-relaxed" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.76rem", color: "#6b6b80", lineHeight: 1.8 }}>{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.stack.map(s => (
                    <span key={s} className="text-xs px-3 py-1" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: p.color, border: `1px solid ${p.color}40`, letterSpacing: "0.08em" }}>{s}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Contact ───────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const inputStyle = {
    width: "100%", padding: "13px 16px",
    background: "#0c0c12", border: "1px solid rgba(255,255,255,0.08)",
    color: "#e8e8f0", fontFamily: "'JetBrains Mono', monospace",
    fontSize: "0.8rem", outline: "none", borderRadius: 0,
  };

  const contactItems = [
    { icon: <Mail size={16} />, label: "utkarshpankar33@gmail.com", href: "mailto:utkarshpankar33@gmail.com" },
    { icon: <Phone size={16} />, label: "+91 92945 14076", href: "tel:+919294514076" },
    { icon: <Github size={16} />, label: "github.com/utkarshpankar", href: "https://github.com/utkarshpankar" },
    { icon: <MapPin size={16} />, label: "Pune, India", href: "#" },
  ];

  return (
    <section id="contact" className="py-28 px-12" style={{ background: "#050508" }}>
      <div className="max-w-6xl mx-auto grid grid-cols-2 gap-20 items-start">
        <Reveal>
          <SectionLabel>Get In Touch</SectionLabel>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(2rem,4vw,3.2rem)", lineHeight: 1.05, letterSpacing: "-0.02em", color: "#e8e8f0", marginBottom: "20px" }}>
            Let's Build<br />Something.
          </h2>
          <p className="mb-10" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.82rem", color: "#6b6b80", lineHeight: 1.85 }}>
            I'm currently open to new opportunities. Whether you have a project, a role, or just want to connect — reach out.
          </p>
          <div className="flex flex-col gap-3">
            {contactItems.map(c => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex items-center gap-4 px-5 py-4 transition-all duration-200"
                style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "#e8e8f0", border: "1px solid rgba(255,255,255,0.07)", textDecoration: "none" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#00f5c4"; e.currentTarget.style.color = "#00f5c4"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.color = "#e8e8f0"; }}
              >
                <span style={{ color: "#00f5c4" }}>{c.icon}</span>
                {c.label}
                <ArrowUpRight size={12} className="ml-auto" style={{ opacity: 0.4 }} />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          {sent ? (
            <div className="flex flex-col items-center justify-center h-64 gap-4">
              <div style={{ color: "#00f5c4", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.5rem" }}>Message Sent ✓</div>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.78rem", color: "#6b6b80" }}>Thanks! I'll get back to you soon.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {[
                { label: "Your Name", key: "name", type: "text", placeholder: "John Doe" },
                { label: "Email Address", key: "email", type: "email", placeholder: "john@company.com" },
              ].map(f => (
                <div key={f.key}>
                  <label className="block mb-2 text-xs tracking-widest uppercase" style={{ fontFamily: "'JetBrains Mono', monospace", color: "#6b6b80" }}>{f.label}</label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.key]}
                    onChange={e => setForm(v => ({ ...v, [f.key]: e.target.value }))}
                    style={inputStyle}
                    onFocus={e => (e.target.style.borderColor = "#00f5c4")}
                    onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                  />
                </div>
              ))}
              <div>
                <label className="block mb-2 text-xs tracking-widest uppercase" style={{ fontFamily: "'JetBrains Mono', monospace", color: "#6b6b80" }}>Message</label>
                <textarea
                  placeholder="Tell me about your project..."
                  rows={5}
                  value={form.message}
                  onChange={e => setForm(v => ({ ...v, message: e.target.value }))}
                  style={{ ...inputStyle, resize: "vertical" }}
                  onFocus={e => (e.target.style.borderColor = "#00f5c4")}
                  onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                />
              </div>
              <button
                onClick={() => { if (form.name && form.email && form.message) setSent(true); }}
                className="w-full py-4 font-bold tracking-widest uppercase transition-all duration-200"
                style={{ background: "#00f5c4", color: "#050508", fontFamily: "'Syne', sans-serif", fontSize: "0.78rem", border: "none", cursor: "pointer", clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))" }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,245,196,0.25)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                Send Message →
              </button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="px-12 py-8 flex items-center justify-between" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#6b6b80", letterSpacing: "0.08em" }}>
        © 2025 <span style={{ color: "#00f5c4" }}>Utkarsh Pankar</span>. Built with React.js
      </p>
      <div className="flex gap-4">
        <a href="mailto:utkarshpankar33@gmail.com" style={{ color: "#6b6b80" }} onMouseEnter={e => (e.currentTarget.style.color = "#00f5c4")} onMouseLeave={e => (e.currentTarget.style.color = "#6b6b80")}><Mail size={16} /></a>
        <a href="https://github.com/utkarshpankar" target="_blank" rel="noreferrer" style={{ color: "#6b6b80" }} onMouseEnter={e => (e.currentTarget.style.color = "#00f5c4")} onMouseLeave={e => (e.currentTarget.style.color = "#6b6b80")}><Github size={16} /></a>
      </div>
    </footer>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  useEffect(() => {
    const link1 = document.createElement("link");
    link1.rel = "preconnect"; link1.href = "https://fonts.googleapis.com";
    const link2 = document.createElement("link");
    link2.rel = "stylesheet";
    link2.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap";
    document.head.appendChild(link1);
    document.head.appendChild(link2);
    document.body.style.background = "#050508";
    document.body.style.margin = "0";
    document.body.style.overflowX = "hidden";
  }, []);

  return (
    <div style={{ background: "#050508", minHeight: "100vh", position: "relative" }}>
      {/* Noise texture */}
      <div style={{ position: "fixed", inset: 0, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E")`, pointerEvents: "none", zIndex: 9999, opacity: 0.35 }} />
      <Nav />
      <Hero />
      <div style={{ height: "1px", background: "rgba(255,255,255,0.06)", margin: "0 48px" }} />
      <Skills />
      <div style={{ height: "1px", background: "rgba(255,255,255,0.06)", margin: "0 48px" }} />
      <Experience />
      <div style={{ height: "1px", background: "rgba(255,255,255,0.06)", margin: "0 48px" }} />
      <Projects />
      <div style={{ height: "1px", background: "rgba(255,255,255,0.06)", margin: "0 48px" }} />
      <Contact />
      <Footer />
    </div>
  );
}
