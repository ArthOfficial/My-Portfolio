import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LoadingScreen, CustomCursor } from "./components/UI";
import { ParticleField } from "./components/ParticleField";
import { GlowOrb } from "./components/GlowOrb";
import {
  Navbar,
  Hero,
  About,
  TechStack,
  Projects,
  Skills,
  Statement,
  Contact,
  Footer,
} from "./components/Sections";

export function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (loading) {
      document.body.classList.add("loading");
    } else {
      document.body.classList.remove("loading");
    }
  }, [loading]);

  return (
    <>
      <CustomCursor />

      <AnimatePresence mode="wait">
        {loading && (
          <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && (
        <>
          {/* Background layers */}
          <ParticleField />
          <GlowOrb />

          <motion.div
            className="relative z-[2] min-h-screen bg-transparent font-inter antialiased"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <Navbar />
            <Hero />
            <About />
            <TechStack />
            <Projects />
            <Skills />
            <Statement />
            <Contact />
            <Footer />
          </motion.div>
        </>
      )}
    </>
  );
}
