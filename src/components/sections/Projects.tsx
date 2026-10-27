import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { projects } from '../../data/content';

const ACCENT_BG = {
  chartreuse: 'var(--chartreuse)',
  tomato: 'var(--tomato)',
  lavender: 'var(--lavender)',
};

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: typeof projects[0];
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8 }}
      className="group relative cursor-pointer"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`View ${project.title} project`}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
    >
      {/* Card */}
      <div
        className="h-full p-8 flex flex-col justify-between min-h-[420px] relative overflow-hidden"
        style={{
          background: 'var(--ink)',
          border: '2px solid rgba(255,255,255,0.08)',
        }}
      >
        {/* Accent color fill on hover */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
          style={{ background: ACCENT_BG[project.accent] }}
        />

        {/* Top row */}
        <div className="flex items-start justify-between relative z-10">
          <div>
            <span
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: ACCENT_BG[project.accent] }}
            >
              {String(index + 1).padStart(2, '0')} /
            </span>
            <h3
              className="font-display text-cream uppercase mt-1 leading-[0.85]"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
            >
              {project.title}
            </h3>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileHover={{ opacity: 1, scale: 1 }}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: ACCENT_BG[project.accent] }}
          >
            <ArrowUpRight size={18} color="var(--ink)" />
          </motion.div>
        </div>

        {/* Tags */}
        <div className="flex gap-2 flex-wrap relative z-10 mt-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs px-2 py-1 rounded uppercase tracking-widest"
              style={{
                background: 'rgba(255,255,255,0.05)',
                color: 'rgba(255,255,255,0.4)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bottom */}
        <div className="relative z-10">
          <p
            className="font-mono text-cream/50 leading-relaxed mb-6"
            style={{ fontSize: 'var(--step--1)' }}
          >
            {project.description}
          </p>

          {/* Chartreuse bottom edge on hover */}
          <div
            className="h-0.5 w-0 group-hover:w-full transition-all duration-500"
            style={{ background: ACCENT_BG[project.accent] }}
          />
        </div>
      </div>
    </motion.article>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: typeof projects[0];
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0" style={{ background: 'rgba(19,15,31,0.85)', backdropFilter: 'blur(8px)' }} />

      {/* Modal card */}
      <motion.div
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-lg w-full p-10"
        style={{
          background: 'var(--lavender)',
          border: `3px solid ${ACCENT_BG[project.accent]}`,
          boxShadow: `12px 12px 0 ${ACCENT_BG[project.accent]}`,
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center"
          aria-label="Close modal"
        >
          <X size={20} color="var(--ink)" />
        </button>

        {/* Content */}
        <span className="font-mono text-ink/50 text-xs uppercase tracking-widest">
          {project.subtitle}
        </span>
        <h2
          className="font-display text-ink uppercase mt-1 mb-4 leading-[0.85]"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
        >
          {project.title}
        </h2>

        <div className="flex gap-2 flex-wrap mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs px-2 py-1 uppercase tracking-widest"
              style={{
                background: ACCENT_BG[project.accent],
                color: 'var(--ink)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="font-mono text-ink/70 leading-relaxed mb-8" style={{ fontSize: 'var(--step-0)' }}>
          {project.description}
        </p>

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 btn-chartreuse"
          onClick={(e) => e.stopPropagation()}
        >
          View Code <ArrowUpRight size={16} />
        </a>
      </motion.div>
    </motion.div>
  );
}

export const Projects = () => {
  const [selected, setSelected] = useState<typeof projects[0] | null>(null);

  return (
    <>
      <section
        id="projects"
        className="relative min-h-screen w-full overflow-hidden section-pad"
        style={{ background: 'var(--ink)' }}
        aria-label="Projects section"
      >
        {/* Background number */}
        <div
          className="absolute top-8 left-8 font-mono text-cream/5 pointer-events-none select-none"
          style={{ fontSize: 'clamp(8rem, 20vw, 24rem)', lineHeight: 1 }}
        >
          03
        </div>

        {/* Scrolling marquee */}
        <div className="absolute top-0 left-0 w-full overflow-hidden opacity-5 pointer-events-none select-none h-20 flex items-center">
          <div className="marquee-inner">
            {Array(4).fill('SELECTED PROJECTS • FEATURED WORK • ').map((t, i) => (
              <span key={i} className="font-display text-cream whitespace-nowrap text-5xl uppercase mr-8">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-12 lg:px-20">
          {/* Section label */}
          <div className="mb-16 flex items-center gap-4">
            <span className="font-mono text-chartreuse" style={{ fontSize: 'var(--step--1)' }}>
              03 /
            </span>
            <span className="font-mono text-cream/40 uppercase tracking-widest" style={{ fontSize: 'var(--step--2)' }}>
              Selected Work
            </span>
            <div className="flex-1 h-px bg-cream/10" />
          </div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-cream uppercase mb-16"
            style={{ fontSize: 'clamp(3rem, 7vw, 9rem)', lineHeight: 0.85 }}
          >
            Projects
          </motion.h2>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onClick={() => setSelected(project)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Project detail modal */}
      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </>
  );
};
