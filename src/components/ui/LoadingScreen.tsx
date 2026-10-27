import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => {
    const duration = 2200;
    const intervalTime = duration / 100;

    intervalRef.current = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(intervalRef.current);
          setTimeout(() => {
            setDone(true);
            setTimeout(onComplete, 900);
          }, 400);
          return 100;
        }
        // Ease-in: slow start, fast end
        const step = prev < 60 ? 1 : prev < 85 ? 1 : 2;
        return Math.min(prev + step, 100);
      });
    }, intervalTime);

    return () => clearInterval(intervalRef.current);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: 'var(--ink)' }}
          initial={{ opacity: 1 }}
          exit={{
            clipPath: ['inset(0% 0% 0% 0%)', 'inset(0% 0% 100% 0%)'],
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
          }}
        >
          {/* Tomato sphere SVG — inflates with count */}
          <motion.div
            className="relative mb-16"
            animate={{ scale: 0.4 + count * 0.006 }}
            transition={{ duration: 0.05, ease: 'linear' }}
          >
            {/* Outer glow */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(255,74,46,0.4) 0%, transparent 70%)',
                filter: 'blur(20px)',
                transform: 'scale(1.5)',
              }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Glossy sphere */}
            <motion.div
              className="w-32 h-32 rounded-full relative overflow-hidden"
              style={{
                background: 'radial-gradient(circle at 35% 30%, #FF7A5C 0%, #FF4A2E 45%, #CC2800 100%)',
                boxShadow: '0 20px 60px rgba(255,74,46,0.5), inset 0 -10px 20px rgba(0,0,0,0.3)',
              }}
            >
              {/* Specular highlight */}
              <div
                className="absolute top-[15%] left-[20%] w-[35%] h-[25%] rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(255,255,255,0.7) 0%, transparent 100%)',
                  filter: 'blur(4px)',
                }}
              />
            </motion.div>
          </motion.div>

          {/* Counter */}
          <div className="relative flex items-end gap-1">
            <motion.span
              key={count}
              className="text-cream font-mono"
              style={{ fontSize: 'var(--step-5)', lineHeight: 1, fontWeight: 700 }}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.1 }}
            >
              {String(count).padStart(2, '0')}
            </motion.span>
            <span
              className="text-cream font-mono mb-2"
              style={{ fontSize: 'var(--step-2)', opacity: 0.4 }}
            >
              %
            </span>
          </div>

          {/* Label */}
          <p
            className="text-lavender font-mono mt-6 tracking-[0.3em] uppercase"
            style={{ fontSize: 'var(--step--2)' }}
          >
            Loading
          </p>

          {/* Progress bar */}
          <div
            className="absolute bottom-0 left-0 h-[3px] bg-tomato transition-all"
            style={{ width: `${count}%`, transition: 'width 0.05s linear' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
