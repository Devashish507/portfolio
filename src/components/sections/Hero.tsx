import { motion } from 'framer-motion';
import { DraggableCard } from '../ui/DraggableCard';
import profileImg from '../../assets/profile.jpeg';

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

                {/* Massive Main Title - LEFT ALIGNED & CLEAR */}
                <div className="mt-12 md:mt-20 max-w-[60vw]">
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

                {/* Draggable Cards "Playground" - RIGHT SIDE CLUSTER */}
                <div className="absolute inset-0 z-20 pointer-events-none">
                    <div className="w-full h-full relative pointer-events-auto">

                        {/* Flutter Card - Top Right */}
                        <DraggableCard
                            title="Flutter Dev"
                            description="Crafting smooth mobile experiences that feel premium."
                            className="top-[15%] right-[25%] bg-white text-black z-20"
                            rotation={-6}
                        />

                        {/* ML Card - Bottom Right */}
                        <DraggableCard
                            title="ML Enthusiast"
                            description="Training models to make smarter systems."
                            className="bottom-[20%] right-[8%] bg-brand-dark text-white z-10"
                            rotation={4}
                        />

                        {/* PHOTO CARD - Replacing "Frontend" - Middle Right */}
                        <motion.div
                            drag
                            dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
                            whileHover={{ scale: 1.05, zIndex: 50, cursor: 'grab' }}
                            whileTap={{ scale: 0.95, cursor: 'grabbing' }}
                            initial={{ rotate: -3, opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="absolute top-[40%] right-[28%] w-[300px] bg-white p-4 pb-12 shadow-2xl rotate-[-2deg] z-30 flex flex-col items-center"
                        >
                            <div className="w-full aspect-[3/4] overflow-hidden bg-gray-200 mb-4">
                                <img
                                    src={profileImg}
                                    alt="Devashish Kaware"
                                    className="w-full h-full object-cover pointer-events-none"
                                />
                            </div>
                            <div className="w-full flex justify-between items-center px-2">
                                <span className="font-condensed text-4xl uppercase">DEVASHISH</span>
                                <span className="font-body font-bold text-xs border border-black px-2 py-0.5 rounded-full">ME</span>
                            </div>
                        </motion.div>

                    </div>
                </div>

            </div>
        </div>
    );
};
