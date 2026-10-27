import { motion } from 'framer-motion';
import { ArrowUpRight, FileText, Mail } from 'lucide-react';
import { personal, social } from '../../data/content';

export const Contact = () => {
  return (
    <footer
      id="contact"
      className="relative w-full overflow-hidden section-pad"
      style={{ background: 'var(--chartreuse)' }}
      aria-label="Contact section"
    >
      {/* ── Marquee background ─────────────────────────── */}
      <div className="absolute top-0 left-0 w-full overflow-hidden pointer-events-none select-none h-24 flex items-center opacity-20">
        <div className="marquee-inner">
          {Array(4).fill("LET'S BUILD SOMETHING • LET'S TALK • ").map((t, i) => (
            <span key={i} className="font-display text-ink whitespace-nowrap text-6xl uppercase mr-8">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ── Section label ───────────────────────────────── */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 lg:px-20">
        <div className="mb-12 flex items-center gap-4">
          <span className="font-mono text-ink/50" style={{ fontSize: 'var(--step--1)' }}>
            05 /
          </span>
          <span className="font-mono text-ink/40 uppercase tracking-widest" style={{ fontSize: 'var(--step--2)' }}>
            Contact
          </span>
          <div className="flex-1 h-px bg-ink/10" />
        </div>

        {/* ── Main headline ───────────────────────────────── */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-ink uppercase leading-[0.82] mb-16"
          style={{ fontSize: 'clamp(4rem, 12vw, 18rem)' }}
        >
          Let's<br />Build<br />Something
        </motion.h2>

        {/* ── CTAs ─────────────────────────────────────────── */}
        <div className="flex flex-wrap gap-6 mb-20">
          <motion.a
            href={`mailto:${personal.email}`}
            whileHover={{ x: -4, y: -4 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="inline-flex items-center gap-3 px-8 py-4 font-mono font-bold uppercase tracking-widest text-sm"
            style={{
              background: 'var(--ink)',
              color: 'var(--cream)',
              border: '2px solid var(--ink)',
              boxShadow: '6px 6px 0 var(--ink)',
            }}
            aria-label="Send email to Devashish"
          >
            <Mail size={16} />
            Email Me
          </motion.a>

          <motion.a
            href={personal.cvLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: -4, y: -4 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="inline-flex items-center gap-3 px-8 py-4 font-mono font-bold uppercase tracking-widest text-sm"
            style={{
              background: 'transparent',
              color: 'var(--ink)',
              border: '2px solid var(--ink)',
              boxShadow: '6px 6px 0 var(--ink)',
            }}
            aria-label="Download Devashish's CV"
          >
            <FileText size={16} />
            Download CV
          </motion.a>
        </div>

        {/* ── Bottom row: social + copyright ──────────────── */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 pt-12 border-t-2 border-ink/20">
          {/* Social links */}
          <nav aria-label="Social links">
            <ul className="flex flex-wrap gap-6">
              {social.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 font-mono font-bold uppercase tracking-widest text-ink hover:opacity-60 transition-opacity"
                    style={{ fontSize: 'var(--step--1)' }}
                    aria-label={`${s.name} profile`}
                  >
                    {s.name}
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-opacity -translate-y-0.5 group-hover:-translate-y-1 transition-transform"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Copyright */}
          <p className="font-mono text-ink/50 uppercase tracking-widest" style={{ fontSize: 'var(--step--2)' }}>
            © 2026 Devashish Kaware
          </p>
        </div>
      </div>
    </footer>
  );
};
