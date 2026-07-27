import Preloader from './Preloader'
import ScrollBar from './ScrollBar'
import Cursor from './Cursor'
import BgCanvas from './BgCanvas'
import Navbar from './Navbar'
import Hero from './Hero'
import About from './About'
import Services from './Services'
import Story from './Story'
import Philosophy from './Philosophy'
import Skills from './Skills'
import CurrentlyBuilding from './CurrentlyBuilding'
import TechMarquee from './TechMarquee'
import Work from './Work'
import Contact from './Contact'

export default function Design6Page() {
  return (
    <>
      <Preloader />
      <ScrollBar />
      <Cursor />
      <div className="noise-overlay" />

      <BgCanvas />
      <Navbar />

      <main>
        <Hero />
        <About />

        <div className="sec-div" />
        <Services />

        <div className="sec-div" />
        <Story />

        <div className="sec-div" />
        <Philosophy />

        <div className="sec-div" />
        <Skills />

        <div className="sec-div" />
        <CurrentlyBuilding />

        <div className="sec-div" />
        <TechMarquee />

        <Work />
        <Contact />
      </main>

      <svg style={{ display: 'none' }}>
        <filter id="turbulence">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} result="turbulence" />
          <feDisplacementMap
            in2="turbulence"
            in="SourceGraphic"
            scale={10}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
    </>
  )
}
