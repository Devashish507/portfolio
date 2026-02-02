import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';

const journeyItems = [
    {
        year: "2008 - 2021",
        title: "Holy Cross Convent",
        role: "Student (1st - 10th)",
        location: "Akola",
        color: "text-brand-blue"
    },
    {
        year: "2021 - 2023",
        title: "Dawale Jr College",
        role: "Student (11th - 12th)",
        location: "Akola",
        color: "text-brand-yellow"
    },
    {
        year: "2023 - Present",
        title: "PCCOE Pune",
        role: "B.Tech Student",
        location: "Pune",
        color: "text-brand-pink"
    },
    {
        year: "2025 - Present",
        title: "Assent Inc.",
        role: "Engineering Intern",
        location: "Pune",
        color: "text-brand-blue" // Cycling back color
    }
];

export const Journey = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    return (
        <section ref={containerRef} className="relative min-h-screen bg-brand-dark py-24 text-white overflow-hidden">

            {/* BACKGROUND ELEMENTS */}
            <h2 className="absolute top-10 right-10 text-[10vw] font-condensed leading-none opacity-5 pointer-events-none">
                THE PATH
            </h2>

            <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row gap-12">

                {/* Left Side: Sticky Title */}
                <div className="md:w-1/3 md:sticky md:top-24 h-fit">
                    <motion.h2
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="text-6xl md:text-8xl font-condensed uppercase leading-none mb-4"
                    >
                        My<br /><span className="text-brand-yellow">Journey</span>
                    </motion.h2>
                    <p className="font-body opacity-60 text-lg max-w-xs">
                        From early school days to professional engineering. A continuous cycle of learning and building.
                    </p>
                </div>

                {/* Right Side: Timeline */}
                <div className="md:w-2/3 relative pl-8 md:pl-16 border-l-4 border-white/10">

                    {/* Animated Progress Line */}
                    <motion.div
                        style={{ scaleY: scrollYProgress }}
                        className="absolute top-0 left-[-2px] w-[4px] h-full bg-brand-yellow origin-top"
                    />

                    <div className="space-y-24">
                        {journeyItems.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="relative"
                            >
                                {/* Node Dot */}
                                <div className={`absolute top-2 -left-[calc(2rem-2px)] md:-left-[calc(4rem-2px)] w-4 h-4 rounded-full ${item.color.replace('text-', 'bg-')} outline outline-4 outline-brand-dark z-10`} />

                                <span className={`font-condensed text-4xl opacity-50 block mb-2 ${item.color}`}>
                                    {item.year}
                                </span>

                                <h3 className="text-4xl md:text-6xl font-condensed uppercase leading-none mb-2">
                                    {item.title}
                                </h3>

                                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 font-body font-bold text-sm tracking-widest uppercase">
                                    <span>{item.role}</span>
                                    <span className="hidden md:inline w-1 h-1 bg-white rounded-full"></span>
                                    <span className="opacity-60">{item.location}</span>
                                </div>

                            </motion.div>
                        ))}
                    </div>

                </div>

            </div>
        </section>
    );
};
