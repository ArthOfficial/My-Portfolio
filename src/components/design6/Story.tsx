import { portfolioData } from '../../data/portfolio'

export default function Story() {
  return (
    <>
      <div className="sec-div" />
      <section style={{ background: '#040406' }} className="relative py-44 px-6 md:px-16 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 55% 50% at 65% 50%, rgba(109,40,217,0.06) 0%, transparent 70%)' }}
        />
        <div className="max-w-7xl mx-auto">
          <div className="fx-up mb-20">
            <span className="sec-label">My Story</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-28 items-center">
            <div className="fx-left">
              <div style={{ position: 'relative', width: '340px', height: '340px', margin: 'auto' }}>
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    pointerEvents: 'none',
                  }}
                >
                  <div style={{ position: 'absolute', width: '310px', height: '310px', border: '1px solid rgba(109,40,217,0.14)', borderRadius: '50%' }} />
                  <div style={{ position: 'absolute', width: '230px', height: '230px', border: '1px solid rgba(6,182,212,0.1)', borderRadius: '50%' }} />
                  <div style={{ position: 'absolute', width: '150px', height: '150px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '50%' }} />
                </div>

                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ position: 'relative', width: '310px', height: '310px' }}>
                    <div className="orb-a" style={{ position: 'absolute', top: '50%', left: '50%', margin: '-5px' }}>
                      <div style={{ width: '10px', height: '10px', background: '#6D28D9', borderRadius: '50%', boxShadow: '0 0 16px #6D28D9' }} />
                    </div>
                    <div className="orb-b" style={{ position: 'absolute', top: '50%', left: '50%', margin: '-4px' }}>
                      <div style={{ width: '8px', height: '8px', background: '#06b6d4', borderRadius: '50%', boxShadow: '0 0 14px #06b6d4' }} />
                    </div>
                    <div className="orb-c" style={{ position: 'absolute', top: '50%', left: '50%', margin: '-3px' }}>
                      <div style={{ width: '6px', height: '6px', background: 'rgba(255,255,255,0.5)', borderRadius: '50%' }} />
                    </div>
                  </div>
                </div>

                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      borderRadius: '20px',
                      padding: '30px 40px',
                      textAlign: 'center',
                      backdropFilter: 'blur(20px)',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Syne',sans-serif",
                        fontSize: '2.8rem',
                        fontWeight: 900,
                        background: 'linear-gradient(135deg,#fff,#8B5CF6)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        lineHeight: 1,
                      }}
                    >
                      {portfolioData.brand.logo}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Space Grotesk',monospace",
                        fontSize: '0.58rem',
                        letterSpacing: '0.28em',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.3)',
                        marginTop: '8px',
                      }}
                    >
                      aka {portfolioData.brand.alias}
                    </div>
                    <div className="india-bar" style={{ marginTop: '14px' }} />
                  </div>
                </div>

                <div
                  className="fbadge"
                  style={{
                    position: 'absolute',
                    top: '-10px',
                    right: '-20px',
                    background: 'rgba(109,40,217,0.15)',
                    border: '1px solid rgba(109,40,217,0.3)',
                    borderRadius: '12px',
                    padding: '10px 16px',
                    fontFamily: "'Space Grotesk',monospace",
                    fontSize: '0.65rem',
                    letterSpacing: '0.15em',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '6px' }}>
                    <circle cx="12" cy="12" r="10" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                    <path d="M2 12h20M12 2a10 10 0 010 20" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                  </svg>
                  India
                </div>
              </div>
            </div>

            <div className="fx-right">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-14 leading-tight">
                The journey
                <br />
                <span style={{ color: 'rgba(255,255,255,0.22)' }}>that shaped me.</span>
              </h2>
              <div className="flex flex-col gap-10">
                {portfolioData.timeline.map(({ year, title, desc, nodeStyle, lineStyle }) => (
                  <div key={year} className="flex gap-6">
                    <div className="flex flex-col items-center">
                      <div className="tl-node" style={nodeStyle} />
                      {lineStyle ? <div className="tl-line" style={lineStyle} /> : null}
                    </div>
                    <div style={{ paddingBottom: lineStyle ? '32px' : undefined }}>
                      <div
                        style={{
                          fontFamily: "'Space Grotesk',monospace",
                          fontSize: '0.58rem',
                          letterSpacing: '0.3em',
                          textTransform: 'uppercase',
                          color: 'rgba(255,255,255,0.28)',
                          marginBottom: '6px',
                        }}
                      >
                        {year}
                      </div>
                      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: '1.2rem', fontWeight: 700, marginBottom: '6px' }}>
                        {title}
                      </div>
                      <div style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.48)', lineHeight: '1.75' }}>
                        {desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
