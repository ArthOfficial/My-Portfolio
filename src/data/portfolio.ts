export type PortfolioVersion =
  | 'default'
  | 'design-1'
  | 'design-2'
  | 'design-3'
  | 'design-4'
  | 'design-5'
  | 'design-6'

export const CURRENT_YEAR = new Date().getFullYear()
export const START_YEAR = 2023
export const YEARS_CODING = Math.max(CURRENT_YEAR - START_YEAR, 1)

export const VERSION_OPTIONS: Array<{
  id: PortfolioVersion
  label: string
  shortLabel: string
}> = [
    { id: 'default', label: 'Default', shortLabel: 'v1.0' },
    { id: 'design-1', label: 'Design 1', shortLabel: 'v2.0' },
    { id: 'design-2', label: 'Design 2', shortLabel: 'v3.0' },
    { id: 'design-3', label: 'Design 3', shortLabel: 'v4.0' },
    { id: 'design-4', label: 'Design 4', shortLabel: 'v5.0' },
    { id: 'design-5', label: 'Design 5', shortLabel: 'v6.0' },
    { id: 'design-6', label: 'Design 6', shortLabel: 'v7.0' },
  ]

export const portfolioData = {
  brand: {
    name: 'Arth',
    alias: 'Narco',
    logo: 'ARTH',
    role: 'Creative Web Developer',
    location: 'India',
  },
  navLinks: [
    { href: '#about', label: 'About' },
    { href: '#work', label: 'Work' },
    { href: '#contact', label: 'Contact' },
  ],
  hero: {
    eyebrow: `Portfolio ${CURRENT_YEAR}`,
    title: 'ARTH',
    role: 'Creative Web Developer',
    tags: ['AI-Vibe Coder', 'Freelancer', 'Indian Developer'],
  },
  about: {
    headline: [
      "I'm a 17-year-old",
      'developer from India',
      'driven by curiosity',
      'and a love for building.',
    ],
    paragraphs: [
      'I started by experimenting with small projects and gradually moved into building full web applications, AI tools, and Minecraft server ecosystems. I enjoy creating things people actually use, whether that is a clean UI, a useful tool, or a growing online community.',
      "I'm constantly learning, shipping, and improving. I do not just write code. I focus on building thoughtful digital products that solve real problems and keep getting better with every version.",
    ],
    stats: [
      { value: `${YEARS_CODING}+`, label: 'Years Coding' },
      { value: '5+', label: 'Projects Built' },
      { value: 'Infinity', label: 'Curiosity Level' },
    ],
  },
  services: [
    {
      title: 'Frontend Engineering',
      desc: 'React, Next.js, and TypeScript apps with pixel-focused UI and cinematic motion design.',
      accent: '#6D28D9',
    },
    {
      title: 'Backend & APIs',
      desc: 'Node.js services, REST APIs, database architecture, and cloud-ready product foundations.',
      accent: '#06b6d4',
    },
    {
      title: 'Discord Ecosystems',
      desc: 'Custom bot suites, moderation systems, economy flows, and community automation.',
      accent: '#8B5CF6',
    },
    {
      title: 'Minecraft Platforms',
      desc: 'Game servers, plugins, web panels, anti-cheat setups, and connected community systems.',
      accent: '#22c55e',
    },
    {
      title: 'AI Integration',
      desc: 'LLM-powered tools, workflow automation, and product ideas shaped around useful AI.',
      accent: '#f59e0b',
    },
    {
      title: 'UI / UX Design',
      desc: 'Bold visual systems, motion-aware interfaces, and polished experiences with intent.',
      accent: '#ec4899',
    },
  ],
  timeline: [
    {
      year: '2023 - First Systems',
      title: 'Discord & Automation',
      desc: 'Started coding while building and managing Discord servers. Created moderation bots, automation systems, and custom commands while learning JavaScript, APIs, and how real online communities operate.',
      nodeStyle: {},
      lineStyle: {},
    },
    {
      year: '2024 - Real Infrastructure',
      title: 'Minecraft & Web Foundations',
      desc: 'Built Minecraft server ecosystems with Discord integrations, configuration systems, and early web platforms. That later turned into a stronger focus on full-stack applications and deployment.',
      nodeStyle: { background: '#06b6d4', boxShadow: '0 0 16px rgba(6,182,212,0.8)' },
      lineStyle: { background: 'linear-gradient(to bottom,rgba(6,182,212,0.35),transparent)' },
    },
    {
      year: '2025 - AI & SaaS Build',
      title: 'Project Management Platform',
      desc: 'Moved into building a SaaS-style project management product with modern AI workflows, backend systems, authentication, and a more structured architecture.',
      nodeStyle: { background: '#6D28D9', boxShadow: '0 0 16px rgba(109,40,217,0.8)' },
      lineStyle: { background: 'linear-gradient(to bottom,rgba(109,40,217,0.35),transparent)' },
    },
    {
      year: `${CURRENT_YEAR} - Discipline & Dual Focus`,
      title: 'NEET Preparation',
      desc: 'Balancing NEET preparation with continued product development, long-term technical growth, and sharper execution habits.',
      nodeStyle: { background: 'linear-gradient(135deg,#6D28D9,#06b6d4)', boxShadow: '0 0 20px rgba(109,40,217,0.7)' },
      lineStyle: null,
    },
  ],
  philosophy: {
    quote:
      "I don't wait until I'm ready. I learn by shipping. Every project is a classroom, and every bug is a lesson.",
    author: 'Arth - 17 years old, India',
  },
  skillBars: [
    { label: 'HTML / CSS / Tailwind', pct: 92 },
    { label: 'JavaScript / TypeScript', pct: 83 },
    { label: 'React / Next.js', pct: 76 },
    { label: 'Node.js / Discord.js', pct: 79 },
    { label: 'Python / AI Tools', pct: 43 },
  ],
  buildCards: [
    { title: 'Web Apps', desc: 'Full-stack products with React, Next.js, and Node.js.' },
    { title: 'AI & Bots', desc: 'Discord bots, AI integrations, and workflow automation.' },
    { title: 'Gaming', desc: 'Minecraft servers, plugins, and connected ecosystems.' },
    { title: 'Design', desc: 'Cinematic UI systems with motion and depth.' },
  ],
  currentBuilds: [
    { dot: '#22c55e', name: 'Parental App', sub: 'React Native - In active development', status: 'Live', pulse: true },
    { dot: '#f59e0b', name: 'School Management System', sub: 'Full-stack - Finalizing dashboards', status: 'WIP', pulse: false },
    { dot: '#6D28D9', name: 'Minecraft Server Manager', sub: 'Web panel - One-click deployment', status: 'Beta', pulse: false },
  ],
  marquee: {
    row1: ['React', 'TypeScript', 'Next.js', 'Tailwind', 'Node.js'],
    row2: ['Python', 'JavaScript', 'HTML/CSS', 'Discord.js', 'Git'],
  },
  workProjects: [
    {
      num: '01',
      badge: 'In Development',
      badgeTone: '#8B5CF6',
      title: 'Parental App',
      desc: 'A child-safety and parental monitoring application focused on real-time updates, alerts, and practical control features.',
      stack: ['React Native', 'Firebase', 'Node.js'],
      summaryTags: ['React', 'Real-Time'],
      accent: '#8B5CF6',
    },
    {
      num: '02',
      badge: 'Education',
      badgeTone: '#06b6d4',
      title: 'School Management',
      desc: 'A full-stack school administration platform for students, teachers, schedules, grades, and everyday management workflows.',
      stack: ['Vue.js', 'Laravel', 'MySQL'],
      summaryTags: ['Full Stack', 'Dashboard'],
      accent: '#06b6d4',
    },
    {
      num: '03',
      badge: 'Gaming',
      badgeTone: '#22c55e',
      title: 'Minecraft Websites',
      desc: 'Themed websites for Minecraft communities with server stats, store integrations, and polished landing experiences.',
      stack: ['HTML/CSS', 'PHP', 'API Integration'],
      summaryTags: ['Game Dev', 'Web'],
      accent: '#22c55e',
    },
    {
      num: '04',
      badge: 'Automation',
      badgeTone: '#5865F2',
      title: 'Discord Development',
      desc: 'Custom Discord bots and server systems with moderation, automation, economy flows, and interactive community features.',
      stack: ['Discord.js', 'Node.js', 'MongoDB'],
      summaryTags: ['Automation', 'API'],
      accent: '#5865F2',
    },
  ],
  contact: {
    github: {
      label: 'GitHub',
      display: '@ArthOfficial',
      href: 'https://github.com/ArthOfficial',
      copyText: 'https://github.com/ArthOfficial',
    },
    discord: {
      label: 'Discord',
      display: '@narcogam3x',
      copyText: 'narcogam3x',
    },
    email: {
      label: 'Email',
      display: '@dev.narcox',
      href: 'mailto:dev.narcox@gmail.com',
      copyText: 'dev.narcox@gmail.com',
    },
    availability: 'Available for freelance projects and collaborations',
  },
} as const
