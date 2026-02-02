import { useRef } from 'react';
import { motion } from 'framer-motion';

const skills = [
    // Languages
    { name: "Python", color: "bg-[#3776ab] text-white", size: "w-32 h-32" },
    { name: "Java", color: "bg-[#5382a1] text-white", size: "w-28 h-28" },
    { name: "JavaScript", color: "bg-[#f7df1e] text-black", size: "w-36 h-36" },
    { name: "Dart", color: "bg-[#0175c2] text-white", size: "w-24 h-24" },
    { name: "HTML", color: "bg-[#e34f26] text-white", size: "w-28 h-28" },
    { name: "CSS", color: "bg-[#1572b6] text-white", size: "w-28 h-28" },

    // Frameworks
    { name: "Flutter", color: "bg-[#02569b] text-white", size: "w-40 h-40" },
    { name: "Express.js", color: "bg-[#000000] text-white", size: "w-32 h-32" },
    { name: "Node.js", color: "bg-[#339933] text-white", size: "w-36 h-36" },

    // Databases
    { name: "Firebase", color: "bg-[#ffca28] text-black", size: "w-32 h-32" },
    { name: "MongoDB", color: "bg-[#47a248] text-white", size: "w-32 h-32" },
    { name: "MySQL", color: "bg-[#4479a1] text-white", size: "w-28 h-28" },

    // AI & Tools
    { name: "Scikit-learn", color: "bg-[#f7931e] text-white", size: "w-36 h-36" },
    { name: "OpenCV", color: "bg-[#5c3ee8] text-white", size: "w-28 h-28" },
    { name: "n8n", color: "bg-[#ff6584] text-white", size: "w-24 h-24" },
    { name: "GitHub", color: "bg-[#181717] text-white", size: "w-28 h-28" },
    { name: "Postman", color: "bg-[#ff6c37] text-white", size: "w-28 h-28" },
    { name: "Antigravity", color: "bg-brand-blue text-white", size: "w-32 h-32" },
];

export const Capabilities = () => {
    const containerRef = useRef(null);

    return (
        <section ref={containerRef} className="relative min-h-screen bg-white overflow-hidden font-body py-24">

            {/* SECTION TITLE */}
            <h2 className="absolute top-10 left-10 text-[12vw] font-condensed leading-none text-brand-dark opacity-10 pointer-events-none select-none">
                CAPABILITIES
            </h2>

            <div className="container mx-auto px-6 h-full relative z-10 flex flex-col items-center justify-center min-h-[80vh]">
                <p className="mb-12 text-center text-xl font-bold opacity-50 uppercase tracking-widest">
                    Drag the bubbles / Explore the Stack
                </p>

                {/* BUBBLES CONTAINER */}
                <div className="relative w-full h-[600px] md:h-[800px] border-4 border-dashed border-gray-200 rounded-[3rem] overflow-hidden bg-gray-50/50">
                    {skills.map((skill, index) => (
                        <DraggableBubble key={index} skill={skill} index={index} />
                    ))}
                </div>
            </div>

        </section>
    );
};

const DraggableBubble = ({ skill, index }: { skill: any, index: number }) => {
    // Random initial positions for "scattered" feel
    const randomTop = Math.floor(Math.random() * 70) + "%";
    const randomLeft = Math.floor(Math.random() * 80) + "%";
    const randomDelay = Math.random() * 2;

    return (
        <motion.div
            drag
            dragConstraints={{ left: -50, right: 300, top: -50, bottom: 300 }}
            whileHover={{ scale: 1.1, cursor: "grab", zIndex: 50 }}
            whileTap={{ scale: 0.95, cursor: "grabbing" }}
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            whileInView={{
                opacity: 1,
                scale: 1,
                y: [0, -20, 0], // Floating animation
                transition: {
                    opacity: { duration: 0.5, delay: index * 0.05 },
                    scale: { duration: 0.5, delay: index * 0.05 },
                    y: { repeat: Infinity, duration: 3 + Math.random() * 2, ease: "easeInOut", delay: randomDelay }
                }
            }}
            viewport={{ once: true }}
            className={`absolute ${skill.size} ${skill.color} rounded-full flex items-center justify-center shadow-xl font-condensed text-xl md:text-2xl tracking-wide uppercase text-center p-2 select-none z-10`}
            style={{ top: randomTop, left: randomLeft }}
        >
            {skill.name}
        </motion.div>
    );
};
