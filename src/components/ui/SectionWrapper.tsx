import type { ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/cn'; // We need to create this utility

interface SectionWrapperProps extends HTMLMotionProps<'section'> {
    children: ReactNode;
    className?: string;
    id?: string;
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({
    children,
    className,
    id,
    ...props
}) => {
    return (
        <motion.section
            id={id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={cn("min-h-screen w-full flex flex-col justify-center px-6 md:px-12 lg:px-24 py-20", className)}
            {...props}
        >
            {children}
        </motion.section>
    );
};
