import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useInView } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  Github,
  MapPin,
  Terminal,
  Code2,
  Server,
  Globe,
  Cpu,
  Star,
  GitBranch,
  ExternalLink,
} from "lucide-react";

const MONO = { fontFamily: "'JetBrains Mono', monospace" };
const DISPLAY = { fontFamily: "'Outfit', sans-serif" };
const BODY = { fontFamily: "'Inter', sans-serif" };

const NAV = ["Projects", "Skills", "Experience", "Contact"];

const TECH_STACK = [
  { group: "Frontend", icon: Globe, items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"] },
  { group: "Backend", icon: Server, items: ["Java", "Spring Boot", "Node.js", "Express.js", "REST API"] },
  { group: "Database", icon: Cpu, items: ["MySQL", "SQL Server", "MongoDB"] },
  { group: "DevOps / Cloud", icon: Terminal, items: ["Git", "GitHub"] },
  { group: "Tools & Practices", icon: Code2, items: ["OOP", "Data Structures", "Algorithms", "RESTful API Design", "Git Workflow"] },
];

const PROJECTS: {
  id: string;
  name: string;
  type: string;
  stack: string[];
  stars: number;
  desc: string;
  live: boolean;
  oss: boolean;
  githubUrl: string;
  liveUrl: string;
}[] = [
  {
    id: "01",
    name: "Career Roadmap AI",
    type: "Full-stack Career Planning Platform",
    stack: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL", "AI"],
    stars: 0,
    desc: "A personalized career planning platform featuring skill-gap analysis, dynamic learning roadmaps, an AI mentor, GitHub portfolio synchronization, and role-based administration.",
    live: true,
    oss: true,
    githubUrl: "https://github.com/vthong272/career-roadmap-ai",
    liveUrl: "https://career-roadmap-ai-frontend.vercel.app",
  },
];

const EXPERIENCE = [
  {
    role: "Software Engineering Student",
    company: "FPT University",
    period: "2024 — Present",
    location: "Ho Chi Minh City, Vietnam",
    stack: ["Java", "C", "JavaScript", "HTML", "CSS", "SQL"],
    points: [],
  },
];

const CERTS: { name: string; year: string }[] = [];

const STATS: { v: number; suffix: string; l: string }[] = [];

const SOCIAL_LINKS = [
  { icon: Github, label: "GitHub", href: "https://github.com/vthong272" },
];

// --- Custom cursor ---
function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const raf = useRef<number>(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMove);

    const tick = () => {
      if (dot.current) {
        dot.current.style.transform = `translate(${pos.current.x - 4}px, ${pos.current.y - 4}px)`;
      }
      if (ring.current) {
        ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12;
        ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12;
        ring.current.style.transform = `translate(${ringPos.current.x - 20}px, ${ringPos.current.y - 20}px)`;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div
        ref={dot}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-primary z-[999] pointer-events-none"
        style={{ willChange: "transform" }}
      />
      <div
        ref={ring}
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-primary/50 z-[998] pointer-events-none"
        style={{ willChange: "transform", transition: "none" }}
      />
    </>
  );
}

// --- Animated counter ---
function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(ease * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);

  const display = target >= 1000 ? (val / 1000).toFixed(1) + "k" : String(val);

  return <span ref={ref}>{display}{suffix}</span>;
}

// --- Typing effect ---
function Typewriter({ lines, speed = 38 }: { lines: string[]; speed?: number }) {
  const [displayed, setDisplayed] = useState<string[]>([]);
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    if (lineIdx >= lines.length) return;
    if (charIdx <= lines[lineIdx].length) {
      const t = setTimeout(() => {
        setDisplayed((prev) => {
          const next = [...prev];
          next[lineIdx] = lines[lineIdx].slice(0, charIdx);
          return next;
        });
        setCharIdx((c) => c + 1);
      }, speed);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setLineIdx((l) => l + 1);
        setCharIdx(0);
      }, 320);
      return () => clearTimeout(t);
    }
  }, [charIdx, lineIdx, lines, speed]);

  return (
    <>
      {lines.map((_, i) => (
        <span key={i}>{displayed[i] ?? ""}</span>
      ))}
    </>
  );
}

// --- Glitch text ---
function GlitchText({ children }: { children: string }) {
  return (
    <span className="relative inline-block group">
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden
        className="absolute inset-0 text-primary opacity-0 group-hover:opacity-80 transition-opacity duration-100"
        style={{ clipPath: "inset(20% 0 60% 0)", transform: "translateX(-2px)" }}
      >
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 text-cyan-300 opacity-0 group-hover:opacity-60 transition-opacity duration-75"
        style={{ clipPath: "inset(55% 0 20% 0)", transform: "translateX(2px)" }}
      >
        {children}
      </span>
    </span>
  );
}

// --- Fade-in section wrapper ---
function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// --- Particle canvas background ---
function ParticleField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    let w = (c.width = window.innerWidth);
    let h = (c.height = window.innerHeight);
    const onResize = () => {
      w = c.width = window.innerWidth;
      h = c.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const COUNT = 55;
    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.5 + 0.4,
    }));

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,229,195,0.35)";
        ctx.fill();
      });

      // connect close particles
      for (let i = 0; i < COUNT; i++) {
        for (let j = i + 1; j < COUNT; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0,229,195,${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      className="absolute inset-0 pointer-events-none z-0"
      style={{ opacity: 0.7 }}
    />
  );
}

export default function App() {
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState(0);
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  const terminalLines = [
    "$ whoami",
    "  Thông Phan — Full-stack Developer",
    "$ cat availability.txt",
    "  Available for Internship",
    "  Remote: Yes ✓",
    "$ _",
  ];

  return (
    <div className="min-h-screen bg-background text-foreground" style={BODY}>
      <CustomCursor />

      {/* Scanline */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.025]"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, #00e5c3 2px, #00e5c3 3px)",
          backgroundSize: "100% 3px",
        }}
      />

      {/* NAV */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 border-b transition-all duration-300 ${
          navScrolled
            ? "border-border bg-background/95 backdrop-blur-md shadow-lg shadow-black/30"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="flex items-center gap-3">
          <motion.div
            className="w-2 h-2 rounded-full bg-primary"
            animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
          <span className="text-xs text-primary tracking-widest uppercase" style={MONO}>
            thongdev
          </span>
        </div>
        <ul className="hidden md:flex gap-8">
          {NAV.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.07 }}
            >
              <button
                onClick={() => scrollTo(item)}
                className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200 tracking-wider uppercase relative group"
                style={MONO}
              >
                {item}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
              </button>
            </motion.li>
          ))}
        </ul>
        <motion.a
          href="mailto:thongvinh2@gmail.com"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 text-xs px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/80 transition-all duration-200 font-medium uppercase tracking-wider"
          style={{ ...MONO, borderRadius: 0 }}
        >
          <Mail size={11} /> Hire me
        </motion.a>
      </motion.nav>

      {/* HERO */}
      <section className="relative pt-32 pb-20 px-6 md:px-12 lg:px-20 overflow-hidden min-h-screen flex flex-col justify-center">
        <ParticleField />

        {/* grid bg */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#00e5c3 1px, transparent 1px), linear-gradient(90deg, #00e5c3 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* radial glow */}
        <div
          className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(0,229,195,0.07) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="text-primary" style={MONO}>&gt;_</span>
            <span className="text-xs text-muted-foreground tracking-widest uppercase" style={MONO}>
              Full-stack Developer
            </span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-6xl sm:text-8xl lg:text-[10rem] font-black leading-none tracking-tight mb-8"
              style={DISPLAY}
            >
              <GlitchText>Thông</GlitchText>
              <br />
              <motion.span
                className="text-primary inline-block"
                animate={{ textShadow: ["0 0 20px rgba(0,229,195,0.3)", "0 0 60px rgba(0,229,195,0.6)", "0 0 20px rgba(0,229,195,0.3)"] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              >
                <GlitchText>Phan</GlitchText>
              </motion.span>
              <span className="text-muted-foreground/20">.</span>
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="grid md:grid-cols-[1fr_auto] gap-8 items-end"
          >
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-light max-w-xl">
              I am a Software Engineering student passionate about Backend Development, Web Applications, and Software Architecture. I enjoy building practical applications using Java, JavaScript, Node.js, and modern web technologies. My goal is to become a professional Full-stack Engineer and continuously improve my problem-solving and system design skills.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex gap-3">
                {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.92 }}
                    className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200"
                  >
                    <Icon size={16} />
                  </motion.a>
                ))}
              </div>
              <div className="text-xs text-muted-foreground flex items-center gap-2" style={MONO}>
                <MapPin size={11} className="text-primary" />
                District 7, Ho Chi Minh City, Vietnam
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          {STATS.length > 0 && <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-0 border border-border"
          >
            {STATS.map(({ v, suffix, l }) => (
              <div key={l} className="p-6 border-r border-border last:border-r-0 group hover:bg-primary/5 transition-colors duration-300">
                <p className="text-2xl md:text-3xl font-black text-primary mb-1 group-hover:scale-105 transition-transform duration-200 origin-left" style={DISPLAY}>
                  <Counter target={v} suffix={suffix} />
                </p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest" style={MONO}>{l}</p>
              </div>
            ))}
          </motion.div>}
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] text-muted-foreground uppercase tracking-widest" style={MONO}>scroll</span>
          <motion.div
            className="w-px h-10 bg-gradient-to-b from-primary to-transparent"
            animate={{ scaleY: [0, 1, 0], originY: 0 }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          />
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-6 md:px-12 lg:px-20 py-20 border-t border-border">
        <FadeIn>
          <div className="flex items-baseline justify-between mb-12">
            <h2 className="text-3xl md:text-4xl font-black" style={DISPLAY}>Projects</h2>
            <span className="text-xs text-muted-foreground" style={MONO}>{PROJECTS.length} total</span>
          </div>
        </FadeIn>

        <div className="space-y-0 divide-y divide-border border-y border-border">
          {PROJECTS.map((p, idx) => (
            <FadeIn key={p.id} delay={idx * 0.08}>
              <motion.div
                onMouseEnter={() => setActiveProject(p.id)}
                onMouseLeave={() => setActiveProject(null)}
                animate={{
                  opacity: activeProject && activeProject !== p.id ? 0.25 : 1,
                }}
                transition={{ duration: 0.2 }}
                className="py-8 grid md:grid-cols-[48px_1fr_auto] gap-4 md:gap-8 cursor-pointer group"
              >
                <span className="text-[10px] text-primary pt-1 hidden md:block" style={MONO}>{p.id}</span>
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-lg md:text-xl font-bold group-hover:text-primary transition-colors duration-200" style={DISPLAY}>{p.name}</h3>
                    {p.oss && (
                      <motion.span
                        whileHover={{ scale: 1.05 }}
                        className="text-[10px] px-2 py-0.5 border border-primary/40 text-primary uppercase tracking-wider"
                        style={MONO}
                      >
                        Open Source
                      </motion.span>
                    )}
                    {p.live && (
                      <span className="text-[10px] px-2 py-0.5 border border-border text-muted-foreground uppercase tracking-wider flex items-center gap-1" style={MONO}>
                        <motion.span
                          className="w-1.5 h-1.5 rounded-full bg-primary inline-block"
                          animate={{ opacity: [1, 0.3, 1] }}
                          transition={{ repeat: Infinity, duration: 1.5 }}
                        />
                        Live
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-muted-foreground mb-3 uppercase tracking-widest" style={MONO}>{p.type}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed font-light max-w-2xl mb-4">{p.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="text-[10px] px-2.5 py-1 bg-secondary text-muted-foreground hover:text-foreground uppercase tracking-wide border border-border hover:border-primary/50 hover:bg-primary/10 transition-colors duration-150"
                        style={MONO}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3">
                  {p.stars > 0 && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground" style={MONO}>
                      <Star size={11} className="text-primary" />
                      {p.stars.toLocaleString()}
                    </div>
                  )}
                  <div className="flex gap-2">
                    {p.oss && (
                      <motion.a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${p.name} source code on GitHub`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-8 h-8 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                      >
                        <Github size={13} />
                      </motion.a>
                    )}
                    {p.live && (
                      <motion.a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${p.name} live demo`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-8 h-8 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                      >
                        <ExternalLink size={13} />
                      </motion.a>
                    )}
                    <motion.div
                      className={activeProject === p.id ? "text-primary" : "text-muted-foreground"}
                      animate={activeProject === p.id ? { x: 4, y: -4 } : { x: 0, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowUpRight size={16} />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="px-6 md:px-12 lg:px-20 py-20 border-t border-border">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-black mb-12" style={DISPLAY}>Tech Stack</h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex gap-0 border border-border mb-0 overflow-x-auto">
            {TECH_STACK.map(({ group, icon: Icon }, i) => (
              <motion.button
                key={group}
                onClick={() => setActiveTab(i)}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-2 px-5 py-3 text-[11px] uppercase tracking-widest whitespace-nowrap transition-colors duration-150 border-r border-border last:border-r-0 ${
                  activeTab === i ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-primary/5 hover:text-foreground"
                }`}
                style={MONO}
              >
                <Icon size={12} />
                {group}
              </motion.button>
            ))}
          </div>

          <div className="border border-t-0 border-border p-8">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex flex-wrap gap-3"
            >
              {TECH_STACK[activeTab].items.map((item, i) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ scale: 1.06 }}
                  className="px-4 py-2.5 border border-primary/30 text-foreground text-sm bg-primary/5 hover:bg-primary/15 hover:border-primary/60 transition-colors duration-150 cursor-default"
                  style={MONO}
                >
                  {item}
                </motion.span>
              ))}
            </motion.div>

            <div
              className="mt-8 p-4 bg-secondary border border-border text-xs leading-6 text-muted-foreground overflow-x-auto"
              style={MONO}
            >
              <span className="text-muted-foreground/50">// current focus</span>
              <br />
              <span className="text-primary">const</span>{" "}
              <span className="text-foreground">learning</span>{" "}
              <span className="text-muted-foreground">=</span>{" "}
              <span className="text-muted-foreground">[</span>
              <br />
              {"  "}<span className="text-muted-foreground/70">"Spring Boot"</span>
              <span className="text-muted-foreground">,</span>{" "}
              <span className="text-muted-foreground/70">"System Design"</span>
              <span className="text-muted-foreground">,</span>{" "}
              <span className="text-muted-foreground/70">"Docker"</span>
              <span className="text-muted-foreground">,</span>
              <br />
              {"  "}<span className="text-muted-foreground/70">"Backend Architecture"</span>
              <br />
              <span className="text-muted-foreground">];</span>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.2} className="mt-10">
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-5" style={MONO}>Certifications</p>
          <div className="grid sm:grid-cols-3 gap-3">
            {CERTS.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-4 border border-border bg-secondary/50 hover:border-primary/50 hover:bg-primary/5 transition-colors duration-200 cursor-default"
              >
                <p className="text-sm font-medium text-foreground leading-snug mb-2">{c.name}</p>
                <p className="text-[10px] text-primary uppercase tracking-widest" style={MONO}>{c.year}</p>
              </motion.div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="px-6 md:px-12 lg:px-20 py-20 border-t border-border">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-black mb-12" style={DISPLAY}>Experience</h2>
        </FadeIn>

        <div className="relative">
          <div className="hidden md:block absolute left-[200px] top-0 bottom-0 w-px bg-border" />
          <div className="space-y-0 divide-y divide-border">
            {EXPERIENCE.map((exp, i) => (
              <FadeIn key={i} delay={i * 0.12}>
                <div className="py-10 grid md:grid-cols-[200px_1fr] gap-6 md:gap-16">
                  <div className="relative">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 300 }}
                      className="hidden md:block absolute -right-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary border-2 border-background z-10"
                    />
                    <p className="text-[10px] text-primary uppercase tracking-widest mb-2" style={MONO}>{exp.period}</p>
                    <p className="text-sm font-medium text-foreground">{exp.company}</p>
                    <p className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1" style={MONO}>
                      <MapPin size={10} />{exp.location}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {exp.stack.map((s) => (
                        <span key={s} className="text-[9px] px-1.5 py-0.5 bg-primary/10 text-primary border border-primary/20 uppercase tracking-wide" style={MONO}>{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-5" style={DISPLAY}>{exp.role}</h3>
                    <ul className="space-y-3">
                      {exp.points.map((pt, j) => (
                        <motion.li
                          key={j}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.1 + j * 0.08 }}
                          className="flex gap-3 text-sm text-muted-foreground font-light leading-relaxed"
                        >
                          <GitBranch size={14} className="text-primary mt-0.5 flex-shrink-0" />
                          {pt}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 md:px-12 lg:px-20 py-24 border-t border-border">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-start">
          <FadeIn>
            <p className="text-xs text-primary uppercase tracking-widest mb-4" style={MONO}>&gt;_ Open to Internship Opportunities</p>
            <h2 className="text-4xl md:text-6xl font-black leading-tight mb-8" style={DISPLAY}>
              Let&apos;s Build
              <br />Something Great
              <br />
              <motion.span
                className="text-primary inline-block"
                animate={{ textShadow: ["0 0 15px rgba(0,229,195,0.2)", "0 0 40px rgba(0,229,195,0.5)", "0 0 15px rgba(0,229,195,0.2)"] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
              >
                Together
              </motion.span>
            </h2>
            <p className="text-muted-foreground font-light leading-relaxed mb-10 max-w-md">
              Feel free to reach out if you would like to discuss internships, projects, collaboration opportunities, or software development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="mailto:thongvinh2@gmail.com"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-6 py-3 text-xs font-medium uppercase tracking-wider hover:opacity-80 transition-opacity duration-200"
                style={{ ...MONO, borderRadius: 0 }}
              >
                <Mail size={13} /> thongvinh2@gmail.com
              </motion.a>
            </div>
          </FadeIn>

          {/* Terminal card */}
          <FadeIn delay={0.2}>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="bg-card border border-border w-full lg:w-[360px] font-mono text-sm overflow-hidden flex-shrink-0"
              whileHover={{ boxShadow: "0 0 40px rgba(0,229,195,0.12)" }}
            >
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary">
                {["#f4364c", "#f5a623", "#3dd68c"].map((color) => (
                  <div key={color} className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color, opacity: 0.8 }} />
                ))}
                <span className="ml-2 text-[10px] text-muted-foreground" style={MONO}>thongvinh2@gmail.com ~ $</span>
              </div>
              <div className="p-5 text-[12px] leading-6" style={MONO}>
                <div className="space-y-1 text-muted-foreground">
                  <Typewriter
                    lines={terminalLines}
                    speed={40}
                  />
                </div>
                <motion.span
                  className="inline-block w-2 h-4 bg-primary ml-0.5"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                />
              </div>
            </motion.div>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 md:px-12 lg:px-20 py-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-[10px] text-muted-foreground uppercase tracking-widest" style={MONO}>
          © {new Date().getFullYear()} Thông Phan · Built with React + TypeScript
        </p>
        <div className="flex gap-5">
          {SOCIAL_LINKS.map(({ label, href }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ color: "#00e5c3" }}
              className="text-[10px] text-muted-foreground transition-colors duration-150 uppercase tracking-widest"
              style={MONO}
            >
              {label}
            </motion.a>
          ))}
        </div>
      </footer>
    </div>
  );
}
