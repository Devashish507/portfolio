import { motion } from 'framer-motion';
import { cpProfiles } from '../../data/content';
import { ArrowUpRight } from 'lucide-react';

export const CompetitiveProgramming = () => {
  return (
    <section
      className="relative w-full overflow-hidden section-pad"
      style={{ background: 'var(--ink)' }}
      aria-label="Competitive programming profiles"
    >
      {/* Marquee background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none flex items-center opacity-5">
        <div className="marquee-inner">
          {Array(4).fill('COMPETITIVE PROGRAMMING • DSA • ALGORITHMS • ').map((t, i) => (
            <span key={i} className="font-display text-cream whitespace-nowrap text-6xl uppercase mr-8">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-12 lg:px-20">
        {/* Label */}
        <div className="mb-12 flex items-center gap-4">
          <span className="font-mono text-tomato" style={{ fontSize: 'var(--step--1)' }}>
            — /
          </span>
          <span className="font-mono text-cream/40 uppercase tracking-widest" style={{ fontSize: 'var(--step--2)' }}>
            Competitive Programming
          </span>
          <div className="flex-1 h-px bg-cream/10" />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-cream uppercase mb-12"
          style={{ fontSize: 'clamp(3rem, 6vw, 8rem)', lineHeight: 0.85 }}
        >
          Code &<br /><span style={{ color: 'var(--chartreuse)' }}>Compete</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cpProfiles.map((profile, i) => (
            <motion.a
              key={profile.title}
              href={profile.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              whileHover={{ y: -6 }}
              className="group block p-8 relative overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              aria-label={`${profile.title} — ${profile.description}`}
            >
              {/* Chartreuse edge on hover */}
              <div
                className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                style={{ background: 'var(--chartreuse)' }}
              />

              <div className="flex justify-between items-start mb-6">
                <span
                  className="font-mono text-xs text-cream/30 uppercase tracking-widest"
                  style={{ fontSize: 'var(--step--2)' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="text-chartreuse"
                >
                  <ArrowUpRight size={20} />
                </motion.div>
              </div>

              <h3
                className="font-display text-cream uppercase mb-2"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 0.85 }}
              >
                {profile.title}
              </h3>
              <p
                className="font-mono text-cream/40 uppercase tracking-widest"
                style={{ fontSize: 'var(--step--2)' }}
              >
                {profile.description}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
