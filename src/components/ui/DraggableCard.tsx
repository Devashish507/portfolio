import { motion } from 'framer-motion';

interface DraggableCardProps {
    title: string;
    description: string;
    className?: string;
    rotation?: number;
}

export const DraggableCard = ({ title, description, className, rotation = 0 }: DraggableCardProps) => {
    return (
        <motion.div
            drag
            dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
            whileHover={{ scale: 1.1, zIndex: 10, cursor: 'grab' }}
            whileTap={{ scale: 0.95, cursor: 'grabbing' }}
            initial={{ rotate: rotation, opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`absolute p-6 bg-white text-black rounded-xl shadow-2xl flex flex-col justify-between select-none ${className}`}
            style={{ width: '280px', height: '360px' }}
        >
            <div className="w-2 h-2 rounded-full bg-black mb-4"></div>

            <div>
                <h3 className="text-3xl font-condensed uppercase mb-2 tracking-wide">{title}</h3>
                <p className="text-sm font-body font-bold text-gray-800 leading-tight uppercase">{description}</p>
            </div>

            <div className="mt-4">
                <h4 className="text-6xl font-condensed uppercase leading-none tracking-tighter">{title.split(' ')[0]}</h4>
            </div>
        </motion.div>
    );
};
