import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { navLinks } from '../../data/content';

export function GlassNav() {
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 100], [0, 1]);
  const navRef = useRef<HTMLDivElement>(null);

  // Section observer for active state
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const sections = document.querySelectorAll('section[id], div[id]');
    sections.forEach((section) => {
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(section.id);
        },
        { threshold: 0.4 }
      );
      obs.observe(section);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      {/* Desktop pill nav */}
      <motion.nav
        ref={navRef}
        style={{ opacity }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center"
        aria-label="Main navigation"
      >
        <div className="glass-dark rounded-full px-6 py-3 flex items-center gap-1">
          {/* Logo */}
          <a
            href="#"
            className="font-display text-cream mr-4 text-lg font-bold"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            DK<span className="text-chartreuse">.</span>
          </a>

          {/* Nav items */}
          {navLinks.map((link) => {
            const isActive = active === link.href.replace('#', '');
            return (
              <button
                key={link.name}
                onClick={() => scrollTo(link.href)}
                className={`
                  relative px-3 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors duration-200
                  ${isActive ? 'text-chartreuse' : 'text-cream/60 hover:text-cream'}
                `}
              >
                {/* Active indicator */}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white/10"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative">
                  <span className="text-chartreuse/50 mr-1">{link.label}</span>
                  {link.name}
                </span>
              </button>
            );
          })}
        </div>
      </motion.nav>

      {/* Top-left logo always visible */}
      <div className="fixed top-6 left-6 z-50 flex items-center gap-4">
        <a href="#" className="font-display text-ink text-xl font-bold mix-blend-difference">
          DK<span style={{ color: 'var(--chartreuse)' }}>.</span>
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="fixed top-6 right-6 z-50 md:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <motion.span
          animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 6 : 0 }}
          className="w-6 h-0.5 bg-ink block origin-center"
          style={{ background: 'var(--ink)' }}
        />
        <motion.span
          animate={{ opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0 : 1 }}
          className="w-6 h-0.5 block"
          style={{ background: 'var(--ink)' }}
        />
        <motion.span
          animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -6 : 0 }}
          className="w-6 h-0.5 block origin-center"
          style={{ background: 'var(--ink)' }}
        />
      </button>

      {/* Mobile menu overlay */}
      <motion.div
        initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={{ clipPath: menuOpen ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-40 md:hidden flex flex-col items-start justify-center px-8"
        style={{ background: 'var(--ink)' }}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul className="space-y-4">
            {navLinks.map((link, i) => (
              <motion.li
                key={link.name}
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: menuOpen ? 0 : -30, opacity: menuOpen ? 1 : 0 }}
                transition={{ delay: menuOpen ? i * 0.06 : 0 }}
              >
                <button
                  onClick={() => scrollTo(link.href)}
                  className="flex items-baseline gap-4 group"
                >
                  <span className="font-mono text-xs text-chartreuse">{link.label}</span>
                  <span
                    className="font-display text-cream text-5xl font-bold uppercase group-hover:text-chartreuse transition-colors"
                    style={{ fontSize: 'var(--step-4)' }}
                  >
                    {link.name}
                  </span>
                </button>
              </motion.li>
            ))}
          </ul>
        </nav>
      </motion.div>
    </>
  );
}
