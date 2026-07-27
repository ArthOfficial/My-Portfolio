import { useEffect, useMemo, useState } from 'react'

import { useScrollReveal } from './hooks/useScrollReveal'
import { useMagnetCursor } from './hooks/useMagnetCursor'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import ScrollBar from './components/ScrollBar'
import BgCanvas from './components/BgCanvas'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Story from './components/Story'
import Philosophy from './components/Philosophy'
import Skills from './components/Skills'
import CurrentlyBuilding from './components/CurrentlyBuilding'
import TechMarquee from './components/TechMarquee'
import Work from './components/Work'
import Contact from './components/Contact'
import VersionSwitcher from './components/VersionSwitcher'
import Design6Page from './components/design6/Design6Page'

import type { PortfolioVersion } from './data/portfolio'

const VERSION_STORAGE_KEY = 'portfolio-selected-version'

const htmlVersionMap: Partial<Record<PortfolioVersion, string>> = {
  'design-1': '/Designs/design1.html',
  'design-2': '/Designs/design2.html',
  'design-3': '/Designs/design3.html',
  'design-4': '/Designs/design4.html',
  'design-5': '/Designs/design5.html',
}

function getInitialVersion(): PortfolioVersion {
  if (typeof window === 'undefined') {
    return 'default'
  }

  const storedVersion = window.localStorage.getItem(VERSION_STORAGE_KEY)

  if (
    storedVersion === 'default' ||
    storedVersion === 'design-1' ||
    storedVersion === 'design-2' ||
    storedVersion === 'design-3' ||
    storedVersion === 'design-4' ||
    storedVersion === 'design-5' ||
    storedVersion === 'design-6'
  ) {
    return storedVersion
  }

  return 'default'
}

export default function App() {
  const [currentVersion, setCurrentVersion] = useState<PortfolioVersion>(getInitialVersion)

  useScrollReveal(currentVersion)
  useMagnetCursor(currentVersion)

  useEffect(() => {
    window.localStorage.setItem(VERSION_STORAGE_KEY, currentVersion)
    document.body.classList.toggle('iframe-version-active', Boolean(htmlVersionMap[currentVersion]))
    document.body.classList.toggle('default-version-active', currentVersion === 'default' || currentVersion === 'design-6')
  }, [currentVersion])

  const currentFrame = useMemo(() => {
    return htmlVersionMap[currentVersion] ?? null
  }, [currentVersion])

  const handleVersionChange = (version: PortfolioVersion) => {
    setCurrentVersion(version)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const floatingVersionSwitcher = (
    <div className="global-version-switcher">
      <VersionSwitcher
        currentVersion={currentVersion}
        onChange={handleVersionChange}
        theme={currentVersion}
      />
    </div>
  )

  if (currentFrame) {
    return (
      <div className="relative h-screen w-full overflow-hidden bg-black">
        {floatingVersionSwitcher}
        <iframe
          key={currentFrame}
          src={currentFrame}
          title={currentVersion}
          className="html-version-frame"
        />
      </div>
    )
  }

  if (currentVersion === 'design-6') {
    return (
      <>
        {floatingVersionSwitcher}
        <Design6Page />
      </>
    )
  }

  return (
    <>
      <Preloader />
      <ScrollBar />
      <Cursor />
      <div className="noise-overlay" />

      <BgCanvas />
      <Navbar />
      {floatingVersionSwitcher}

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
