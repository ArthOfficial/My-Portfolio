const skillBars = [
  { label: 'HTML / CSS / Tailwind', pct: 92 },
  { label: 'JavaScript / TypeScript', pct: 83 },
  { label: 'React / Next.js', pct: 76 },
  { label: 'Node.js / Discord.js', pct: 79 },
  { label: 'Python / AI Tools', pct: 43 },
]

const buildCards = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6D28D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2c-2.5 2.5-4 6-4 10s1.5 7.5 4 10M12 2c2.5 2.5 4 6 4 10s-1.5 7.5-4 10" />
      </svg>
    ),
    title: 'Web Apps',
    desc: 'Full-stack with React, Next.js, and Node.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="8" width="18" height="12" rx="3" />
        <path d="M9 8V6a3 3 0 016 0v2" />
        <circle cx="9" cy="14" r="1.5" fill="#06b6d4" />
        <circle cx="15" cy="14" r="1.5" fill="#06b6d4" />
        <path d="M7 21v-1M17 21v-1" />
      </svg>
    ),
    title: 'AI & Bots',
    desc: 'Discord bots, AI integrations, and automation.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="12" rx="4" />
        <path d="M6 12h4M8 10v4M15 11h2M15 13h2" />
      </svg>
    ),
    title: 'Gaming',
    desc: 'Minecraft servers, plugins, and ecosystems.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
    title: 'Design',
    desc: 'Cinematic UI with motion and depth.',
  },
]

export default function Skills() {
  return (
    <>
      <div className="sec-div" />
      <section style={{ background: '#020204' }} className="relative py-44 px-6 md:px-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[220px] pointer-events-none" style={{ background: 'rgba(6,182,212,0.04)' }} />
        <div className="max-w-7xl mx-auto">
          <div className="fx-up mb-20">
            <span className="sec-label">Skills &amp; Mastery</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div>
              <h3 className="font-display text-3xl md:text-4xl font-bold mb-14 fx-up">
                Technical
                <br />
                <span style={{ color: 'rgba(255,255,255,0.22)' }}>Proficiency</span>
              </h3>
              <div className="flex flex-col gap-9 fx-stagger">
                {skillBars.map(({ label, pct }) => (
                  <div key={label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '9px' }}>
                      <span style={{ fontFamily: "'Space Grotesk',monospace", fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: 'rgba(255,255,255,0.55)' }}>
                        {label}
                      </span>
                      <span style={{ fontFamily: "'Space Grotesk',monospace", fontSize: '0.68rem', color: 'rgba(255,255,255,0.28)' }}>
                        {pct}%
                      </span>
                    </div>
                    <div className="skill-track">
                      <div className="skill-fill" data-w={`${pct}%`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-3xl md:text-4xl font-bold mb-14 fx-up">
                What I
                <br />
                <span style={{ color: 'rgba(255,255,255,0.22)' }}>Actually Build</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 fx-stagger">
                {buildCards.map(({ icon, title, desc }) => (
                  <div
                    key={title}
                    className="card-lift"
                    style={{
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      borderRadius: '18px',
                      padding: '26px',
                    }}
                  >
                    <div style={{ marginBottom: '14px' }}>{icon}</div>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '0.95rem', marginBottom: '7px' }}>
                      {title}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.38)', lineHeight: '1.65' }}>{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="sec-div" />
    </>
  )
}
