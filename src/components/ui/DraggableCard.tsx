import { motion } from 'framer-motion';

interface DraggableCardProps {
    title: string;
    description: string;
    className?: string;
    rotation?: number;
    link?: string;
}

export const DraggableCard = ({ title, description, className, rotation = 0, link }: DraggableCardProps) => {
    return (
        <motion.div
            drag
            dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
            whileHover={{ scale: 1.1, zIndex: 50, cursor: 'grab' }}
            whileTap={{ scale: 0.95, cursor: 'grabbing' }}
            initial={{ rotate: rotation, opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`absolute p-6 rounded-xl shadow-2xl flex flex-col justify-between select-none ${className}`}
            style={{ width: '320px', height: '400px' }}
        >
            <div className="flex justify-between items-start">
                <div className="w-3 h-3 rounded-full bg-current opacity-50"></div>
                {link && (
                    <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onPointerDown={(e) => e.stopPropagation()} // Prevent drag starting on click
                        className="text-xs font-bold font-body uppercase border border-current px-2 py-1 rounded hover:bg-black hover:text-white transition-colors"
                    >
                        View Code ↗
                    </a>
                )}
            </div>

            <div>
                <h3 className="text-4xl font-condensed uppercase mb-3 leading-none tracking-wide">{title}</h3>
                <p className="text-sm font-body font-bold opacity-80 leading-snug uppercase">{description}</p>
            </div>

            <div className="mt-4 opacity-20">
                <h4 className="text-8xl font-condensed uppercase leading-none tracking-tighter truncate">{title.split(' ')[0]}</h4>
            </div>
        </motion.div>
    );
};
