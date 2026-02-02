import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const About = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

    return (
        <div ref={containerRef} className="relative min-h-screen w-full bg-brand-yellow text-brand-dark flex items-center justify-center overflow-hidden py-24">

            {/* Background Typography */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
                <h2 className="text-[20vw] font-condensed leading-none text-center">
                    ABOUT<br />THE DEV
                </h2>
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                <div className="space-y-8">
                    <motion.h3
                        initial={{ x: -50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        className="text-6xl md:text-8xl font-condensed uppercase leading-[0.8]"
                    >
                        Creative<br />Developer<br />Based in India
                    </motion.h3>

                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl font-body font-medium leading-relaxed max-w-md"
                    >
                        <p>
                            I bridge the gap between <span className="underline decoration-4 decoration-brand-blue">design</span> and <span className="underline decoration-4 decoration-brand-pink">engineering</span>.
                        </p>
                        <p className="mt-6">
                            Currently an undergrad at PCCOE, pushing pixels and logic to create memorable web experiences.
                        </p>
                    </motion.div>
                </div>

                {/* Floating/Parallax Image or Card Representation */}
                <motion.div style={{ y }} className="relative">
                    <div className="aspect-[3/4] bg-brand-blue rounded-full absolute -top-10 -right-10 w-full h-full mix-blend-multiply opacity-50 blur-3xl"></div>
                    <div className="aspect-[3/4] bg-brand-pink rounded-full absolute -bottom-10 -left-10 w-full h-full mix-blend-multiply opacity-50 blur-3xl"></div>

                    <div className="relative bg-white border-4 border-black p-8 shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] rotate-3 hover:rotate-0 transition-transform duration-500">
                        <h4 className="text-4xl font-condensed mb-4">CURRENT STATUS</h4>
                        <ul className="space-y-4 font-bold font-body text-lg uppercase tracking-wide">
                            <li className="flex items-center gap-4">
                                <span className="w-4 h-4 bg-brand-blue rounded-full"></span>
                                Software Engineering Intern @ Assent
                            </li>
                            <li className="flex items-center gap-4">
                                <span className="w-4 h-4 bg-brand-pink rounded-full"></span>
                                Learning Three.js
                            </li>
                            <li className="flex items-center gap-4">
                                <span className="w-4 h-4 bg-brand-dark rounded-full"></span>
                                Building Cool Stuff
                            </li>
                        </ul>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};
