import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const duration = 2000; // 2 seconds
        const intervalTime = duration / 100;

        const interval = setInterval(() => {
            setCount((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(onComplete, 500); // Slight pause at 100%
                    return 100;
                }
                return prev + 1;
            });
        }, intervalTime);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#f0f0f0] text-brand-dark"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
        >
            <div className="relative flex items-end overflow-hidden leading-none">
                <motion.span
                    className="text-[10vw] md:text-[8vw] font-condensed font-bold tracking-tighter"
                >
                    {count < 10 ? `0${count}` : count}
                </motion.span>
                <span className="text-[3vw] font-condensed font-bold mb-[1.5vw]">%</span>
            </div>
        </motion.div>
    );
};
