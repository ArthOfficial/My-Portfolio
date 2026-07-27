import { portfolioData } from '../../data/portfolio'

export default function CurrentlyBuilding() {
  return (
    <section style={{ background: '#020202' }} className="relative py-32 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-12">
          <div className="fx-left">
            <div className="mb-6">
              <span className="sec-label">Status</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
              Currently
              <br />
              <span style={{ color: 'rgba(255,255,255,0.22)' }}>Building.</span>
            </h2>
          </div>

          <div className="fx-right flex flex-col gap-5" style={{ flex: 1, maxWidth: '520px' }}>
            {portfolioData.currentBuilds.map(({ dot, name, sub, status, pulse }) => (
              <div
                key={name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '20px 24px',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '14px',
                }}
              >
                <div
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: dot,
                    boxShadow: `0 0 12px ${dot}`,
                    flexShrink: 0,
                    animation: pulse ? 'pulse 2s ease-in-out infinite' : undefined,
                  }}
                />
                <div>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '0.95rem', marginBottom: '3px' }}>
                    {name}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>{sub}</div>
                </div>
                <div
                  style={{
                    marginLeft: 'auto',
                    fontFamily: "'Space Grotesk',monospace",
                    fontSize: '0.6rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: dot,
                  }}
                >
                  {status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
