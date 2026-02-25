import { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useInView,
  type MotionValue,
} from "framer-motion";

/* ════════════════════════════════════════════════════════════
   MAGNETIC BUTTON COMPONENT
   Button that subtly follows the mouse when hovered
   ════════════════════════════════════════════════════════════ */

function MagneticButton({
  children,
  className = "",
  href,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
}) {
  const btnRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouse = useCallback((e: React.MouseEvent) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.3, y: y * 0.3 });
  }, []);

  const reset = useCallback(() => setPos({ x: 0, y: 0 }), []);

  const style = {
    transform: `translate(${pos.x}px, ${pos.y}px)`,
    transition: "transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)",
  };

  if (href) {
    return (
      <a
        ref={btnRef}
        href={href}
        className={className}
        style={style}
        onMouseMove={handleMouse}
        onMouseLeave={reset}
        data-hover
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={btnRef}
      className={className}
      style={style}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      onClick={onClick}
      data-hover
    >
      {children}
    </button>
  );
}

/* ════════════════════════════════════════════════════════════
   TEXT SCRAMBLE HOOK — glitchy letter scramble on hover
   ════════════════════════════════════════════════════════════ */

function useTextScramble(originalText: string) {
  const [text, setText] = useState(originalText);
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*";

  const scramble = useCallback(() => {
    let iteration = 0;
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setText(
        originalText
          .split("")
          .map((_letter, index) => {
            if (index < iteration) return originalText[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      if (iteration >= originalText.length) {
        clearInterval(intervalRef.current);
      }
      iteration += 1 / 2;
    }, 30);
  }, [originalText, chars]);

  const reset = useCallback(() => {
    clearInterval(intervalRef.current);
    setText(originalText);
  }, [originalText]);

  return { text, scramble, reset };
}

/* ════════════════════════════════════════════════════════════
   3D TILT CARD COMPONENT — generic tilt on mouse move
   ════════════════════════════════════════════════════════════ */

function TiltCard({
  children,
  className = "",
  intensity = 10,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(800px) rotateX(0deg) rotateY(0deg)");
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateX = (y - 0.5) * -intensity;
      const rotateY = (x - 0.5) * intensity;
      setTransform(`perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`);
      setGlowPos({ x: x * 100, y: y * 100 });
    },
    [intensity]
  );

  const handleLeave = useCallback(() => {
    setTransform("perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)");
    setGlowPos({ x: 50, y: 50 });
  }, []);

  return (
    <div
      ref={cardRef}
      className={`relative ${className}`}
      style={{
        transform,
        transition: "transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-hover
    >
      {/* Glow follow */}
      <div
        className="pointer-events-none absolute inset-0 z-10 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(300px circle at ${glowPos.x}% ${glowPos.y}%, rgba(6,182,212,0.12), transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   TOAST NOTIFICATION SYSTEM
   ════════════════════════════════════════════════════════════ */

function Toast({
  message,
  icon,
  visible,
}: {
  message: string;
  icon: React.ReactNode;
  visible: boolean;
}) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-8 left-1/2 z-[200] -translate-x-1/2"
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
          <div
            className="flex items-center gap-3 rounded-2xl border border-white/20 px-6 py-3.5 shadow-2xl"
            style={{
              background: "linear-gradient(135deg, rgba(24,24,27,0.95), rgba(39,39,42,0.95))",
              backdropFilter: "blur(20px) saturate(1.5)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.3), 0 0 40px rgba(6,182,212,0.1), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500/20">
              {icon}
            </div>
            <span className="font-space text-sm font-medium text-white">{message}</span>
            <motion.div
              className="absolute bottom-0 left-6 right-6 h-[2px] origin-left rounded-full bg-gradient-to-r from-cyan-400 to-cyan-600"
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 2.5, ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ════════════════════════════════════════════════════════════
   DATA
   ════════════════════════════════════════════════════════════ */

const techStack = [
  {
    name: "React",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M10 10h6M13 10v8" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 16V8l10 12" />
        <line x1="17" y1="8" x2="17" y2="12" />
      </svg>
    ),
  },
  {
    name: "Tailwind",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
        <path d="M7 10c1-3 3-4.5 6-4.5 4.5 0 5 3 7.5 3.5 1.5.3 3-.2 4.5-1.5-1 3-3 4.5-6 4.5-4.5 0-5-3-7.5-3.5-1.5-.3-3 .2-4.5 1.5z" />
        <path d="M3 16c1-3 3-4.5 6-4.5 4.5 0 5 3 7.5 3.5 1.5.3 3-.2 4.5-1.5-1 3-3 4.5-6 4.5-4.5 0-5-3-7.5-3.5-1.5-.3-3 .2-4.5 1.5z" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
        <path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" />
        <path d="M12 8v8" />
        <path d="M8 10l4 2 4-2" />
      </svg>
    ),
  },
  {
    name: "Python",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
        <path d="M12 4C8 4 8 6 8 7v2h4v1H6.5C5 10 4 11.5 4 14s1 4 3 4h1.5v-2.5C8.5 14 9.5 13 11 13h4c1 0 2-1 2-2V7c0-1.5-1.5-3-5-3z" />
        <path d="M12 20c4 0 4-2 4-3v-2h-4v-1h5.5c1.5 0 2.5-1.5 2.5-4s-1-4-3-4h-1.5v2.5c0 1.5-1 2.5-2.5 2.5h-4c-1 0-2 1-2 2v4c0 1.5 1.5 3 5 3z" />
        <circle cx="10" cy="7" r="0.75" fill="currentColor" stroke="none" />
        <circle cx="14" cy="17" r="0.75" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "JavaScript",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M10 9v6c0 1.5-.5 2.5-2 2.5" />
        <path d="M15 13c.5-.5 1.2-1 2-1s1.5.3 1.5 1c0 1.5-3.5 1-3.5 3 0 .8.8 1.5 2 1.5.8 0 1.5-.3 2-1" />
      </svg>
    ),
  },
  {
    name: "HTML/CSS",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
        <path d="M7 8l-4 4 4 4" />
        <path d="M17 8l4 4-4 4" />
        <path d="M14 4l-4 16" />
      </svg>
    ),
  },
  {
    name: "Discord.js",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
        <path d="M9.5 9C10.33 9 11 9.67 11 10.5S10.33 12 9.5 12 8 11.33 8 10.5 8.67 9 9.5 9z" fill="currentColor" stroke="none" />
        <path d="M14.5 9c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5S13 11.33 13 10.5 13.67 9 14.5 9z" fill="currentColor" stroke="none" />
        <path d="M5.5 16s1.5 2 6.5 2 6.5-2 6.5-2" />
        <path d="M8 6C6 6 4.5 7 4 8l-1 8c0 2 1.5 3 3 4" />
        <path d="M16 6c2 0 3.5 1 4 2l1 8c0 2-1.5 3-3 4" />
      </svg>
    ),
  },
  {
    name: "Git",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
        <circle cx="12" cy="6" r="2" />
        <circle cx="6" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
        <path d="M12 8v4" />
        <path d="M12 12c0 4-6 4-6 6" />
        <path d="M12 12c0 4 6 4 6 6" />
      </svg>
    ),
  },
];

const projectsData = [
  {
    num: "01",
    title: "Parental App",
    desc: "A comprehensive parental control and monitoring application for child safety with real-time tracking and smart alerts.",
    tags: ["React Native", "Node.js", "Firebase"],
    accent: "cyan",
    url: "https://github.com/ArthOfficial/parental-monitoring",
    status: null,
  },
  {
    num: "02",
    title: "School Management System",
    desc: "Full-stack school administration platform handling students, teachers, grades, and scheduling with dashboards.",
    tags: ["Next.js", "PostgreSQL", "Tailwind"],
    accent: "red",
    url: null,
    status: "in-development",
  },
  {
    num: "03",
    title: "Minecraft Websites",
    desc: "Collection of themed websites for Minecraft communities with live server stats, player leaderboards, and shop integration.",
    tags: ["React", "API", "WebSocket"],
    accent: "emerald",
    url: "https://betterlifesteal.netlify.app/",
    status: null,
  },
  {
    num: "04",
    title: "Discord Server Development",
    desc: "Custom Discord bots and server setups with moderation, economy systems, music playback, and interactive commands.",
    tags: ["Discord.js", "Node.js", "MongoDB"],
    accent: "indigo",
    url: "https://discord.gg/F5utqSxbUZ",
    status: null,
  },
  {
    num: "05",
    title: "Minecraft Server Development",
    desc: "Custom Minecraft server configurations with plugins, custom game modes, anti-cheat systems, and player experiences.",
    tags: ["Java", "Spigot API", "Redis"],
    accent: "orange",
    url: null,
    status: "contact",
  },
  {
    num: "06",
    title: "Minecraft Server Manager",
    desc: "Web-based control panel for managing multiple Minecraft servers with one-click deployment and resource monitoring.",
    tags: ["React", "Docker", "WebSocket"],
    accent: "rose",
    url: null,
    status: "contact",
  },
];

const accentMap: Record<string, { border: string; bg: string; text: string; shadow: string; glow: string }> = {
  cyan: { border: "border-cyan-200", bg: "bg-cyan-50", text: "text-cyan-700", shadow: "hover:shadow-cyan-100", glow: "rgba(6,182,212,0.15)" },
  violet: { border: "border-violet-200", bg: "bg-violet-50", text: "text-violet-700", shadow: "hover:shadow-violet-100", glow: "rgba(139,92,246,0.15)" },
  red: { border: "border-red-200", bg: "bg-red-50", text: "text-red-700", shadow: "hover:shadow-red-100", glow: "rgba(239,68,68,0.15)" },
  emerald: { border: "border-emerald-200", bg: "bg-emerald-50", text: "text-emerald-700", shadow: "hover:shadow-emerald-100", glow: "rgba(16,185,129,0.15)" },
  indigo: { border: "border-indigo-200", bg: "bg-indigo-50", text: "text-indigo-700", shadow: "hover:shadow-indigo-100", glow: "rgba(99,102,241,0.15)" },
  orange: { border: "border-orange-200", bg: "bg-orange-50", text: "text-orange-700", shadow: "hover:shadow-orange-100", glow: "rgba(249,115,22,0.15)" },
  rose: { border: "border-rose-200", bg: "bg-rose-50", text: "text-rose-700", shadow: "hover:shadow-rose-100", glow: "rgba(244,63,94,0.15)" },
};

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "HTML/CSS", "Responsive Design"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Python", "REST APIs", "WebSocket", "MongoDB", "PostgreSQL", "Firebase"],
  },
  {
    title: "Gaming & Platforms",
    skills: ["Minecraft Development", "Spigot/Paper API", "Discord.js", "Bot Development", "Server Management", "Game Design"],
  },
  {
    title: "Tools & Methods",
    skills: ["Git & GitHub", "Docker", "VS Code", "Figma", "Agile", "CI/CD", "Problem Solving"],
  },
];

/* ════════════════════════════════════════════════════════════
   NAVBAR — enhanced with magnetic logo, text scramble
   ════════════════════════════════════════════════════════════ */

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
        ? "bg-white/80 shadow-lg shadow-zinc-200/50 backdrop-blur-xl"
        : "bg-transparent"
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Progress bar */}
      <motion.div
        className="absolute top-0 left-0 h-[2px] origin-left bg-gradient-to-r from-cyan-500 to-cyan-300"
        style={{ scaleX }}
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
        <MagneticButton
          href="#"
          className="font-syne text-xl font-bold tracking-tight text-zinc-900"
        >
          Arth
        </MagneticButton>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink key={l.label} label={l.label} href={l.href} />
          ))}
        </div>

        <MagneticButton
          href="#contact"
          className="magnetic-btn hidden rounded-full bg-zinc-900 px-5 py-2 font-space text-sm font-medium text-white transition-all duration-300 hover:bg-cyan-600 hover:shadow-lg hover:shadow-cyan-500/20 md:block"
        >
          Let&apos;s Talk
        </MagneticButton>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="Toggle menu"
          data-hover
        >
          <motion.span
            className="h-0.5 w-6 bg-zinc-800"
            animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="h-0.5 w-6 bg-zinc-800"
            animate={menuOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="h-0.5 w-6 bg-zinc-800"
            animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-zinc-100 bg-white/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 font-space text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {l.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function NavLink({ label, href }: { label: string; href: string }) {
  const { text, scramble, reset } = useTextScramble(label);
  return (
    <a
      href={href}
      className="text-scramble-hover font-space text-sm font-medium text-zinc-500 transition-colors duration-300 hover:text-cyan-600"
      data-hover
      onMouseEnter={scramble}
      onMouseLeave={reset}
    >
      {text}
    </a>
  );
}

/* ════════════════════════════════════════════════════════════
   HERO — enhanced with parallax layers, more particles
   ════════════════════════════════════════════════════════════ */

export function Hero() {
  const [greeting, setGreeting] = useState<"hello" | "hi">("hello");
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const yHello = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const yIm = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const yNarco = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="section-white relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-20 lg:px-12"
    >
      {/* Floating geometric shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Spinning ring */}
        <motion.div
          className="absolute top-[15%] right-[10%] h-20 w-20 rounded-full border border-cyan-200/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        {/* Floating diamond */}
        <motion.div
          className="absolute top-[60%] left-[5%] h-8 w-8 rotate-45 border border-cyan-200/40"
          animate={{ y: [0, -20, 0], rotate: [45, 90, 45] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Pulsing dot */}
        <motion.div
          className="absolute top-[30%] left-[80%] h-3 w-3 rounded-full bg-cyan-400/30"
          animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Cross */}
        <motion.div
          className="absolute top-[70%] right-[20%]"
          animate={{ rotate: [0, 180, 360] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          <div className="relative h-6 w-6">
            <div className="absolute left-1/2 top-0 h-full w-[1px] -translate-x-1/2 bg-cyan-300/30" />
            <div className="absolute top-1/2 left-0 h-[1px] w-full -translate-y-1/2 bg-cyan-300/30" />
          </div>
        </motion.div>
        {/* Floating particles */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-cyan-300/20"
            style={{
              width: 3 + Math.random() * 5,
              height: 3 + Math.random() * 5,
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
            }}
            animate={{
              y: [0, -25 - Math.random() * 30, 0],
              x: [0, (Math.random() - 0.5) * 20, 0],
              opacity: [0.15, 0.5, 0.15],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div className="relative mx-auto w-full max-w-7xl" style={{ opacity: opacityHero }}>
        {/* Hello — centered left area with parallax */}
        <motion.div
          className="mb-4 ml-[5%] sm:ml-[10%] md:ml-[12%]"
          style={{ y: yHello }}
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="inline-block"
            data-hover
            onMouseEnter={() => setGreeting("hi")}
            onMouseLeave={() => setGreeting("hello")}
          >
            <AnimatePresence mode="wait">
              {greeting === "hello" ? (
                <motion.span
                  key="hello"
                  className="block font-syne text-5xl font-bold text-zinc-300 sm:text-6xl md:text-7xl"
                  initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
                  transition={{ duration: 0.3 }}
                >
                  Hello
                </motion.span>
              ) : (
                <motion.span
                  key="hi"
                  className="block font-syne text-5xl font-bold text-cyan-500 sm:text-6xl md:text-7xl"
                  initial={{ opacity: 0, y: 15, filter: "blur(4px)", scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
                  exit={{ opacity: 0, y: -15, filter: "blur(4px)", scale: 0.95 }}
                  transition={{ duration: 0.3, type: "spring", stiffness: 200, damping: 20 }}
                >
                  Hi 👋
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* i'm — center with parallax */}
        <motion.div
          className="mb-4 ml-[20%] sm:ml-[25%] md:ml-[30%]"
          style={{ y: yIm }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-syne text-4xl font-medium italic text-zinc-400 sm:text-5xl md:text-6xl">
            i&apos;m
          </span>
        </motion.div>

        {/* Narco — large, right side with parallax */}
        <motion.div
          className="mb-2 ml-[35%] sm:ml-[40%] md:ml-[45%]"
          style={{ y: yNarco }}
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-gradient-cyan font-syne text-[15vw] font-extrabold leading-none tracking-tighter sm:text-[12vw] md:text-[10vw] lg:text-[9vw]">
            ARTH
          </h1>
          {/* aka Arth */}
          <motion.p
            className="
            mt-2 font-space text-lg italic text-zinc-400 sm:text-xl md:text-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            aka <span className="font-semibold text-zinc-500">Narco</span>
          </motion.p>
        </motion.div>

        {/* Subtitle with text reveal */}
        <motion.div
          className="mt-4 text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-syne text-xl font-semibold text-zinc-800 sm:text-2xl md:text-3xl">
            Building Digital Worlds & Experiences
          </p>
        </motion.div>

        {/* Role tags with stagger */}
        <motion.div
          className="mt-8 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          {["Creative Web Developer", "AI-Vibe Coder", "Curious Freelancer", "Indian Developer"].map(
            (tag, i) => (
              <motion.span
                key={tag}
                className="group relative overflow-hidden rounded-full border border-zinc-200 bg-white/60 px-4 py-1.5 font-space text-xs font-medium text-zinc-500 backdrop-blur-sm transition-all duration-500 hover:border-cyan-300 hover:text-cyan-600 hover:shadow-lg hover:shadow-cyan-100/50"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 1.3 + i * 0.1, duration: 0.5, type: "spring", stiffness: 200 }}
                data-hover
                whileHover={{ scale: 1.05, y: -2 }}
              >
                {/* Shimmer effect on hover */}
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan-100/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">{tag}</span>
              </motion.span>
            )
          )}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        <motion.div
          className="flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <span className="font-space text-[10px] uppercase tracking-[0.3em] text-zinc-400">
            Scroll
          </span>
          <div className="relative h-8 w-5 rounded-full border border-zinc-300">
            <motion.div
              className="absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cyan-500"
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   ABOUT — enhanced 3D interactive card
   ════════════════════════════════════════════════════════════ */

function InteractiveCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mouseX, setMouseX] = useState(50);
  const [mouseY, setMouseY] = useState(50);
  const [isHovered, setIsHovered] = useState(false);

  const springConfig = { stiffness: 120, damping: 18, mass: 0.8 };
  const springX = useSpring(0, springConfig);
  const springY = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    springX.set((x - 0.5) * 18);
    springY.set((y - 0.5) * -18);
    setMouseX(x * 100);
    setMouseY(y * 100);
  };

  const handleMouseLeave = () => {
    springX.set(0);
    springY.set(0);
    setMouseX(50);
    setMouseY(50);
    setIsHovered(false);
  };

  const rotateY = useTransform(springX, (v) => `${v}deg`);
  const rotateX = useTransform(springY, (v) => `${v}deg`);

  const infoItems = [
    { label: "Name", value: "Arth", icon: "N" },
    { label: "Age", value: "17", icon: "17" },
    { label: "Role", value: "Web Developer", icon: "Dev" },
    { label: "Location", value: "India", icon: "IN" },
  ];

  const interests = ["AI", "Web Dev", "Gaming", "Discord", "Minecraft", "Systems"];

  return (
    <div className="relative">
      {/* ── Ambient cloud vapors behind card ── */}
      <div className="pointer-events-none absolute -inset-16 md:-inset-20 overflow-hidden">
        <div
          className="animate-cloud-1 absolute -top-[10%] -left-[15%] h-[60%] w-[65%] rounded-full blur-[80px]"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.25), transparent 65%)" }}
        />
        <div
          className="animate-cloud-2 absolute -bottom-[15%] -right-[10%] h-[55%] w-[60%] rounded-full blur-[70px]"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.18), transparent 65%)" }}
        />
        <div
          className="animate-cloud-3 absolute top-[30%] left-[20%] h-[45%] w-[50%] rounded-full blur-[60px]"
          style={{ background: "radial-gradient(circle, rgba(34,211,238,0.15), transparent 60%)" }}
        />
      </div>

      {/* ── Floating glass fragments ── */}
      <div className="pointer-events-none absolute -inset-12 md:-inset-16">
        {[
          { w: 60, h: 40, top: "-6%", left: "8%", rot: 12, delay: 0, blur: 8 },
          { w: 45, h: 30, top: "75%", right: "0%", rot: -18, delay: 2, blur: 6 },
          { w: 35, h: 50, bottom: "-8%", left: "55%", rot: 25, delay: 1, blur: 10 },
          { w: 50, h: 25, top: "15%", right: "5%", rot: -8, delay: 3, blur: 4 },
        ].map((s, i) => (
          <motion.div
            key={i}
            className="absolute rounded-xl"
            style={{
              width: s.w,
              height: s.h,
              top: s.top ?? undefined,
              bottom: (s as Record<string, unknown>).bottom as string | undefined,
              left: s.left ?? undefined,
              right: s.right ?? undefined,
              transform: `rotate(${s.rot}deg)`,
              background: "linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.08))",
              border: "1px solid rgba(255,255,255,0.3)",
              backdropFilter: `blur(${s.blur}px)`,
              boxShadow: "0 4px 16px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.5)",
            }}
            animate={{
              y: [0, -15, 0],
              rotate: [s.rot, s.rot + 8, s.rot],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 7 + i * 2,
              repeat: Infinity,
              delay: s.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* ── 3D Perspective wrapper ── */}
      <div style={{ perspective: "1200px" }}>
        <motion.div
          ref={cardRef}
          className="relative"
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          data-hover
          /* ── BUMP entrance animation ── */
          initial={{ opacity: 0, scale: 0.7, y: 60 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
            mass: 1.2,
            delay: 0.3,
          }}
        >
          {/* ═══════════════════════════════════════════
              GLASS LAYER 3 — Deepest back layer (thick glass edge)
              ═══════════════════════════════════════════ */}
          <div
            className="absolute inset-0 rounded-[22px]"
            style={{
              transform: "translateZ(-20px) scale(1.04)",
              background: "linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05))",
              border: "1px solid rgba(255,255,255,0.15)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.3)",
            }}
          />

          {/* ═══════════════════════════════════════════
              GLASS LAYER 2 — Middle depth layer
              ═══════════════════════════════════════════ */}
          <div
            className="absolute inset-0 rounded-[20px]"
            style={{
              transform: "translateZ(-10px) scale(1.02)",
              background: "linear-gradient(145deg, rgba(255,255,255,0.25), rgba(255,255,255,0.08))",
              border: "1px solid rgba(255,255,255,0.2)",
              backdropFilter: "blur(20px) saturate(1.3)",
              boxShadow: "0 12px 40px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.4)",
            }}
          />

          {/* ═══════════════════════════════════════════
              GLASS LAYER 1 — Main front card (thick glass)
              ═══════════════════════════════════════════ */}
          <motion.div
            className="apple-gloss relative overflow-hidden rounded-2xl animate-glass-breathe"
            animate={{
              borderColor: isHovered ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.25)",
            }}
            transition={{ duration: 0.5 }}
            style={{
              background: isHovered
                ? "linear-gradient(145deg, rgba(255,255,255,0.55), rgba(255,255,255,0.2), rgba(240,249,255,0.3))"
                : "linear-gradient(145deg, rgba(255,255,255,0.45), rgba(255,255,255,0.15), rgba(255,255,255,0.25))",
              border: "1px solid",
              backdropFilter: "blur(40px) saturate(1.8) brightness(1.05)",
              WebkitBackdropFilter: "blur(40px) saturate(1.8) brightness(1.05)",
              boxShadow: isHovered
                ? "0 10px 50px rgba(6,182,212,0.1), 0 4px 20px rgba(0,0,0,0.06), inset 0 2px 0 rgba(255,255,255,0.6), inset 0 -1px 0 rgba(255,255,255,0.15), inset 2px 0 0 rgba(255,255,255,0.2), inset -2px 0 0 rgba(255,255,255,0.2)"
                : "0 8px 32px rgba(0,0,0,0.06), 0 2px 10px rgba(0,0,0,0.04), inset 0 2px 0 rgba(255,255,255,0.5), inset 0 -1px 0 rgba(255,255,255,0.1), inset 2px 0 0 rgba(255,255,255,0.15), inset -2px 0 0 rgba(255,255,255,0.15)",
              transformStyle: "preserve-3d",
            }}
          >
            {/* ── Glossy sweep light ── */}
            <div className="pointer-events-none absolute inset-0 z-[3] overflow-hidden rounded-2xl">
              <div
                className="absolute -top-[20%] left-0 h-[140%] w-[40%]"
                style={{
                  background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.35) 48%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.35) 52%, transparent 70%)",
                  opacity: isHovered ? 1 : 0,
                  animation: isHovered ? "glossy-sheen 2.5s ease-in-out infinite" : "none",
                  transition: "opacity 0.4s ease",
                }}
              />
            </div>

            {/* ── Mouse-tracking light refraction ── */}
            <div
              className="pointer-events-none absolute inset-0 z-[1] rounded-2xl transition-opacity duration-500"
              style={{
                background: `
                  radial-gradient(350px circle at ${mouseX}% ${mouseY}%, rgba(255,255,255,0.25), transparent 50%),
                  radial-gradient(250px circle at ${mouseX}% ${mouseY}%, rgba(6,182,212,0.08), transparent 45%)
                `,
                opacity: isHovered ? 1 : 0,
              }}
            />

            {/* ── Frosted noise texture ── */}
            <div
              className="pointer-events-none absolute inset-0 z-[1] rounded-2xl opacity-[0.03]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                backgroundSize: "100px 100px",
              }}
            />

            {/* ── Edge glow indicator (left side accent) ── */}
            <motion.div
              className="absolute left-0 top-[15%] bottom-[15%] w-[3px] rounded-full"
              style={{
                background: "linear-gradient(180deg, transparent, rgba(6,182,212,0.5), rgba(6,182,212,0.8), rgba(6,182,212,0.5), transparent)",
              }}
              animate={{
                opacity: isHovered ? [0.4, 0.9, 0.4] : 0.2,
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* ─────── Card Content ─────── */}
            <div className="relative z-[2] p-7 sm:p-8" style={{ transformStyle: "preserve-3d" }}>

              {/* ── Window controls + Status ── */}
              <motion.div
                className="flex items-center justify-between"
                style={{ transform: "translateZ(25px)" }}
              >
                {/* macOS window dots */}
                <div className="flex items-center gap-2">
                  {[
                    { bg: "bg-red-400", hoverBg: "bg-red-500" },
                    { bg: "bg-amber-400", hoverBg: "bg-amber-500" },
                    { bg: "bg-emerald-400", hoverBg: "bg-emerald-500" },
                  ].map((dot, i) => (
                    <motion.div
                      key={i}
                      className={`h-3 w-3 rounded-full ${dot.bg} shadow-sm`}
                      style={{
                        boxShadow: "inset 0 1px 1px rgba(255,255,255,0.4), 0 1px 3px rgba(0,0,0,0.1)",
                      }}
                      whileHover={{
                        scale: 1.3,
                        boxShadow: "inset 0 1px 1px rgba(255,255,255,0.5), 0 0 8px rgba(0,0,0,0.15)",
                      }}
                    />
                  ))}
                </div>

                {/* Status chip */}
                <motion.div
                  className="flex items-center gap-2 rounded-full px-3 py-1"
                  style={{
                    background: "rgba(255,255,255,0.3)",
                    border: "1px solid rgba(255,255,255,0.3)",
                    backdropFilter: "blur(8px)",
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="animate-status-breathe h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span className="font-space text-[9px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                    Open to work
                  </span>
                </motion.div>
              </motion.div>

              {/* ── Glass divider ── */}
              <div className="my-5 h-[1px]" style={{
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.5) 20%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0.5) 80%, transparent)",
              }} />

              {/* ── Profile section ── */}
              <motion.div
                className="flex items-center gap-5"
                style={{ transform: "translateZ(35px)" }}
              >
                {/* Thick glass avatar */}
                <div className="relative flex-shrink-0">
                  <motion.div
                    className="relative flex h-[76px] w-[76px] items-center justify-center overflow-hidden rounded-2xl"
                    style={{
                      background: "linear-gradient(145deg, rgba(255,255,255,0.6), rgba(255,255,255,0.2))",
                      border: "1.5px solid rgba(255,255,255,0.4)",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.06), inset 0 2px 0 rgba(255,255,255,0.7), inset 0 -1px 0 rgba(255,255,255,0.15)",
                      backdropFilter: "blur(16px)",
                    }}
                    animate={{
                      boxShadow: isHovered
                        ? "0 4px 30px rgba(6,182,212,0.15), inset 0 2px 0 rgba(255,255,255,0.8), inset 0 -1px 0 rgba(255,255,255,0.2), 0 0 20px rgba(6,182,212,0.08)"
                        : "0 4px 20px rgba(0,0,0,0.06), inset 0 2px 0 rgba(255,255,255,0.7), inset 0 -1px 0 rgba(255,255,255,0.15)",
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {/* Inner glossy top half */}
                    <div className="pointer-events-none absolute top-0 left-0 right-0 h-1/2 rounded-t-2xl bg-gradient-to-b from-white/40 to-transparent" />
                    <motion.span
                      className="relative font-syne text-3xl font-extrabold text-gradient-cyan"
                      animate={{ scale: isHovered ? 1.1 : 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    >
                      N
                    </motion.span>
                  </motion.div>

                  {/* Breathing ring */}
                  <motion.div
                    className="pointer-events-none absolute -inset-2 rounded-2xl border"
                    animate={{
                      borderColor: isHovered ? "rgba(6,182,212,0.3)" : "rgba(6,182,212,0.1)",
                      scale: isHovered ? [1, 1.05, 1] : 1,
                    }}
                    transition={{ duration: 2, repeat: isHovered ? Infinity : 0 }}
                  />
                </div>

                {/* Name block */}
                <div className="flex-1 min-w-0">
                  <motion.h3
                    className="font-syne text-2xl font-bold sm:text-3xl"
                    animate={{ color: isHovered ? "#0e7490" : "#18181b" }}
                    transition={{ duration: 0.4 }}
                  >
                    Arth
                  </motion.h3>
                  <div className="mt-1.5 flex items-center gap-2">
                    <motion.div
                      className="h-[2px] rounded-full"
                      style={{ background: "linear-gradient(90deg, #06b6d4, #22d3ee, transparent)" }}
                      animate={{ width: isHovered ? 80 : 40 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <span className="font-space text-[10px] font-medium uppercase tracking-[0.15em] text-zinc-400">
                      Creative Developer
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* ── Info rows — frosted glass cells ── */}
              <motion.div
                className="mt-7 grid grid-cols-2 gap-2.5"
                style={{ transform: "translateZ(20px)" }}
              >
                {infoItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    className="group/row relative overflow-hidden rounded-xl transition-all duration-400"
                    style={{
                      background: "rgba(255,255,255,0.25)",
                      border: "1px solid rgba(255,255,255,0.3)",
                      backdropFilter: "blur(8px)",
                    }}
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.4 + i * 0.1,
                      type: "spring",
                      stiffness: 200,
                      damping: 18,
                    }}
                    whileHover={{
                      scale: 1.03,
                      boxShadow: "0 4px 16px rgba(6,182,212,0.08)",
                      borderColor: "rgba(6,182,212,0.3)",
                      background: "rgba(240,249,255,0.4)",
                    }}
                  >
                    {/* Top gloss */}
                    <div className="pointer-events-none absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-t-xl" />
                    <div className="relative px-4 py-3">
                      <span className="block font-space text-[9px] uppercase tracking-[0.2em] text-zinc-400 transition-colors duration-300 group-hover/row:text-cyan-600">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block font-syne text-sm font-bold text-zinc-700 transition-colors duration-300 group-hover/row:text-zinc-900">
                        {item.value}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* ── Glass divider ── */}
              <div className="my-5 h-[1px]" style={{
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.5) 20%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0.5) 80%, transparent)",
              }} />

              {/* ── Interest tags — thick glass pills ── */}
              <motion.div style={{ transform: "translateZ(28px)" }}>
                <span className="font-space text-[9px] uppercase tracking-[0.25em] text-zinc-400">
                  Interests
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {interests.map((tag, i) => (
                    <motion.span
                      key={tag}
                      className="relative overflow-hidden rounded-full px-3.5 py-1.5 font-space text-[11px] font-semibold text-zinc-600"
                      style={{
                        background: "linear-gradient(145deg, rgba(255,255,255,0.5), rgba(255,255,255,0.2))",
                        border: "1px solid rgba(255,255,255,0.4)",
                        backdropFilter: "blur(8px)",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.6)",
                      }}
                      initial={{ opacity: 0, scale: 0.7, y: 12 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.6 + i * 0.07,
                        type: "spring",
                        stiffness: 250,
                        damping: 16,
                      }}
                      whileHover={{
                        y: -4,
                        scale: 1.1,
                        boxShadow: "0 6px 20px rgba(6,182,212,0.12), inset 0 1px 0 rgba(255,255,255,0.8)",
                        borderColor: "rgba(6,182,212,0.4)",
                        color: "#0e7490",
                      }}
                    >
                      {/* Pill gloss */}
                      <span className="pointer-events-none absolute top-0 left-0 right-0 h-1/2 rounded-t-full bg-gradient-to-b from-white/40 to-transparent" />
                      <span className="relative">{tag}</span>
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* ── Bottom terminal line ── */}
              <motion.div
                className="mt-6 flex items-center gap-2 rounded-lg px-3 py-2"
                style={{
                  transform: "translateZ(12px)",
                  background: "rgba(255,255,255,0.15)",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                <span className="font-space text-[9px] text-cyan-500/60">~$</span>
                <span className="font-space text-[10px] text-zinc-400">
                  curious_learner · ai_enthusiast · future_focused
                </span>
                <span className="animate-type-cursor inline-block h-3 w-[2px] bg-cyan-500/50" />
              </motion.div>
            </div>
          </motion.div>

          {/* ═══════════════════════════════════════════
              BOTTOM REFLECTION — thick glass mirror
              ═══════════════════════════════════════════ */}
          <div
            className="pointer-events-none relative mt-3 h-20 overflow-hidden rounded-2xl"
            style={{
              transform: "translateZ(-15px) scaleY(-1) scaleX(0.98)",
              background: "linear-gradient(145deg, rgba(255,255,255,0.1), rgba(255,255,255,0.03))",
              border: "1px solid rgba(255,255,255,0.08)",
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.25), transparent 80%)",
              WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.25), transparent 80%)",
              backdropFilter: "blur(16px)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.15)",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-white relative py-24 lg:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-scramble-hover font-space text-xs uppercase tracking-[0.3em] text-cyan-600">
            01 / About
          </span>
        </motion.div>

        <div className="mt-12 grid items-center gap-16 lg:grid-cols-2">
          {/* Left - text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h2 className="font-syne text-4xl font-bold text-zinc-900 sm:text-5xl">
              A curious mind building{" "}
              <span className="text-gradient-cyan">digital experiences</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-zinc-600">
              I&apos;m an 17-year-old developer from India with an insatiable
              curiosity for technology. From crafting web applications to
              building Minecraft server ecosystems, I explore the intersection of
              code, creativity, and community.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-zinc-600">
              My journey spans web development, AI exploration, and gaming
              platforms — always learning, always building, always pushing
              boundaries.
            </p>

            {/* Stats with animated counter feel */}
            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { value: "1+", label: "Years Coding" },
                { value: "5+", label: "Projects Built" },
                { value: "∞", label: "Curiosity" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="group border-l-2 border-cyan-500/50 pl-4 transition-all duration-300 hover:border-cyan-500"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  whileHover={{ x: 4 }}
                >
                  <motion.div
                    className="font-syne text-3xl font-bold text-zinc-900"
                    whileHover={{ color: "#06b6d4" }}
                    transition={{ duration: 0.2 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="mt-1 font-space text-xs text-zinc-500">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Interactive 3D Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <InteractiveCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   TECH STACK — enhanced with rotation on hover
   ════════════════════════════════════════════════════════════ */

export function TechStack() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-zinc relative py-24 lg:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="font-space text-xs uppercase tracking-[0.3em] text-cyan-600">
            02 / Tech Stack
          </span>
          <h2 className="mt-4 font-syne text-3xl font-bold text-zinc-900 sm:text-4xl">
            Tools & Technologies
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {techStack.map((tech, i) => (
            <motion.div
              key={tech.name}
              className="group relative flex flex-col items-center gap-3 overflow-hidden rounded-2xl border border-zinc-200/60 bg-white/80 p-6 backdrop-blur-sm transition-all duration-500 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-100/50"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.06, duration: 0.5 }}
              data-hover
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Glow on hover */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cyan-50/0 to-cyan-50/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <motion.div
                className="relative text-zinc-400 transition-colors duration-300 group-hover:text-cyan-500"
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
              >
                {tech.icon}
              </motion.div>
              <span className="relative font-space text-xs font-medium text-zinc-600 group-hover:text-zinc-900">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   PROJECTS — enhanced with 3D tilt cards + glow edges
   ════════════════════════════════════════════════════════════ */

export function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-white relative py-24 lg:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="font-space text-xs uppercase tracking-[0.3em] text-cyan-600">
            03 / Projects
          </span>
          <h2 className="mt-4 font-syne text-3xl font-bold text-zinc-900 sm:text-4xl">
            Selected Work
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projectsData.map((project, i) => {
            const colors = accentMap[project.accent];
            const isRed = project.accent === "red";
            const isContact = project.status === "contact";
            const isInDev = project.status === "in-development";
            const hasLink = !!project.url;

            const cardContent = (
              <TiltCard
                className={`group overflow-hidden rounded-2xl border ${colors.border} bg-white/90 p-8 backdrop-blur-sm transition-all duration-500 hover:shadow-xl ${colors.shadow} ${hasLink ? "cursor-pointer" : ""}`}
                intensity={8}
              >
                {/* Hover glow background — red gradient for project 02 */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: isRed
                      ? "radial-gradient(500px circle at 50% 50%, rgba(239,68,68,0.12), rgba(252,165,165,0.08) 40%, transparent 70%)"
                      : `radial-gradient(400px circle at 50% 50%, ${colors.glow}, transparent 70%)`,
                  }}
                />

                {/* "In Development" badge for project 02 */}
                {isInDev && (
                  <motion.div
                    className="absolute top-6 right-6 z-10 flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 opacity-0 transition-all duration-500 group-hover:opacity-100"
                    initial={false}
                  >
                    <motion.div
                      className="h-2 w-2 rounded-full bg-red-500"
                      animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <span className="font-space text-[10px] font-semibold uppercase tracking-wider text-red-600">
                      In Development
                    </span>
                  </motion.div>
                )}

                {/* "Reach Out for Details" tooltip for projects 05 & 06 */}
                {isContact && (
                  <motion.div
                    className="absolute top-6 right-6 z-10 flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 opacity-0 shadow-md transition-all duration-500 group-hover:opacity-100"
                    initial={false}
                  >
                    <svg className="h-3.5 w-3.5 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                    </svg>
                    <span className="font-space text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                      Reach Out for Details
                    </span>
                  </motion.div>
                )}

                {/* Number with animated dash */}
                <div className="relative flex items-center gap-3">
                  <span className={`font-space text-5xl font-bold transition-all duration-500 ${isRed ? "text-zinc-100 group-hover:text-red-100" : "text-zinc-100 group-hover:text-cyan-100"}`}>
                    {project.num}
                  </span>
                  <motion.div
                    className={`h-[1px] ${isRed ? "bg-gradient-to-r from-red-400 to-transparent" : "bg-gradient-to-r from-cyan-500 to-transparent"}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: 60 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                  />
                </div>

                {/* Content */}
                <h3 className={`relative mt-4 font-syne text-xl font-bold transition-colors duration-300 ${isRed ? "text-zinc-900 group-hover:text-red-700" : "text-zinc-900 group-hover:text-zinc-800"}`}>
                  {project.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-zinc-500">
                  {project.desc}
                </p>

                {/* Tags */}
                <div className="relative mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-full ${colors.bg} px-3 py-1 font-space text-[10px] font-medium ${colors.text} transition-all duration-300 hover:scale-105`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Arrow / icons */}
                {!isInDev && !isContact && (
                  <div className="absolute top-8 right-8 translate-x-4 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                    <motion.div whileHover={{ rotate: 45 }} transition={{ duration: 0.2 }}>
                      <svg
                        className="h-5 w-5 text-zinc-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                        />
                      </svg>
                    </motion.div>
                  </div>
                )}
              </TiltCard>
            );

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.6 }}
              >
                {hasLink ? (
                  <a
                    href={project.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                    data-hover
                  >
                    {cardContent}
                  </a>
                ) : (
                  cardContent
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   SKILLS — enhanced with animated skill bars & hover effects
   ════════════════════════════════════════════════════════════ */

export function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-zinc relative py-24 lg:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="font-space text-xs uppercase tracking-[0.3em] text-cyan-600">
            04 / Skills
          </span>
          <h2 className="mt-4 font-syne text-3xl font-bold text-zinc-900 sm:text-4xl">
            Capabilities
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              className="group rounded-2xl border border-zinc-200/60 bg-white/80 p-8 backdrop-blur-sm transition-all duration-500 hover:border-cyan-200 hover:shadow-lg hover:shadow-cyan-50"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + ci * 0.1, duration: 0.5 }}
            >
              <div className="flex items-center gap-3">
                <motion.div
                  className="h-2 w-2 rounded-full bg-cyan-500"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: ci * 0.5 }}
                />
                <h3 className="font-syne text-lg font-bold text-zinc-900">
                  {cat.title}
                </h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {cat.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    className="group/tag relative overflow-hidden rounded-full border border-zinc-200 bg-zinc-50/80 px-3 py-1.5 font-space text-xs font-medium text-zinc-600 transition-all duration-300 hover:border-cyan-300 hover:text-cyan-700"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      delay: 0.3 + ci * 0.1 + si * 0.04,
                      duration: 0.3,
                    }}
                    data-hover
                    whileHover={{ scale: 1.08, y: -2 }}
                  >
                    {/* Shimmer */}
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan-100/50 to-transparent transition-transform duration-700 group-hover/tag:translate-x-full" />
                    <span className="relative">{skill}</span>
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   STATEMENT (Word-by-word scroll reveal) — enhanced
   ════════════════════════════════════════════════════════════ */

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.08, 1]);
  const y = useTransform(progress, range, [14, 0]);
  const blur = useTransform(progress, range, [3, 0]);
  const filterBlur = useTransform(blur, (v) => `blur(${v}px)`);

  return (
    <motion.span
      className="mr-[0.3em] inline-block font-syne text-3xl font-bold text-zinc-900 will-change-transform sm:text-4xl md:text-5xl lg:text-6xl"
      style={{ opacity, y, filter: filterBlur }}
    >
      {word}
    </motion.span>
  );
}

export function Statement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "start 0.15"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const text =
    "Independent. Curious. Learning obsessively. Building toward something big in gaming, systems, and management.";
  const words = text.split(" ");
  const total = words.length;

  return (
    <section ref={containerRef} className="section-white relative py-32 lg:py-40">
      {/* Decorative side elements */}
      <div className="pointer-events-none absolute left-8 top-1/2 hidden -translate-y-1/2 lg:block">
        <div className="flex flex-col gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              className="h-[2px] bg-cyan-300/30"
              style={{ width: 20 + i * 10 }}
              animate={{ opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 lg:px-12">
        <p className="flex flex-wrap leading-tight">
          {words.map((word, i) => {
            const start = (i / total) * 0.75;
            const end = start + 0.75 / total;
            return (
              <Word
                key={`${word}-${i}`}
                word={word}
                progress={smoothProgress}
                range={[start, end]}
              />
            );
          })}
        </p>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   CONTACT — enhanced with magnetic CTA, ripple effects
   ════════════════════════════════════════════════════════════ */

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [toast, setToast] = useState<{ message: string; icon: React.ReactNode; key: number } | null>(null);
  const [discordHover, setDiscordHover] = useState(false);

  const EMAIL = "purohitarthbkn@gmail.com";
  const DISCORD_TAG = "narcogam3x";

  const showToast = (message: string, icon: React.ReactNode) => {
    setToast({ message, icon, key: Date.now() });
    setTimeout(() => setToast(null), 2800);
  };

  const GMAIL_LINK = "https://mail.google.com/mail/?view=cm&fs=1&to=purohitarthbkn@gmail.com";

  const handleEmailClick = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      showToast(
        "Email copied to clipboard!",
        <svg className="h-4 w-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      );
    });
    setTimeout(() => {
      window.open(GMAIL_LINK, "_blank");
    }, 400);
  };

  const handleDiscordClick = () => {
    navigator.clipboard.writeText(DISCORD_TAG).then(() => {
      showToast(
        `"${DISCORD_TAG}" copied to clipboard!`,
        <svg className="h-4 w-4 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561 19.9138 19.9138 0 005.9934 3.0281.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286 19.8655 19.8655 0 006.0019-3.0289.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286z" />
        </svg>
      );
    });
  };

  return (
    <section id="contact" className="section-dark relative overflow-hidden py-24 lg:py-32">
      {/* Background glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* Animated grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(6,182,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div ref={ref} className="relative mx-auto max-w-4xl px-6 text-center lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="font-space text-xs uppercase tracking-[0.3em] text-cyan-500">
            05 / Contact
          </span>
        </motion.div>

        <motion.h2
          className="mt-8 font-syne text-4xl font-bold text-white sm:text-5xl md:text-6xl"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.6 }}
        >
          Let&apos;s Create Something{" "}
          <span className="text-gradient-cyan">Together</span>
        </motion.h2>

        <motion.p
          className="mt-6 text-lg text-zinc-400"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Have a project in mind or just want to chat? I&apos;m always open to
          new opportunities and creative collaborations.
        </motion.p>

        {/* Email CTA Button with hover tooltip */}
        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45, duration: 0.6 }}
        >
          <div className="relative">
            <MagneticButton
              onClick={handleEmailClick}
              className="magnetic-btn group relative flex items-center gap-2 overflow-hidden rounded-full bg-cyan-500 px-8 py-3.5 font-space text-sm font-semibold text-white transition-all duration-300 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/30"
            >
              {/* Shimmer sweep */}
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <svg
                className="relative h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
              <span className="relative">Say Hello</span>
            </MagneticButton>
            {/* Email tooltip on hover */}
            <div className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 transition-all duration-300 group-hover:opacity-100">
              <div className="rounded-lg border border-cyan-500/30 bg-zinc-900/95 px-3 py-1.5 shadow-xl backdrop-blur-sm">
                <span className="font-space text-xs text-cyan-400">{EMAIL}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Social links */}
        <motion.div
          className="mt-10 flex items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          {/* GitHub */}
          <a
            href="https://github.com/ArthOfficial"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-zinc-800 bg-zinc-900 text-zinc-400 transition-all duration-300 hover:border-cyan-500 hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10"
            data-hover
          >
            <span className="absolute inset-0 scale-0 rounded-full bg-cyan-500/10 transition-transform duration-300 group-hover:scale-100" />
            <svg className="relative h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>

          {/* Discord — with hover tooltip & click-to-copy */}
          <div className="relative">
            <MagneticButton
              onClick={handleDiscordClick}
              className="group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-zinc-800 bg-zinc-900 text-zinc-400 transition-all duration-300 hover:border-indigo-500 hover:text-indigo-400 hover:shadow-lg hover:shadow-indigo-500/10"
            >
              <span className="absolute inset-0 scale-0 rounded-full bg-indigo-500/10 transition-transform duration-300 group-hover:scale-100" />
              <svg className="relative h-5 w-5" fill="currentColor" viewBox="0 0 24 24"
                onMouseEnter={() => setDiscordHover(true)}
                onMouseLeave={() => setDiscordHover(false)}
              >
                <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561 19.9138 19.9138 0 005.9934 3.0281.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286 19.8655 19.8655 0 006.0019-3.0289.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286z" />
              </svg>
            </MagneticButton>

            {/* Discord username tooltip */}
            <AnimatePresence>
              {discordHover && (
                <motion.div
                  className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap"
                  initial={{ opacity: 0, y: 8, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <div className="rounded-xl border border-indigo-500/30 bg-zinc-900/95 px-4 py-2 shadow-xl backdrop-blur-sm">
                    <span className="font-space text-xs font-semibold text-indigo-400">{DISCORD_TAG}</span>
                    <span className="ml-2 font-space text-[9px] text-zinc-500">click to copy</span>
                  </div>
                  {/* Tooltip arrow */}
                  <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-r border-b border-indigo-500/30 bg-zinc-900/95" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Email icon */}
          <MagneticButton
            onClick={handleEmailClick}
            className="group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-zinc-800 bg-zinc-900 text-zinc-400 transition-all duration-300 hover:border-cyan-500 hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10"
          >
            <span className="absolute inset-0 scale-0 rounded-full bg-cyan-500/10 transition-transform duration-300 group-hover:scale-100" />
            <svg className="relative h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Toast notification */}
      {toast && (
        <Toast
          key={toast.key}
          message={toast.message}
          icon={toast.icon}
          visible={true}
        />
      )}
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   FOOTER — enhanced
   ════════════════════════════════════════════════════════════ */

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-900 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row lg:px-12">
        <motion.span
          className="font-syne text-sm font-semibold text-zinc-500"
          whileHover={{ color: "#06b6d4" }}
          transition={{ duration: 0.2 }}
        >
          ARTH © {new Date().getFullYear()}
        </motion.span>
        <p className="font-space text-xs text-zinc-600">
          Crafted with code, curiosity & lots of caffeine
        </p>
        <MagneticButton
          href="#"
          className="group flex items-center gap-1 font-space text-xs text-zinc-500 transition-colors hover:text-cyan-400"
        >
          Back to top
          <motion.span
            className="inline-block"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ↑
          </motion.span>
        </MagneticButton>
      </div>
    </footer>
  );
}
