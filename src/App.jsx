import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import CustomCursor from './components/CustomCursor';
import CloudScrollTransition from './components/CloudScrollTransition';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasHover, setHasHover] = useState(false);

  useEffect(() => {
    // Disable browser automatic scroll restoration so app always starts at the top Hero section
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Detect if the device has hover capability (supports mouse pointer hover)
    const mediaQuery = window.matchMedia('(hover: hover)');
    setHasHover(mediaQuery.matches);

    const handleChange = (e) => {
      setHasHover(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = '';
      window.scrollTo(0, 0);
    }
  }, [isLoading]);

  return (
    // Only hide default cursor on screens supporting hover
    <div className={`bg-black text-neutral-950 transition-colors duration-300 min-h-screen ${hasHover ? 'md:cursor-none' : ''}`}>

      {/* <CloudScrollTransition /> */}

      {/* 3D Physics Trailing Cursor - only rendered on hover-capable devices */}
      {hasHover && <CustomCursor />}

      {/* AnimatePresence allows the Preloader to play its slide-up exit animation */}
      <AnimatePresence>
        {isLoading && (
          <Preloader key="preloader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Portfolio Content (Pre-rendered for butter-smooth transition without mounting stutter) */}
      <motion.div
        key="content"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{ pointerEvents: isLoading ? "none" : "auto", willChange: "opacity" }}
      >
        <Navbar />
        <main className="pb-16 md:pb-0">
          <Hero isLoading={isLoading} />
          <Projects />
          <About />
          <Experience />
          <Skills />
          <Education />
          <Certifications />
          <Contact />
        </main>
      </motion.div>

    </div>
  );
}

export default App;