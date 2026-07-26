"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import SkillPill from "./SkillPill";

interface BentoCardProps {
  title: string;
  skills: string[];
}

export default function BentoCard({ title, skills }: BentoCardProps) {
  // --- MOUSE TRACKING FOR SPOTLIGHT GLOW ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  const spotlightBackground = useMotionTemplate`radial-gradient(
    400px circle at ${mouseX}px ${mouseY}px, 
    rgba(255,255,255,0.06), 
    transparent 40%
  )`;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      // Reduced padding on mobile (p-6) vs desktop (md:p-8)
      className="group relative h-full overflow-hidden rounded-[2rem] border border-white/5 bg-neutral-900/40 p-6 shadow-lg transition-colors hover:border-white/10 hover:bg-neutral-900/60 md:p-8"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: spotlightBackground }}
      />

      <div className="relative z-10">
        <h3 className="mb-4 text-lg font-bold tracking-wide text-white transition-colors duration-300 group-hover:text-red-100 md:mb-6 md:text-xl">
          {title}
        </h3>

        <div className="flex flex-wrap gap-2 md:gap-3">
          {skills.map((skill) => (
            <SkillPill key={skill} label={skill} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}