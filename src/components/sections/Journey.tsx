import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { journeyItems } from '../../data/content';

const TYPE_COLOR = {
  education: 'var(--chartreuse)',
  experience: 'var(--tomato)',
};

export const Journey = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="journey"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden section-pad"
      style={{ background: 'var(--lavender)' }}
      aria-label="Journey and experience section"
    >
      {/* Background number */}
      <div
        className="absolute top-8 right-8 font-mono text-ink/5 pointer-events-none select-none"
        style={{ fontSize: 'clamp(8rem, 20vw, 24rem)', lineHeight: 1 }}
      >
        04
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-12 lg:px-20">
        {/* Section label */}
        <div className="mb-16 flex items-center gap-4">
          <span className="font-mono text-ink" style={{ fontSize: 'var(--step--1)' }}>
            04 /
          </span>
          <span className="font-mono text-ink/40 uppercase tracking-widest" style={{ fontSize: 'var(--step--2)' }}>
            Experience & Education
          </span>
          <div className="flex-1 h-px bg-ink/10" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
          {/* Left sticky title */}
          <div className="lg:sticky lg:top-24 h-fit">
            <motion.h2
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-ink uppercase leading-[0.85]"
              style={{ fontSize: 'clamp(3rem, 6vw, 8rem)' }}
            >
              My<br />
              <span style={{ color: 'var(--tomato)' }}>Journey</span>
            </motion.h2>
            <p className="font-mono text-ink/50 mt-6 max-w-xs leading-relaxed" style={{ fontSize: 'var(--step--1)' }}>
              From early school days to professional engineering — a continuous cycle of learning and building.
            </p>
          </div>

          {/* Timeline */}
          <div className="lg:col-span-2 relative pl-8 md:pl-12">
            {/* Track */}
            <div
              className="absolute top-0 left-0 w-0.5 h-full"
              style={{ background: 'rgba(19,15,31,0.1)' }}
            />
            {/* Progress line */}
            <motion.div
              className="absolute top-0 left-0 w-0.5 origin-top"
              style={{
                height: lineHeight,
                background: 'var(--chartreuse)',
                boxShadow: '0 0 8px var(--chartreuse)',
              }}
            />

            <div className="space-y-20">
              {journeyItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  {/* Node */}
                  <div
                    className="absolute -left-[calc(2rem+1px)] md:-left-[calc(3rem+1px)] top-2 w-3 h-3 rounded-full z-10"
                    style={{
                      background: TYPE_COLOR[item.type as keyof typeof TYPE_COLOR],
                      boxShadow: `0 0 0 3px var(--lavender), 0 0 0 5px ${TYPE_COLOR[item.type as keyof typeof TYPE_COLOR]}`,
                    }}
                  />

                  {/* Year */}
                  <span
                    className="font-mono text-ink/40 uppercase tracking-widest block mb-2"
                    style={{ fontSize: 'var(--step--2)' }}
                  >
                    {item.year}
                  </span>

                  {/* Title */}
                  <h3
                    className="font-display text-ink uppercase leading-[0.85] mb-2"
                    style={{ fontSize: 'clamp(2rem, 5vw, 5rem)' }}
                  >
                    {item.title}
                  </h3>

                  {/* Role + location */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className="font-mono text-ink font-bold uppercase tracking-widest"
                      style={{ fontSize: 'var(--step--1)' }}
                    >
                      {item.role}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-ink/30" />
                    <span className="font-mono text-ink/50 uppercase tracking-widest" style={{ fontSize: 'var(--step--1)' }}>
                      {item.location}
                    </span>
                    {/* Type badge */}
                    <span
                      className="font-mono text-xs px-2 py-0.5 uppercase tracking-widest rounded-sm"
                      style={{
                        background: TYPE_COLOR[item.type as keyof typeof TYPE_COLOR],
                        color: 'var(--ink)',
                      }}
                    >
                      {item.type}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
