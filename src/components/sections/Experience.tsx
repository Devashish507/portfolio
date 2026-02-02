import { SectionWrapper } from '../ui/SectionWrapper';
import { motion } from 'framer-motion';

const experiences = [
    {
        role: 'Software Intern',
        company: 'Assent',
        period: 'Dec 2025 – Present',
        description: 'Working with .NET, Angular, and DevOps practices to contribute to enterprise-level software solutions.',
        skills: ['.NET', 'Angular', 'DevOps']
    }
];

export const Experience = () => {
    return (
        <SectionWrapper id="experience" className="py-20">
            <h2 className="text-4xl md:text-5xl font-heading font-semibold mb-16 text-secondary/50">Experience</h2>

            <div className="space-y-12">
                {experiences.map((exp, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="border-l-2 border-secondary/20 pl-8 relative group"
                    >
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-secondary/50 group-hover:border-accent transition-colors duration-300" />

                        <h3 className="text-2xl font-medium text-foreground">{exp.role}</h3>
                        <div className="flex flex-wrap items-center gap-x-2 text-secondary mb-4 mt-1">
                            <span className="font-medium">{exp.company}</span>
                            <span>•</span>
                            <span className="text-sm">{exp.period}</span>
                        </div>

                        <p className="text-lg text-secondary/80 max-w-2xl mb-6">
                            {exp.description}
                        </p>

                        <div className="flex gap-2 flex-wrap">
                            {exp.skills.map((skill) => (
                                <span key={skill} className="text-xs px-3 py-1 rounded-full border border-secondary/20 text-secondary/70">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};
