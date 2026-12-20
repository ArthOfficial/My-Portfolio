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
    role: 'Full-Stack & AI Systems Engineer',
    location: 'Bikaner, India',
    college: 'Engineering College Bikaner (ECB)',
    availability: 'Building @ KryinLabs · Open for select collaborations',
  },
  navLinks: [
    { href: '#v3-about', label: 'About' },
    { href: '#v3-work', label: 'Work' },
    { href: '#v3-capabilities', label: 'Stack' },
    { href: '#v3-journey', label: 'Journey' },
    { href: '#v3-contact', label: 'Contact' },
  ],
  hero: {
    eyebrow: `Portfolio v3 · ${CURRENT_YEAR}`,
    title: 'ARTH',
    subtitle: 'Full-Stack & AI Systems Engineer',
    lead: 'Building practical AI workspaces, zero-downtime developer tools, self-hosted cloud platforms, and high-craft web interfaces from India.',
    tags: ['Creator of KryinLabs', 'Next.js · FastAPI · Supabase', 'AI Agents & Systems'],
  },
  about: {
    headline: [
      'Full-stack builder',
      'from India shipping',
      'AI systems and tools',
      'people actually use.',
    ],
    paragraphs: [
      'I started by building Discord automation and Minecraft server infrastructure, then scaled into multi-tenant SaaS systems, self-hosted campus platforms, cloud reliability tooling, and multi-agent AI pipelines.',
      'Through KryinLabs, I focus on the layer where clean design engineering meets resilient backend systems — owning everything from sub-300ms UI interactions and database RLS policies to edge hardware and CI/CD automation.',
    ],
    stats: [
      { value: `${YEARS_SHIPPING}+`, label: 'Years Shipping', note: '2023 to present' },
      { value: '35+', label: 'GitHub Repos', note: 'Public & KryinLabs' },
      { value: '6+', label: 'Live Deployments', note: 'Vercel & GitHub Pages' },
      { value: 'AMD', label: 'Hackathon Alumni', note: 'ACT II Certified' },
    ],
  },
  projects: [
    {
      num: '01',
      slug: 'kryincraftpanel',
      title: 'KryinCraftPanel',
      tagline: 'Mobile-First Minecraft Server Control Plane',
      desc: 'Decoupled Next.js + Supabase control panel managing Paper 26.3 & Geyser cross-play on an Android/Termux node through an outbound-only Python agent — zero inbound ports, live console, queued file uploads, and automated backups.',
      category: 'Gaming',
      status: 'Production',
      accent: '#10b981',
      stack: ['Next.js 16', 'TypeScript', 'Supabase RLS', 'Python Agent', 'Termux'],
      highlights: ['Outbound-only security', 'Piggybacked adaptive polling', 'Geyser Bedrock + Java'],
      liveUrl: 'https://kryincraftpanel.vercel.app',
      repoUrl: 'https://github.com/Kryin-Labs/KryinCraftPanel',
      previewKind: 'kryincraft',
    },
    {
      num: '02',
      slug: 'supabase-pinger',
      title: 'Supabase-Pinger',
      tagline: 'Zero-Downtime Keep-Alive & Auto Workflow Generator',
      desc: 'Local & GitHub-synced web console that auto-generates per-target GitHub Actions workflows to prevent Supabase 7-day pauses — engineered with a two-layer anti-60-day inactivity guard so GitHub never disables your cron schedules.',
      category: 'DevTools',
      status: 'Live · v2.0',
      accent: '#22d3ee',
      stack: ['Node.js 22', 'GitHub Actions', 'Zero Dependencies', 'REST API'],
      highlights: ['Anti-60d workflow guard', 'Local & GitHub Pages dual mode', 'Smart /auth/v1/health fallback'],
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
      stack: ['WebAssembly', 'JS-DOS', 'DOSBox', 'PWA', 'Vercel'],
      highlights: ['0.3s virtual FS code injection', 'Zero ads & instant launch', 'Offline-capable PWA'],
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
      accent: '#6366f1',
      stack: ['Next.js PWA', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Docker'],
      highlights: ['Rotating dynamic QR sessions', 'JWT + 3-role RBAC', 'Docker Compose ready'],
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
      stack: ['Node.js 24', 'SQLite', 'D1 / Workers', 'RBAC Panel'],
      highlights: ['8-tier staff hierarchy', 'Live mcstatus telemetry', 'Community voting & forum'],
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
      stack: ['Gemini', 'Gemma', 'Python', 'AI Agents', 'Whisper'],
      highlights: ['Two-stage scene intelligence', 'Gemma quality critique loop', 'Streaming frame pipeline'],
      repoUrl: 'https://github.com/ArthOfficial/Turbo-Kryin-Caption',
      previewKind: 'caption',
    },
  ] as V3Project[],
  capabilities: [
    {
      num: '01',
      title: 'Full-Stack Product Engineering',
      desc: 'End-to-end React, Next.js, TypeScript, and FastAPI systems built for speed, clean architecture, and long-term maintainability.',
      accent: '#10b981',
    },
    {
      num: '02',
      title: 'Agentic AI & Workflow Systems',
      desc: 'Multi-step LLM pipelines with LangGraph, Gemini, and Gemma — evaluation loops, structured tool calling, and reliable fallbacks.',
      accent: '#22d3ee',
    },
    {
      num: '03',
      title: 'Database Security & Cloud Infra',
      desc: 'PostgreSQL & Supabase Row-Level Security, multi-tenant RBAC schemas, Docker Compose stacks, and quota-safe serverless backends.',
      accent: '#6366f1',
    },
    {
      num: '04',
      title: 'Real-Time Control Panels',
      desc: 'Low-latency telemetry dashboards, outbound node agents, live console streaming, and chunked LAN/cloud file transfer utilities.',
      accent: '#f59e0b',
    },
    {
      num: '05',
      title: 'Embedded & Physical AI Edge',
      desc: 'ESP32 robotics with TFmini-S LiDAR obstacle avoidance, sensor telemetry pipelines, and browser-based electronics simulators.',
      accent: '#14b8a6',
    },
    {
      num: '06',
      title: 'Design Engineering & Motion',
      desc: 'Tactile interfaces with deliberate physics, compositor-only animations, crisp typography, and responsive mobile-first craft.',
      accent: '#f43f5e',
    },
  ],
  stackGroups: [
    {
      title: 'Languages',
      items: ['TypeScript', 'JavaScript', 'Python', 'C++', 'SQL', 'HTML / CSS'],
    },
    {
      title: 'Frontend & Motion',
      items: ['React 19', 'Next.js', 'Vite', 'Tailwind CSS', 'HTML5 Canvas', 'WebAssembly'],
    },
    {
      title: 'Backend & Data',
      items: ['Node.js', 'FastAPI', 'PostgreSQL', 'Supabase RLS', 'SQLite', 'Firebase'],
    },
    {
      title: 'AI & Automation',
      items: ['LangGraph', 'Google Gemini', 'Gemma', 'OpenAI API', 'GitHub Actions', 'Docker'],
    },
  ],
  marquee: {
    row1: ['Next.js', 'TypeScript', 'React 19', 'FastAPI', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    row2: ['LangGraph', 'Gemini', 'Python', 'Node.js', 'Docker', 'WebAssembly', 'GitHub Actions'],
  },
  timeline: [
    {
      year: '2023',
      phase: 'Foundations',
      title: 'Discord Systems & Automation',
      desc: 'Started engineering real-world software through Discord communities — building moderation suites, custom APIs, and event-driven automation in JavaScript and Node.js.',
      accent: '#38bdf8',
    },
    {
      year: '2024',
      phase: 'Infrastructure',
      title: 'Minecraft Ecosystems & Full-Stack Web',
      desc: 'Built connected Minecraft platforms, game portals, and early full-stack web tools — moving from standalone scripts into structured backends, databases, and cloud deployments.',
      accent: '#10b981',
    },
    {
      year: '2025',
      phase: 'Multi-Tenant SaaS',
      title: 'EduNex, KryinEphor & Campus Platforms',
      desc: 'Architected production-grade school management SaaS with 54-table PostgreSQL RLS schemas, 7-role RBAC, FastAPI backends, and self-hosted campus attendance systems.',
      accent: '#6366f1',
    },
    {
      year: `${CURRENT_YEAR}`,
      phase: 'KryinLabs & AI',
      title: 'AI Workspaces, AMD Hackathon & Physical AI',
      desc: 'Launched KryinLabs products including KryinCraftPanel, Kryin Office, Turbo-Kryin-Caption (AMD Developer Hackathon ACT II), Supabase-Pinger, and preparing for Physical AI robotics builds.',
      accent: '#f59e0b',
    },
  ],
  currentlyBuilding: [
    {
      name: 'Kryin Office',
      detail: 'Unified AI workspace connecting LangGraph agents, models & team workflows',
      status: 'Active Dev',
      color: '#10b981',
      pulse: true,
    },
    {
      name: 'KryinCraftPanel',
      detail: 'Mobile-first Paper 26.3 & Termux server control plane (quota-hardened)',
      status: 'Production',
      color: '#22d3ee',
      pulse: true,
    },
    {
      name: 'NYSE Wired Physical AI',
      detail: 'KryinLabs team build for Starfield Labs Physical AI Hackathon (Jan 2027)',
      status: 'Preparing',
      color: '#f59e0b',
      pulse: false,
    },
    {
      name: 'KryinEphor / EduNex',
      detail: 'Multi-tenant school management SaaS with 7-role RBAC & Supabase RLS',
      status: 'Private Beta',
      color: '#6366f1',
      pulse: false,
    },
  ],
  credential: {
    title: 'AMD Developer Hackathon — ACT II',
    issuer: 'LabLab · NativelyAI',
    dates: 'Jul 6 – 13, 2026',
    id: 'CMSR98A9V02E1S601DDRU0DQC',
  },
  philosophy: {
    quote: "Build it. Understand it. Ship it. Improve it. Every production system teaches what tutorials never can.",
    author: 'Arth (Narco) · Founder of KryinLabs',
  },
  contact: [
    {
      id: 'github',
      label: 'GitHub',
      display: '@ArthOfficial',
      sub: '35+ public & private repos',
      href: 'https://github.com/ArthOfficial',
      copyText: 'https://github.com/ArthOfficial',
      cta: 'Copy Profile',
    },
    {
      id: 'kryinlabs',
      label: 'Organization',
      display: '@Kryin-Labs',
      sub: 'AI workspaces & dev tools',
      href: 'https://github.com/Kryin-Labs',
      copyText: 'https://github.com/Kryin-Labs',
      cta: 'Copy Org Link',
    },
    {
      id: 'email',
      label: 'Email',
      display: 'purohitarthbkn@gmail.com',
      sub: 'Direct inquiries & collabs',
      href: 'mailto:purohitarthbkn@gmail.com',
      copyText: 'purohitarthbkn@gmail.com',
      cta: 'Copy Email',
    },
    {
      id: 'discord',
      label: 'Discord',
      display: '@narcogam3x',
      sub: 'Fastest for quick chats',
      href: null,
      copyText: 'narcogam3x',
      cta: 'Copy Handle',
    },
  ],
} as const
