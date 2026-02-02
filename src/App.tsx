
// import { Navbar } from './components/ui/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Journey } from './components/sections/Journey';
import { Projects } from './components/sections/Projects';
import { CompetitiveProgramming } from './components/sections/CompetitiveProgramming';
import { Capabilities } from './components/sections/Capabilities';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-background text-foreground">
      {/* <Navbar /> */}
      <Hero />
      <About />
      <Journey />
      <Projects />
      <Capabilities />
      <CompetitiveProgramming />
      <Contact />
    </main>
  );
}

export default App;
