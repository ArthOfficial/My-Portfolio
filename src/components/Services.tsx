const services = [
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#6D28D9" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    title: 'Frontend Engineering',
    desc: 'React, Next.js, and TypeScript apps with pixel-perfect UI and cinematic motion design.',
    arrow: '#6D28D9',
    delay: '0s',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
        <path d="M7 8l3 3-3 3M13 14h4" />
      </svg>
    ),
    title: 'Backend & APIs',
    desc: 'Node.js services, REST APIs, database architecture, and scalable cloud deployments.',
    arrow: '#06b6d4',
    delay: '0.1s',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    title: 'Discord Ecosystems',
    desc: 'Full bot suites for economy, moderation, music, leveling systems, and community automation.',
    arrow: '#8B5CF6',
    delay: '0.2s',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20h20M4 20V10l8-8 8 8v10" />
        <path d="M10 20v-6h4v6" />
      </svg>
    ),
    title: 'Minecraft Platforms',
    desc: 'Custom game modes, plugin configs, anti-cheat, web panels, and full server infrastructure.',
    arrow: '#22c55e',
    delay: '0.05s',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </svg>
    ),
    title: 'AI Integration',
    desc: 'Embedding LLMs, building AI-powered tools, and automating workflows with Python and APIs.',
    arrow: '#f59e0b',
    delay: '0.15s',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
    title: 'UI / UX Design',
    desc: 'Cinematic layouts, motion systems, component libraries, and polished digital experiences.',
    arrow: '#ec4899',
    delay: '0.25s',
  },
]

export default function Services() {
  return (
    <>
      <div className="sec-div" />
      <section style={{ background: '#030305' }} className="relative py-44 px-6 md:px-16 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 40% 60% at 20% 50%, rgba(109,40,217,0.05) 0%, transparent 70%)' }}
        />
        <div className="max-w-7xl mx-auto">
          <div className="fx-up mb-6">
            <span className="sec-label">Services</span>
          </div>
          <div className="fx-up mb-20" style={{ transitionDelay: '0.1s' }}>
            <h2 className="font-display text-5xl md:text-7xl font-bold leading-tight">
              What I <span style={{ color: 'rgba(255,255,255,0.2)' }}>bring</span>
              <br />
              to the table.
            </h2>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
            style={{ border: '1px solid rgba(255,255,255,0.05)', borderRadius: '20px', overflow: 'hidden' }}
          >
            {services.map(({ icon, title, desc, arrow, delay }) => (
              <div
                key={title}
                className="fx-pop group relative p-10 bg-[#030305] hover:bg-[#0a0a12] transition-colors duration-500"
                style={{
                  transitionDelay: delay,
                  borderRight: '1px solid rgba(255,255,255,0.05)',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                <div className="mb-8">{icon}</div>
                <div className="font-display font-bold text-xl mb-3">{title}</div>
                <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', lineHeight: '1.75' }}>{desc}</div>
                <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={arrow} strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
