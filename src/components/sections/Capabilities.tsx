import { motion } from 'framer-motion';
import { allSkills, skills } from '../../data/content';

const ACCENT_BG: Record<string, string> = {
  chartreuse: 'var(--chartreuse)',
  tomato:     'var(--tomato)',
  lavender:   'var(--lavender)',
};

function SkillPill({
  name,
  accent,
  delay,
}: {
  name: string;
  accent: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ scale: 1.05, y: -3 }}
      className="inline-flex items-center px-4 py-2 rounded-full font-mono font-bold uppercase tracking-widest cursor-default select-none"
      style={{
        background: ACCENT_BG[accent] ?? 'var(--lavender)',
        color: 'var(--ink)',
        fontSize: 'var(--step--1)',
        border: '1.5px solid var(--ink)',
      }}
    >
      {name}
    </motion.div>
  );
}

export const Capabilities = () => {
  return (
    <section
      id="skills"
      className="relative min-h-screen w-full overflow-hidden section-pad"
      style={{ background: 'var(--lavender-light)' }}
      aria-label="Skills section"
    >
      {/* Background number */}
      <div
        className="absolute top-8 right-8 font-mono text-ink/5 pointer-events-none select-none"
        style={{ fontSize: 'clamp(8rem, 20vw, 24rem)', lineHeight: 1 }}
      >
        02
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-12 lg:px-20">
        {/* Section label */}
        <div className="mb-16 flex items-center gap-4">
          <span className="font-mono text-tomato" style={{ fontSize: 'var(--step--1)' }}>
            02 /
          </span>
          <span className="font-mono text-ink/40 uppercase tracking-widest" style={{ fontSize: 'var(--step--2)' }}>
            Skills & Capabilities
          </span>
          <div className="flex-1 h-px bg-ink/10" />
        </div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-ink uppercase mb-16"
          style={{ fontSize: 'clamp(3rem, 7vw, 9rem)', lineHeight: 0.85 }}
        >
          The Stack
        </motion.h2>

        {/* Skill categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          {[
            { title: 'Core',           items: skills.core,       accent: 'tomato'     },
            { title: 'Web & Backend',  items: skills.webBackend, accent: 'chartreuse' },
            { title: 'DevOps & Tools', items: skills.devops,     accent: 'lavender'   },
          ].map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1, duration: 0.7 }}
            >
              <h3
                className="font-mono text-ink/50 uppercase tracking-widest mb-6"
                style={{ fontSize: 'var(--step--2)' }}
              >
                — {cat.title}
              </h3>
              <ul className="space-y-2">
                {cat.items.map((item) => (
                  <li key={item} className="font-display text-ink text-2xl uppercase font-bold">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* All skills as pills */}
        <div>
          <p className="font-mono text-ink/40 uppercase tracking-widest mb-8" style={{ fontSize: 'var(--step--2)' }}>
            — Full technology list
          </p>
          <div className="flex flex-wrap gap-3">
            {allSkills.map((skill, i) => (
              <SkillPill
                key={skill.name}
                name={skill.name}
                accent={skill.accent}
                delay={i * 0.04}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
