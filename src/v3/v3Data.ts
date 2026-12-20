export type V3ProjectCategory = 'All' | 'AI & Agents' | 'Full-Stack' | 'DevTools' | 'Gaming'

export type V3ProjectPreviewKind =
  | 'kryincraft'
  | 'pinger'
  | 'turboc'
  | 'attendance'
  | 'balanceguild'
  | 'caption'

export interface V3Project {
  num: string
  slug: string
  title: string
  tagline: string
  desc: string
  category: Exclude<V3ProjectCategory, 'All'>
  status: string
  accent: string
  image: string
  stack: string[]
  highlights: string[]
  liveUrl?: string
  repoUrl: string
  previewKind: V3ProjectPreviewKind
}

export const CURRENT_YEAR = new Date().getFullYear()
export const YEARS_SHIPPING = Math.max(CURRENT_YEAR - 2023, 3)

export const v3Data = {
  brand: {
    name: 'Arth',
    alias: 'Narco',
    org: 'KryinLabs',
    orgUrl: 'https://github.com/Kryin-Labs',
    role: 'Full-Stack & AI Systems Developer',
    location: 'Bikaner, India',
    college: 'Engineering College Bikaner (ECB)',
    availability: 'Available for select projects & collaborations',
  },
  navLinks: [
    { href: '#v3-about', label: 'About' },
    { href: '#v3-work', label: 'Work' },
    { href: '#v3-capabilities', label: 'Capabilities' },
    { href: '#v3-journey', label: 'Journey' },
    { href: '#v3-contact', label: 'Contact' },
  ],
  hero: {
    eyebrow: `Portfolio ${CURRENT_YEAR}`,
    title: 'ARTH',
    role: 'Full-Stack & AI Systems Developer',
    lead: 'Building practical AI workspaces, cloud developer tools, and self-hosted systems from India.',
    tags: ['Creator of KryinLabs', 'Full-Stack Engineer', 'Indian Developer'],
  },
  about: {
    headline: [
      'A developer from India',
      'obsessed with craft,',
      'shipping real systems',
      'people actually use.',
    ],
    paragraphs: [
      'I started by building Discord automation and Minecraft server infrastructure, then scaled into multi-tenant SaaS platforms, self-hosted campus tools, zero-downtime cloud utilities, and agentic AI pipelines.',
      'Through KryinLabs, I work across the full stack — from tactile frontend motion and clean interfaces to PostgreSQL Row-Level Security, outbound node agents, and reliable CI/CD automation.',
    ],
    stats: [
      { value: `${YEARS_SHIPPING}+`, label: 'Years Coding' },
      { value: '35+', label: 'Repositories' },
      { value: '6+', label: 'Live Apps' },
    ],
  },
  projects: [
    {
      num: '01',
      slug: 'kryincraftpanel',
      title: 'KryinCraftPanel',
      tagline: 'Mobile-First Minecraft Server Control Plane',
      desc: 'Decoupled Next.js + Supabase control panel managing Paper 26.3 & Geyser cross-play on an Android/Termux node through an outbound-only Python agent — zero inbound ports, live console, file uploads, and automated backups.',
      category: 'Gaming',
      status: 'Production',
      accent: '#22c55e',
      image: '/projects/kryincraftpanel.jpg',
      stack: ['Next.js 16', 'TypeScript', 'Supabase RLS', 'Python Agent', 'Termux'],
      highlights: ['Outbound-only security', 'Adaptive 7s/0.5s polling (-96% calls)', 'Java + Bedrock cross-play'],
      liveUrl: 'https://kryincraftpanel.vercel.app',
      repoUrl: 'https://github.com/Kryin-Labs/KryinCraftPanel',
      previewKind: 'kryincraft',
    },
    {
      num: '02',
      slug: 'supabase-pinger',
      title: 'Supabase-Pinger',
      tagline: 'Keep-Alive Dashboard & Auto Workflow Generator',
      desc: 'Local & GitHub-synced console that auto-generates per-target GitHub Actions workflows to prevent Supabase 7-day pauses — built with a two-layer anti-60-day inactivity guard so GitHub never disables your cron schedules.',
      category: 'DevTools',
      status: 'Live · v2.0',
      accent: '#06b6d4',
      image: '/projects/supabase-pinger.jpg',
      stack: ['Node.js 22', 'GitHub Actions', 'Zero Dependencies', 'REST API'],
      highlights: ['Anti-60d workflow guard', 'Local & GitHub Pages modes', 'Automatic /auth/v1/health fallback'],
      liveUrl: 'https://arthofficial.github.io/Supabase-Pinger/',
      repoUrl: 'https://github.com/ArthOfficial/Supabase-Pinger',
      previewKind: 'pinger',
    },
    {
      num: '03',
      slug: 'turbocplus',
      title: 'TurboC++ Online',
      tagline: 'Browser-Native Borland Turbo C++ 3.2 IDE',
      desc: '100% ad-free Turbo C++ 3.2 running directly inside WebAssembly DOSBox & JS-DOS with 0.3-second live code injection into the virtual DOS filesystem, native file import, and offline PWA support.',
      category: 'DevTools',
      status: 'Live App',
      accent: '#3b82f6',
      image: '/projects/turbocplus.jpg',
      stack: ['WebAssembly', 'JS-DOS', 'DOSBox', 'PWA', 'Vercel'],
      highlights: ['0.3s virtual FS code injection', 'Zero ads & instant boot', 'Offline-capable PWA'],
      liveUrl: 'https://turbocplus.vercel.app/',
      repoUrl: 'https://github.com/ArthOfficial/TurboC-Online_',
      previewKind: 'turboc',
    },
    {
      num: '04',
      slug: 'smartcampus-attendance',
      title: 'SmartCampus Attendance',
      tagline: 'Self-Hosted University Attendance & Analytics PWA',
      desc: 'Offline-capable campus attendance platform with rotating dynamic QR verification, strict JWT + RBAC roles (admin, teacher, kiosk), Alembic migrations, and pluggable AttendanceProvider architecture.',
      category: 'Full-Stack',
      status: 'Full-Stack',
      accent: '#8B5CF6',
      image: '/projects/smartcampus.jpg',
      stack: ['Next.js PWA', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Docker'],
      highlights: ['Rotating dynamic QR sessions', 'JWT + 3-role RBAC', 'Docker Compose deployment'],
      repoUrl: 'https://github.com/ArthOfficial/Advanced-Attendance-System',
      previewKind: 'attendance',
    },
    {
      num: '05',
      slug: 'balance-guild',
      title: 'Balance Guild',
      tagline: 'Minecraft PvP Practice Platform & Staff Panel',
      desc: 'Official web portal for balancedguild.com featuring real-time Java server reachability, community forums, one-ballot voting polls, and an 8-tier role-based staff moderation panel.',
      category: 'Gaming',
      status: 'Live Portal',
      accent: '#f59e0b',
      image: '/projects/balance-guild.jpg',
      stack: ['Node.js 24', 'SQLite', 'D1 / Workers', 'Staff RBAC'],
      highlights: ['8-tier staff role matrix', 'Live mcstatus telemetry', 'Community voting & forum'],
      liveUrl: 'https://balancedguild.com',
      repoUrl: 'https://github.com/ArthOfficial/balance-guild',
      previewKind: 'balanceguild',
    },
    {
      num: '06',
      slug: 'turbo-kryin-caption',
      title: 'Turbo-Kryin-Caption',
      tagline: '9-Step Agentic Video Captioning & Scene AI',
      desc: 'High-speed streaming video captioning pipeline built for the AMD Developer Hackathon — pairing frame extraction and two-stage scene intelligence (Gemini / Fireworks) with a Gemma quality director and auto-fallback.',
      category: 'AI & Agents',
      status: 'AMD Hackathon',
      accent: '#a855f7',
      image: '/projects/turbo-kryin-caption.jpg',
      stack: ['Gemini', 'Gemma', 'Python', 'AI Agents', 'Whisper'],
      highlights: ['Two-stage scene intelligence', 'Gemma quality critique loop', 'Streaming frame extraction'],
      repoUrl: 'https://github.com/ArthOfficial/Turbo-Kryin-Caption',
      previewKind: 'caption',
    },
  ] as V3Project[],
  capabilities: [
    {
      num: '01',
      title: 'Frontend Engineering',
      desc: 'React, Next.js, and TypeScript apps engineered with crisp typography, deliberate motion, and zero clutter.',
    },
    {
      num: '02',
      title: 'Backend & Security',
      desc: 'FastAPI, Node.js, PostgreSQL & Supabase Row-Level Security, multi-tenant RBAC, and quota-safe cloud APIs.',
    },
    {
      num: '03',
      title: 'Agentic AI & Automation',
      desc: 'LangGraph workflows, Gemini & Gemma pipelines, automated GitHub Actions systems, and reliable fallbacks.',
    },
    {
      num: '04',
      title: 'Real-Time Panels & Infra',
      desc: 'Outbound node agents, live console streams, LAN file servers, and connected Minecraft / Discord ecosystems.',
    },
    {
      num: '05',
      title: 'Embedded & Edge Systems',
      desc: 'ESP32 robotics with TFmini-S LiDAR obstacle avoidance, sensor telemetry, and browser electronics simulators.',
    },
    {
      num: '06',
      title: 'Design Engineering',
      desc: 'High-contrast dark interfaces, responsive layouts, interactive demos, and tactile micro-interactions.',
    },
  ],
  stackGroups: [
    { title: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'C++', 'SQL'] },
    { title: 'Frontend', items: ['React 19', 'Next.js', 'Vite', 'Tailwind CSS', 'WebAssembly'] },
    { title: 'Backend & Data', items: ['Node.js', 'FastAPI', 'PostgreSQL', 'Supabase', 'Docker'] },
    { title: 'AI & Ops', items: ['LangGraph', 'Gemini', 'Gemma', 'GitHub Actions', 'Vercel'] },
  ],
  marquee: {
    row1: ['Next.js', 'TypeScript', 'React', 'FastAPI', 'Supabase', 'PostgreSQL'],
    row2: ['LangGraph', 'Gemini', 'Python', 'Node.js', 'Docker', 'WebAssembly'],
  },
  timeline: [
    {
      year: '2023',
      phase: 'First Systems',
      title: 'Discord & Automation',
      desc: 'Started coding while building and managing Discord communities — moderation bots, custom APIs, and event-driven automation in JavaScript and Node.js.',
    },
    {
      year: '2024',
      phase: 'Infrastructure',
      title: 'Minecraft & Full-Stack Web',
      desc: 'Built connected Minecraft server ecosystems, web panels, and backend foundations — shifting from scripts to deployed full-stack apps.',
    },
    {
      year: '2025',
      phase: 'Multi-Tenant SaaS',
      title: 'EduNex, KryinEphor & Campus Tools',
      desc: 'Architected multi-tenant school management SaaS with 54-table Supabase RLS schemas, 7-role RBAC, FastAPI backends, and self-hosted attendance systems.',
    },
    {
      year: `${CURRENT_YEAR}`,
      phase: 'KryinLabs & AI',
      title: 'AI Workspaces, AMD Hackathon & Physical AI',
      desc: 'Shipped KryinCraftPanel, Supabase-Pinger, TurboC++ Online, and Turbo-Kryin-Caption (AMD Developer Hackathon ACT II) while building Kryin Office.',
    },
  ],
  currentlyBuilding: [
    {
      name: 'Kryin Office',
      detail: 'AI workspace unifying LangGraph agents, models & team automation',
      status: 'Active',
      dot: '#22c55e',
    },
    {
      name: 'KryinCraftPanel',
      detail: 'Mobile-first Paper 26.3 & Termux server control plane',
      status: 'Live',
      dot: '#06b6d4',
    },
    {
      name: 'NYSE Wired Physical AI',
      detail: 'KryinLabs team build for Starfield Labs Hackathon (Jan 2027)',
      status: 'Next',
      dot: '#f59e0b',
    },
  ],
  credential: {
    title: 'AMD Developer Hackathon — ACT II',
    issuer: 'LabLab · NativelyAI',
    dates: 'Jul 6 – 13, 2026',
    id: 'CMSR98A9V02E1S601DDRU0DQC',
  },
  philosophy: {
    quote: "I don't wait until I'm ready. I learn by shipping. Every system is a classroom, and every bug is a lesson.",
    author: 'Arth · Engineering College Bikaner, India',
  },
  contact: [
    {
      id: 'github',
      label: 'GitHub',
      display: '@ArthOfficial',
      href: 'https://github.com/ArthOfficial',
      copyText: 'https://github.com/ArthOfficial',
      cta: 'Copy Link',
    },
    {
      id: 'kryinlabs',
      label: 'KryinLabs',
      display: '@Kryin-Labs',
      href: 'https://github.com/Kryin-Labs',
      copyText: 'https://github.com/Kryin-Labs',
      cta: 'Copy Link',
    },
    {
      id: 'email',
      label: 'Email',
      display: 'purohitarthbkn@gmail.com',
      href: 'mailto:purohitarthbkn@gmail.com',
      copyText: 'purohitarthbkn@gmail.com',
      cta: 'Copy Email',
    },
    {
      id: 'discord',
      label: 'Discord',
      display: '@narcogam3x',
      href: null,
      copyText: 'narcogam3x',
      cta: 'Copy User',
    },
  ],
} as const
