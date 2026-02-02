import { useRef } from 'react';
// import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { DraggableCard } from '../ui/DraggableCard';

const cpProfiles = [
    {
        title: "LeetCode",
        description: "Problem Solving & DSA",
        link: "https://leetcode.com/u/dev_xs/",
        color: "bg-[#ffa116] text-white", // LeetCode Orange
        pos: "top-[20%] left-[10%]",
        rot: -2
    },
    {
        title: "CodeChef",
        description: "Competitive Programming",
        link: "https://www.codechef.com/users/charm_foxes_07",
        color: "bg-[#5b4638] text-white", // CodeChef Brownish
        pos: "top-[30%] left-[40%]",
        rot: 4
    },
    {
        title: "Codeforces",
        description: "Contests & Ratings",
        link: "https://codeforces.com/profile/ArashiNoKami_",
        color: "bg-[#1f8dd6] text-white", // Codeforces Blue
        pos: "top-[20%] right-[10%]",
        rot: -3
    }
];

export const CompetitiveProgramming = () => {
    const containerRef = useRef(null);

    // Simple clean section.
    // We can make it scroll horizontal or just a wide section.

    return (
        <section ref={containerRef} className="relative min-h-screen bg-[#a29bfe] overflow-hidden font-body py-24 flex items-center justify-center">

            {/* Background Title */}
            <h2 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[15vw] font-condensed leading-none text-white mix-blend-overlay opacity-30 pointer-events-none text-center">
                COMPETITIVE<br />PROGRAMMING
            </h2>

            {/* Cards Container */}
            <div className="relative w-full max-w-7xl h-[600px]">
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
