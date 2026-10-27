import { Suspense, lazy, useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { useWebGLSupport } from '../hooks/useWebGLSupport';
import { useReducedMotion } from '../hooks/useReducedMotion';

// Lazy-load all 3D scenes for code splitting
const HeroScene = lazy(() => import('./HeroScene'));
const AboutScene = lazy(() => import('./AboutScene'));
const SkillsScene = lazy(() => import('./SkillsScene'));
const ProjectsScene = lazy(() => import('./ProjectsScene'));
const TimelineScene = lazy(() => import('./TimelineScene'));
const ContactScene = lazy(() => import('./ContactScene'));

// Fallback while scene loads — transparent
function SceneFallback() {
  return null;
}

interface SceneProps {
  activeSection: string;
  scrollProgress: number;
}

export function Scene({ activeSection, scrollProgress }: SceneProps) {
  const { supported, tier } = useWebGLSupport();
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Pause render when canvas not visible (frameloop="demand" switching)
  useEffect(() => {
    if (!canvasRef.current) return;
    const observer = new IntersectionObserver(
      () => {
        // Canvas visibility handled by R3F frameloop prop
      },
      { threshold: 0 }
    );
    observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, []);

  if (!supported) return null;

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
      role="presentation"
    >
      <Canvas
        ref={canvasRef}
        dpr={[1, tier === 'low' ? 1 : 1.75]}
        frameloop={reducedMotion ? 'demand' : 'always'}
        gl={{
          antialias: tier !== 'low',
          alpha: true,
          powerPreference: 'high-performance',
        }}
        camera={{ position: [0, 0, 8], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        {/* Ambient light for base visibility */}
        <ambientLight intensity={0.3} />
        
        {/* Colored key lights */}
        <pointLight position={[5, 5, 5]} color="#B7A3FF" intensity={1.5} />
        <pointLight position={[-5, -5, 3]} color="#C8FF2E" intensity={1} />
        <pointLight position={[0, 5, -5]} color="#FF4A2E" intensity={0.8} />

        <Suspense fallback={<SceneFallback />}>
          {activeSection === 'hero' && (
            <HeroScene scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
          )}
          {activeSection === 'about' && (
            <AboutScene scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
          )}
          {activeSection === 'skills' && (
            <SkillsScene scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
          )}
          {activeSection === 'projects' && (
            <ProjectsScene scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
          )}
          {(activeSection === 'journey' || activeSection === 'experience') && (
            <TimelineScene scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
          )}
          {activeSection === 'contact' && (
            <ContactScene scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
