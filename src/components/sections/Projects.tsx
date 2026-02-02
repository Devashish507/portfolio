import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { DraggableCard } from '../ui/DraggableCard';

const projects = [
    {
        title: "NextLib",
        subtitle: "Smart Library System",
        description: "Automated book issuance reducing tracking errors by 85%. Features OCR-based scanning.",
        link: "https://github.com/Devashish507/Smart_Library_Manager",
        color: "bg-[#40a9ff] text-white",
        pos: "top-[45%] left-[2%]",
        rot: -5
    },
    {
        title: "Fake Review",
        subtitle: "BERT NLP Model",
        description: "92% accuracy in classifying reviews using PyTorch & Transformers.",
        link: "https://github.com/Devashish507/Fake-Review-Detection-Chrome-Extention",
        color: "bg-[#ff9ff3] text-brand-dark",
        pos: "top-[50%] left-[26%]",
        rot: 6
    },
    {
        title: "Gram Pragati",
        subtitle: "Governance Platform",
        description: "Identifying infrastructure gaps & enabling real-time monitoring.",
        link: "https://github.com/Devashish507/Gram_pragati_setu_finall",
        color: "bg-brand-dark text-white",
        pos: "top-[45%] left-[50%]",
        rot: -4
    },
    {
        title: "Mitra",
        subtitle: "AI Farmer Assistant",
        description: "Real-time mandi prices & AI recommendations. Reduced query time by 60%.",
        link: "https://github.com/Devashish507/Agroneo_FlutterApp",
        color: "bg-[#feca57] text-brand-dark",
        pos: "top-[50%] left-[74%]",
        rot: 3
    }
];

export const Projects = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Dynamic Background Color Transition "Bubbly Effect"
    // Switches from Peach -> Blue -> Yellow
    const backgroundColor = useTransform(
        scrollYProgress,
        [0.2, 0.5, 0.8],
        ["#ffc09f", "#40a9ff", "#feca57"]
    );

    const smoothColor = useSpring(backgroundColor, { stiffness: 100, damping: 30 });

    // Floating Bubble Scale
    const bubbleScale = useTransform(scrollYProgress, [0.6, 0.9], [0, 20]);
    const bubbleOpacity = useTransform(scrollYProgress, [0.6, 0.61], [0, 1]);

    return (
        <motion.section
            ref={containerRef}
            style={{ backgroundColor: smoothColor }}
            className="relative min-h-[150vh] overflow-hidden font-body py-24 transition-colors duration-500"
        >

            {/* SCROLLING MARQUEE TEXT */}
            <div className="absolute top-[5%] left-0 w-full overflow-hidden select-none opacity-40 pointer-events-none">
                <motion.div
                    animate={{ x: [0, -2000] }}
                    transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                    className="whitespace-nowrap"
                >
                    <h2 className="text-[25vh] font-condensed leading-[0.8] text-[#d35400] opacity-80 decoration-transparent">
                        SELECTED PROJECTS • FEATURED WORK • SELECTED PROJECTS • FEATURED WORK •
                    </h2>
                </motion.div>
            </div>

            {/* FLOATING BUBBLES BACKGROUND */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{ y: [0, -100, 0], scale: [1, 1.2, 1] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] rounded-full bg-white opacity-20 blur-3xl mix-blend-soft-light"
                />
                <motion.div
                    animate={{ y: [0, 100, 0], scale: [1, 1.5, 1] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-[#ff9ff3] opacity-30 blur-3xl mix-blend-multiply"
                />
            </div>

            <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center">

                {/* PROJECTS PLAYGROUND */}
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                    <div className="w-full h-full absolute inset-0 pointer-events-auto">
                        {projects.map((project, index) => (
                            <DraggableCard
                                key={index}
                                title={project.title}
                                description={project.description}
                                link={project.link}
                                rotation={project.rot}
                                className={`${project.pos} ${project.color}`}
                            />
                        ))}
                    </div>
                </div>

            </div>

            {/* END SECTION BUBBLE */}
            {/* END SECTION BUBBLE TRANSITION */}
            <div className="absolute bottom-0 left-0 w-full h-full pointer-events-none overflow-hidden z-20">
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        style={{
                            scale: bubbleScale,
                            opacity: bubbleOpacity,
                            left: `${(i / 14) * 100}%`,
                            bottom: i % 2 === 0 ? '-5%' : '-15%',
                            x: '-50%'
                        }}
                        className="absolute w-[15vw] h-[15vw] rounded-full overflow-hidden origin-center bg-white"
                    />
                ))}
            </div>

        </motion.section>
    );
};
