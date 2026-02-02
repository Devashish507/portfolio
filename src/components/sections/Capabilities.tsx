import { DraggableCard } from '../ui/DraggableCard';

export const Capabilities = () => {
    return (
        <section className="relative min-h-screen bg-brand-blue overflow-hidden py-24">
            {/* Background/Layout */}
            <div className="px-6 md:px-12 mb-12">
                <h2 className="text-[12vw] font-condensed leading-none text-white mix-blend-overlay">
                    CAPABILITIES
                </h2>
            </div>

            <div className="relative h-[80vh] w-full max-w-7xl mx-auto border-t-2 border-white/20">
                <p className="absolute top-4 right-4 text-white font-body font-bold animate-pulse">
                    TRY DRAGGING THESE ↓
                </p>

                {/* Experience Cards */}
                <DraggableCard
                    title="ASSENT INC."
                    description="SOFTWARE INTERN • DEC 2025 - PRESENT"
                    className="top-[10%] left-[5%] bg-brand-yellow"
                    rotation={-3}
                />

                <DraggableCard
                    title="PCCOE"
                    description="B.TECH CS • 2023 - 2027"
                    className="top-[20%] right-[10%] bg-white"
                    rotation={2}
                />

                {/* Skill Cards */}
                <DraggableCard
                    title="FLUTTER"
                    description="CROSS-PLATFORM APPS"
                    className="bottom-[20%] left-[20%] bg-brand-dark text-white"
                    rotation={5}
                />

                <DraggableCard
                    title="THREE.JS"
                    description="WEB 3D EXPERIENCES"
                    className="bottom-[10%] right-[20%] bg-brand-pink text-black"
                    rotation={-2}
                />

                <DraggableCard
                    title=".NET API"
                    description="BACKEND SYSTEMS"
                    className="top-[40%] text-center left-[40%] bg-brand-blue border-4 border-white text-white"
                    rotation={0}
                />

            </div>
        </section>
    );
};
