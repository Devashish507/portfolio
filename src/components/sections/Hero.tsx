import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { personal, social } from '../../data/content';
import profileImg from '../../assets/profile.jpeg';

// Framer Motion requires bezier as a tuple [number,number,number,number]
const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const letterVariants = {
  hidden: { y: 120, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: i * 0.04,
      duration: 0.9,
      ease: EASE_OUT_EXPO,
    },
  }),
};

function SplitText({ text, className }: { text: string; className?: string }) {
  return (
    <span className={`inline-flex overflow-hidden ${className ?? ''}`}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          custom={i}
          variants={letterVariants}
          initial="hidden"
          animate="visible"
          className="inline-block"
          style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

export const Hero = () => {
  const scrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative min-h-screen w-full overflow-hidden flex flex-col"
      style={{ background: 'var(--lavender)' }}
      aria-label="Hero section"
    >
      {/* ── Background grid ─────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(19,15,31,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(19,15,31,0.06) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* ── Ink diagonal zone ───────────────────────── */}
      <div
        className="absolute top-0 right-0 w-[35%] h-full pointer-events-none"
        style={{
          background: 'var(--ink)',
          clipPath: 'polygon(30% 0%, 100% 0%, 100% 100%, 0% 100%)',
        }}
      />

      {/* ── Chartreuse stripe ───────────────────────── */}
      <div
        className="absolute top-0 right-0 w-[35%] h-full pointer-events-none"
        style={{
          background: 'var(--chartreuse)',
          clipPath: 'polygon(28% 0%, 30% 0%, 2% 100%, 0% 100%)',
        }}
      />

      {/* ── Content ─────────────────────────────────── */}
      <div className="relative z-10 flex flex-col h-full min-h-screen px-6 md:px-12 lg:px-20 pt-24 pb-12">

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-3 mb-auto"
        >
          <span className="badge-tomato">{personal.status}</span>
          <span className="font-mono text-xs text-ink/50 uppercase tracking-widest">
            {personal.location}
          </span>
        </motion.div>

        {/* Massive heading */}
        <div className="mt-8 md:mt-0 flex-1 flex flex-col justify-center">
          <h1
            className="font-display text-ink uppercase leading-[0.8] select-none"
            style={{ fontSize: 'clamp(5rem, 16vw, 22rem)' }}
            aria-label="Devashish Kaware"
          >
            <div className="overflow-hidden">
              <SplitText text="DEVASHISH" />
            </div>
            <div className="overflow-hidden flex items-center">
              <SplitText text="KAWARE" />
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.2, type: 'spring', stiffness: 400, damping: 20 }}
                className="inline-block ml-4 w-[0.15em] h-[0.15em] rounded-full align-baseline"
                style={{
                  background: 'var(--tomato)',
                  boxShadow: '0 0 30px var(--tomato)',
                  marginBottom: '0.1em',
                }}
              />
            </div>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: EASE_OUT_EXPO }}
            className="mt-6 font-mono text-ink/60 max-w-md"
            style={{ fontSize: 'var(--step-0)' }}
          >
            {personal.tagline} — {personal.currentRole}
          </motion.p>
        </div>

        {/* Bottom row */}
        <div className="flex items-end justify-between mt-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="flex gap-4"
          >
            {social.slice(0, 2).map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-ink/50 uppercase tracking-widest hover:text-ink transition-colors"
              >
                {s.name}
              </a>
            ))}
          </motion.div>

          <motion.button
            onClick={scrollDown}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="scroll-cue text-ink"
            aria-label="Scroll to about section"
          >
            <ArrowDown size={16} />
            <span>Scroll</span>
          </motion.button>
        </div>
      </div>

      {/* ── Photo card ──────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, x: 60, rotate: 6 }}
        animate={{ opacity: 1, x: 0, rotate: 3 }}
        transition={{ delay: 0.6, duration: 1, ease: EASE_OUT_EXPO }}
        drag
        dragConstraints={{ left: -80, right: 80, top: -80, bottom: 80 }}
        whileHover={{ scale: 1.04, rotate: 0, zIndex: 30 }}
        whileTap={{ scale: 0.97 }}
        data-cursor="drag"
        className="absolute top-[15%] right-[5%] w-[220px] md:w-[280px] z-20 cursor-grab"
        style={{ userSelect: 'none' }}
      >
        <div className="bg-cream p-3 pb-10 shadow-2xl" style={{ border: '2px solid var(--ink)' }}>
          <div className="aspect-[3/4] overflow-hidden bg-lavender mb-3">
            <img
              src={profileImg}
              alt="Devashish Kaware — creative developer"
              className="w-full h-full object-cover pointer-events-none"
            />
          </div>
          <div className="flex justify-between items-center px-1">
            <span className="font-display text-ink text-2xl uppercase">DEVASHISH</span>
            <span className="font-mono text-xs px-2 py-0.5 rounded-full border border-ink text-ink">
              ME
            </span>
          </div>
        </div>
      </motion.div>

      {/* ── Role chips ──────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, rotate: -8, y: 40 }}
        animate={{ opacity: 1, rotate: -6, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8, ease: EASE_OUT_EXPO }}
        drag
        dragConstraints={{ left: -80, right: 80, top: -80, bottom: 80 }}
        whileHover={{ scale: 1.06, zIndex: 30 }}
        data-cursor="drag"
        className="absolute top-[8%] right-[30%] z-20 cursor-grab"
      >
        <div
          className="px-4 py-3 font-mono text-xs uppercase tracking-widest"
          style={{ background: 'var(--chartreuse)', color: 'var(--ink)', border: '2px solid var(--ink)', boxShadow: '4px 4px 0 var(--ink)' }}
        >
          Flutter Dev
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, rotate: 6, y: 40 }}
        animate={{ opacity: 1, rotate: 4, y: 0 }}
        transition={{ delay: 1.0, duration: 0.8, ease: EASE_OUT_EXPO }}
        drag
        dragConstraints={{ left: -80, right: 80, top: -80, bottom: 80 }}
        whileHover={{ scale: 1.06, zIndex: 30 }}
        data-cursor="drag"
        className="absolute bottom-[20%] right-[28%] z-20 cursor-grab"
      >
        <div
          className="px-4 py-3 font-mono text-xs uppercase tracking-widest"
          style={{ background: 'var(--tomato)', color: 'var(--ink)', border: '2px solid var(--ink)', boxShadow: '4px 4px 0 var(--ink)' }}
        >
          ML Enthusiast
        </div>
      </motion.div>
    </section>
  );
};
