import { SectionWrapper } from '../ui/SectionWrapper';
import { motion } from 'framer-motion';

const skillCategories = [
    {
        title: "Core",
        skills: ["Flutter", "Dart", "Machine Learning", "Python"]
    },
    {
        title: "Web & Backend",
        skills: ["JavaScript", "TypeScript", "React", "Angular", ".NET", "SQL", "REST APIs"]
    },
    {
        title: "DevOps & Tools",
        skills: ["Git", "CI/CD", "Cloud Fundamentals"]
    }
];

export const Skills = () => {
    return (
        <SectionWrapper id="skills" className="py-20">
            <h2 className="text-4xl md:text-5xl font-heading font-semibold mb-16 text-secondary/50">Skills</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {skillCategories.map((category, index) => (
                    <motion.div
                        key={category.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-xl font-medium mb-6 text-foreground">{category.title}</h3>
                        <div className="flex flex-wrap gap-3">
                            {category.skills.map((skill) => (
                                <div
                                    key={skill}
                                    className="px-4 py-2 bg-secondary/5 rounded-lg border border-secondary/10 hover:border-accent/50 hover:bg-accent/5 transition-colors duration-300 cursor-default"
                                >
                                    <span className="text-sm text-secondary/90">{skill}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};
