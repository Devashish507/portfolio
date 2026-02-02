
import { DraggableCard } from '../ui/DraggableCard';
import { motion } from 'framer-motion';

export const Hero = () => {
    return (
        <div className="relative min-h-screen w-full bg-brand-blue overflow-hidden flex flex-col">
            {/* Background Split */}
            <div className="absolute top-0 right-0 w-[40%] h-full bg-brand-yellow skew-x-[-12deg] origin-top transform translate-x-20"></div>

            {/* Content Container */}
            <div className="relative z-10 w-full h-full flex flex-col px-6 md:px-12 pt-24 pb-12">

                {/* Header Text */}
                <div className="w-full flex justify-between items-start">
                    <div>
                        <h2 className="text-xl font-body font-bold tracking-widest mb-2">DEVASHISH KAWARE</h2>
                        <div className="flex gap-2">
                            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                            <span className="text-xs font-bold uppercase">Open to work</span>
                        </div>
                    </div>

                    <div className="text-right hidden md:block">
                        <h3 className="text-xl font-bold uppercase">Based in<br />India</h3>
                    </div>
                </div>

                {/* Massive Main Title */}
                <div className="mt-12 md:mt-20">
                    <motion.h1
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, ease: 'circOut' }}
                        className="text-[12rem] md:text-[18rem] leading-[0.8] font-condensed uppercase mix-blend-overlay opacity-90 select-none pointer-events-none"
                    >
                        FOLIO OF<br />DEVASHISH
                    </motion.h1>
                </div>

                {/* Big Date / Sidebar Info */}
                <div className="absolute left-6 bottom-12 hidden md:block text-brand-pink mix-blend-difference">
                    <p className="text-[12rem] font-condensed leading-[0.7]">2023</p>
                    <p className="text-[12rem] font-condensed leading-[0.7]">2027</p>
                </div>

                {/* Draggable Cards "Playground" */}
                <div className="absolute inset-0 z-20 pointer-events-none">
                    {/* Enable pointer events for children only */}
                    <div className="w-full h-full relative pointer-events-auto">

                        <DraggableCard
                            title="Flutter Dev"
                            description="Crafting smooth mobile experiences that feel premium."
                            className="top-[20%] right-[15%] bg-white text-black"
                            rotation={5}
                        />

                        <DraggableCard
                            title="ML Enthusiast"
                            description="Training models to make smarter systems."
                            className="bottom-[10%] right-[30%] bg-brand-dark text-white"
                            rotation={-5}
                        />

                        <DraggableCard
                            title="Frontend"
                            description="Vue/React/GSAP interactions."
                            className="bottom-[25%] left-[20%] bg-brand-pink text-black"
                            rotation={2}
                        />

                    </div>
                </div>

            </div>
        </div>
    );
};
