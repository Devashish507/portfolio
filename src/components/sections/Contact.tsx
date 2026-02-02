import { motion } from 'framer-motion';
import { ArrowUpRight, FileText } from 'lucide-react';

export const Contact = () => {
    return (
        <footer className="relative bg-brand-pink text-brand-dark py-24 px-6 md:px-12 overflow-hidden">

            {/* Massive Marquee-like Text */}
            <div className="absolute top-0 left-0 w-full overflow-hidden opacity-10 pointer-events-none select-none">
                <motion.h2
                    animate={{ x: [0, -1000] }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                    className="text-[15vw] font-condensed whitespace-nowrap leading-none"
                >
                    LET'S TALK LET'S TALK LET'S TALK LET'S TALK LET'S TALK
                </motion.h2>
            </div>

            <div className="relative z-10 flex flex-col md:flex-row justify-between items-end min-h-[50vh]">

                <div className="mb-12 md:mb-0 flex flex-col items-start gap-8">
                    <h3 className="text-6xl md:text-8xl font-condensed uppercase leading-[0.8]">
                        Have an<br />Idea?
                    </h3>

                    <div className="flex flex-col sm:flex-row gap-6">
                        <a
                            href="mailto:devashish.kaware@example.com"
                            className="group inline-flex items-center gap-4 text-2xl font-bold font-body uppercase border-b-4 border-black pb-2 hover:text-white hover:border-white transition-colors"
                        >
                            <span>Start a Project</span>
                            <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </a>

                        <a
                            href="https://drive.google.com/file/d/1MBFpq_7xRJ8x4M_mRervdcGE46WR-19h/view?usp=drive_link"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-4 text-2xl font-bold font-body uppercase border-b-4 border-black pb-2 hover:text-white hover:border-white transition-colors"
                        >
                            <span>Download CV</span>
                            <FileText className="group-hover:-translate-y-1 transition-transform" />
                        </a>
                    </div>
                </div>

                <div className="text-right">
                    <ul className="space-y-2 font-bold font-body text-lg uppercase mb-12">
                        <li>
                            <a
                                href="https://www.linkedin.com/in/devashish-kaware-9400b0292/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-white transition-colors"
                            >
                                LinkedIn
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://github.com/Devashish507"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-white transition-colors"
                            >
                                GitHub
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://x.com/dev1low"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-white transition-colors"
                            >
                                Twitter
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://www.instagram.com/debo_507/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-white transition-colors"
                            >
                                Instagram
                            </a>
                        </li>
                    </ul>

                    <p className="font-condensed text-4xl uppercase opacity-50">
                        © 2026 Devashish Kaware
                    </p>
                </div>

            </div>
        </footer>
    );
};
