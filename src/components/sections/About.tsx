import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { personal } from '../../data/content';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const lineVariants = {
  hidden: { y: '100%', opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: i * 0.15,
      duration: 0.9,
      ease: EASE_OUT_EXPO,
    },
  }),
};

export const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden section-pad"
      style={{ background: 'var(--ink)' }}
      aria-label="About section"
    >
      {/* Background number */}
      <div
        className="absolute top-8 left-8 font-mono text-cream/5 pointer-events-none select-none"
        style={{ fontSize: 'clamp(8rem, 20vw, 24rem)', lineHeight: 1 }}
      >
        01
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-12 lg:px-20">
        {/* Section label */}
        <div className="mb-12 flex items-center gap-4">
          <span className="font-mono text-chartreuse" style={{ fontSize: 'var(--step--1)' }}>
            01 /
          </span>
          <span className="font-mono text-cream/40 uppercase tracking-widest" style={{ fontSize: 'var(--step--2)' }}>
            About
          </span>
          <div className="flex-1 h-px bg-cream/10" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: headline + bio */}
          <div>
            <h2
              className="font-display text-cream uppercase leading-[0.85] mb-10"
              style={{ fontSize: 'clamp(3rem, 7vw, 9rem)' }}
            >
              {['Creative', 'Developer', 'Based in India'].map((line, i) => (
                <div key={line} className="overflow-hidden">
                  <motion.span
                    className="block"
                    custom={i}
                    variants={lineVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {line}
                  </motion.span>
                </div>
              ))}
            </h2>

            <div className="space-y-4 max-w-md">
              {personal.bio.map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.15, duration: 0.7 }}
                  className="font-mono text-cream/70 leading-relaxed"
                  style={{ fontSize: 'var(--step-0)' }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>

          {/* Right: status card */}
          <motion.div style={{ y }} className="relative">
            <motion.div
              initial={{ opacity: 0, rotate: 3 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
              className="relative"
            >
              <div
                className="p-8 relative z-10"
                style={{
                  background: 'var(--lavender)',
                  border: '2px solid var(--chartreuse)',
                  boxShadow: '8px 8px 0 var(--chartreuse)',
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-ink text-xs uppercase tracking-widest">
                    Current Status
                  </span>
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--tomato)' }} />
                </div>

                <ul className="space-y-4">
                  {[
                    { label: 'Role',     value: 'Engineering Intern', accent: '#C8FF2E' },
                    { label: 'Company',  value: 'Assent Inc.',        accent: '#FF4A2E' },
                    { label: 'Focus',    value: 'Building Cool Stuff',accent: '#B7A3FF' },
                    { label: 'Location', value: 'Pune, India',        accent: '#C8FF2E' },
                  ].map((item) => (
                    <li key={item.label} className="flex items-start gap-4">
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                        style={{ background: item.accent }}
                      />
                      <div>
                        <div className="font-mono text-ink/50 text-xs uppercase tracking-widest">
                          {item.label}
                        </div>
                        <div className="font-display text-ink text-xl uppercase font-bold">
                          {item.value}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Shadow offset */}
              <div
                className="absolute inset-0 -z-10"
                style={{ transform: 'translate(8px, 8px)', background: 'var(--chartreuse)' }}
              />
            </motion.div>

            {/* Decorative ring */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
              className="absolute -top-8 -right-8 w-24 h-24 rounded-full border-4"
              style={{ borderColor: 'var(--tomato)', background: 'transparent' }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
