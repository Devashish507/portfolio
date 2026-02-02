import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Journey } from './components/sections/Journey';
import { Projects } from './components/sections/Projects';
import { CompetitiveProgramming } from './components/sections/CompetitiveProgramming';
import { Capabilities } from './components/sections/Capabilities';
import { Contact } from './components/sections/Contact';
import { LoadingScreen } from './components/ui/LoadingScreen';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-background text-foreground">
      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
        ) : (
          <>
            <Hero />
            <About />
            <Journey />
            <Projects />
            <Capabilities />
            <CompetitiveProgramming />
            <Contact />
          </>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
