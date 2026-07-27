import { portfolioData } from '../../data/portfolio'

export default function Philosophy() {
  const [beforeFocus, afterFocus] = portfolioData.philosophy.quote.split('I learn by shipping.')

  return (
    <>
      <div className="sec-div" />
      <section style={{ background: '#000' }} className="relative py-44 px-6 md:px-16 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 40% at 50% 100%, rgba(109,40,217,0.07) 0%, transparent 60%)' }}
        />
        <div className="max-w-5xl mx-auto text-center">
          <div className="fx-up mb-12">
            <span className="sec-label">Philosophy</span>
          </div>
          <div className="fx-up" style={{ transitionDelay: '0.1s' }}>
            <blockquote
              style={{
                fontFamily: "'Syne',sans-serif",
                fontSize: 'clamp(1.8rem,4vw,3.2rem)',
                fontWeight: 700,
                lineHeight: 1.3,
                letterSpacing: '-0.02em',
              }}
            >
              <span style={{ color: 'rgba(255,255,255,0.18)' }}>"</span>{' '}
              {beforeFocus}
              <span
                style={{
                  background: 'linear-gradient(135deg,#6D28D9,#06b6d4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                I learn by shipping.
              </span>
              {afterFocus}{' '}
              <span style={{ color: 'rgba(255,255,255,0.18)' }}>"</span>
            </blockquote>
          </div>
          <div className="fx-up mt-12" style={{ transitionDelay: '0.25s' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                fontFamily: "'Space Grotesk',monospace",
                fontSize: '0.65rem',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.28)',
              }}
            >
              <svg width="16" height="1" viewBox="0 0 16 1">
                <line x1="0" y1="0.5" x2="16" y2="0.5" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
              </svg>
              {portfolioData.philosophy.author}
              <svg width="16" height="1" viewBox="0 0 16 1">
                <line x1="0" y1="0.5" x2="16" y2="0.5" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
