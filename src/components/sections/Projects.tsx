import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const projects = [
    {
        title: "PROJECT ONE",
        category: "FLUTTER APP",
        color: "bg-brand-blue",
        text: "text-white"
    },
    {
        title: "PROJECT TWO",
        category: "AI MODEL",
        color: "bg-brand-pink",
        text: "text-brand-dark"
    },
    {
        title: "PROJECT THREE",
        category: "WEB FOLIO",
        color: "bg-brand-yellow",
        text: "text-brand-dark"
    }
];

export const Projects = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-65%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-brand-dark">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">

                <div className="absolute top-12 left-12 z-10">
                    <h2 className="text-white text-6xl md:text-8xl font-condensed uppercase">
                        Selected<br /><span className="text-brand-blue">Works</span>
                    </h2>
                </div>

                <motion.div style={{ x }} className="flex gap-12 px-12 md:px-24">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className={`relative h-[60vh] w-[80vw] md:w-[40vw] flex-shrink-0 ${project.color} ${project.text} border-4 border-white p-8 md:p-12 flex flex-col justify-between group hover:scale-[1.02] transition-transform duration-500`}
                        >
                            <div className="flex justify-between items-start">
                                <span className="text-2xl font-bold font-body border-2 border-current px-3 py-1 rounded-full">0{index + 1}</span>
                                <div className="w-12 h-12 bg-current rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                                    <span className="text-2xl invert mix-blend-difference">↗</span>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-6xl md:text-8xl font-condensed uppercase leading-none mb-4">{project.title}</h3>
                                <p className="text-xl font-bold font-body uppercase tracking-widest opacity-80">{project.category}</p>
                            </div>
                        </div>
                    ))}

                    {/* CTA Card */}
                    <div className="relative h-[60vh] w-[40vw] flex-shrink-0 bg-transparent border-4 border-white/20 p-12 flex items-center justify-center">
                        <h3 className="text-white text-6xl font-condensed uppercase text-center opacity-50">More on<br />GitHub</h3>
                    </div>

                </motion.div>
            </div>
        </section>
    );
};
