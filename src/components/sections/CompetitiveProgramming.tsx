import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { DraggableCard } from '../ui/DraggableCard';

const cpProfiles = [
    {
        title: "LeetCode",
        description: "Problem Solving & DSA",
        link: "https://leetcode.com/u/dev_xs/",
        color: "bg-[#ffa116] text-white", // LeetCode Orange
        pos: "top-[25%] left-[5%]",
        rot: -5
    },
    {
        title: "CodeChef",
        description: "Competitive Programming",
        link: "https://www.codechef.com/users/charm_foxes_07",
        color: "bg-[#5b4638] text-white", // CodeChef Brownish
        pos: "top-[35%] left-[37%]",
        rot: 3
    },
    {
        title: "Codeforces",
        description: "Contests & Ratings",
        link: "https://codeforces.com/profile/ArashiNoKami_",
        color: "bg-[#1f8dd6] text-white", // Codeforces Blue
        pos: "top-[25%] right-[5%]",
        rot: -4
    }
];

export const CompetitiveProgramming = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const xMove = useTransform(scrollYProgress, [0, 1], [0, -100]);

    return (
        <section ref={containerRef} className="relative min-h-[120vh] bg-[#a29bfe] overflow-hidden font-body py-24 flex items-center justify-center">

            {/* Background Title - with Parallax */}
            <div className="absolute top-1/2 left-0 w-full pointer-events-none -translate-y-1/2 opacity-30 mix-blend-overlay select-none">
                <motion.h2
                    style={{ x: xMove }}
                    className="text-[25vw] font-condensed leading-none text-white whitespace-nowrap text-center"
                >
                    COMPETITIVE PROGRAMMING
                </motion.h2>
            </div>

            {/* Cards Container */}
            <div className="relative w-full max-w-7xl h-[600px] z-10">
                {cpProfiles.map((profile, index) => (
                    <DraggableCard
                        key={`cp-${index}`}
                        title={profile.title}
                        description={profile.description}
                        link={profile.link}
                        rotation={profile.rot}
                        className={`${profile.pos} ${profile.color}`}
                    />
                ))}
            </div>

        </section>
    );
};
