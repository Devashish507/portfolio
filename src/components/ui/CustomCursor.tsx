import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useCursorState } from '../../hooks/useCursorState';

// Disable on touch devices
function isTouchDevice() {
  return typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;
}

const CURSOR_SIZES: Record<string, { width: number; height: number }> = {
  default: { width: 20, height: 20 },
  link:    { width: 48, height: 48 },
  drag:    { width: 56, height: 40 },
  text:    { width: 4, height: 28 },
  hidden:  { width: 0, height: 0 },
};

const BORDER_RADII: Record<string, string> = {
  default: '50%',
  link:    '50%',
  drag:    '30%',
  text:    '2px',
  hidden:  '50%',
};

export function CustomCursor() {
  if (isTouchDevice()) return null;

  return <CursorInner />;
}

function CursorInner() {
  const { state, pos } = useCursorState();

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);

  const springConfig = { stiffness: 600, damping: 40, mass: 0.5 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  // Slower trailing dot
  const trailX = useSpring(rawX, { stiffness: 150, damping: 30 });
  const trailY = useSpring(rawY, { stiffness: 150, damping: 30 });

  useEffect(() => {
    rawX.set(pos.x);
    rawY.set(pos.y);
  }, [pos.x, pos.y, rawX, rawY]);

  const size = CURSOR_SIZES[state] || CURSOR_SIZES.default;
  const radius = BORDER_RADII[state] || BORDER_RADII.default;

  return (
    <>
      {/* Main cursor blob */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none mix-blend-difference"
        style={{
          x,
          y,
          translateX: '-50%',
          translateY: '-50%',
          zIndex: 9999,
        }}
        animate={{
          width: size.width,
          height: size.height,
          borderRadius: radius,
          backgroundColor: state === 'text' ? 'var(--cream)' : 'var(--tomato)',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      />

      {/* Trailing ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none"
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
          zIndex: 9998,
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1.5px solid var(--tomato)',
          opacity: 0.4,
        }}
        animate={{ scale: state === 'link' ? 1.5 : 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      />
    </>
  );
}
