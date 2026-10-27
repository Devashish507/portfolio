import { useState, useEffect, Suspense, lazy } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Journey } from './components/sections/Journey';
import { Projects } from './components/sections/Projects';
import { CompetitiveProgramming } from './components/sections/CompetitiveProgramming';
import { Capabilities } from './components/sections/Capabilities';
import { Contact } from './components/sections/Contact';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { GlassNav } from './components/ui/GlassNav';
import { CustomCursor } from './components/ui/CustomCursor';
import { useLenis } from './hooks/useLenis';
import { useWebGLSupport } from './hooks/useWebGLSupport';
import './App.css';

// Lazy-load the 3D canvas so it doesn't block initial paint
const Scene = lazy(() => import('./three/Scene').then((m) => ({ default: m.Scene })));

function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const { supported } = useWebGLSupport();

  // Wire Lenis smooth scroll + GSAP ScrollTrigger
  useLenis();

  // Track active section via IntersectionObserver
  useEffect(() => {
    if (loading) return;

    const sectionIds = ['hero', 'about', 'skills', 'projects', 'journey', 'contact'];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id) || document.querySelector(`section:nth-of-type(${sectionIds.indexOf(id) + 1})`);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
            // Rough scroll progress within section
            setScrollProgress(entry.intersectionRatio);
          }
        },
        { threshold: [0, 0.25, 0.5, 0.75, 1] }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [loading]);

  return (
    <>
      {/* Custom cursor — decorative, disabled on touch */}
      <CustomCursor />

      <main className="relative min-h-screen w-full overflow-x-hidden">
        {/* ── Persistent 3D canvas ────────────────────────────── */}
        {supported && !loading && (
          <Suspense fallback={null}>
            <Scene activeSection={activeSection} scrollProgress={scrollProgress} />
          </Suspense>
        )}

        {/* ── Page content ────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {loading ? (
            <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
          ) : (
            <>
              <GlassNav />
              <Hero />
              <About />
              <Capabilities />
              <Projects />
              <Journey />
              <CompetitiveProgramming />
              <Contact />
            </>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}

export default App;
