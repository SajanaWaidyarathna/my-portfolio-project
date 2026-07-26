"use client";

import ProjectCard from "./ProjectCard";
import { projects } from "./projectData";
import BackgroundLines from "../background/BackgroundLines";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function Projects() {
  // --- MOUSE TRACKING FOR PARALLAX ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Apply spring physics for smooth, bouncy tracking
  const smoothMouseX = useSpring(mouseX, { damping: 30, stiffness: 150 });
  const smoothMouseY = useSpring(mouseY, { damping: 30, stiffness: 150 });

  // 1. Subtitle moves slightly
  const labelX = useTransform(smoothMouseX, [-0.5, 0.5], [-10, 10]);
  const labelY = useTransform(smoothMouseY, [-0.5, 0.5], [-10, 10]);

  // 2. Main Title moves further to create depth
  const titleX = useTransform(smoothMouseX, [-0.5, 0.5], [-25, 25]);
  const titleY = useTransform(smoothMouseY, [-0.5, 0.5], [-25, 25]);

  // 3. Cards container shifts very subtly in the opposite direction
  const cardsX = useTransform(smoothMouseX, [-0.5, 0.5], [5, -5]);
  const cardsY = useTransform(smoothMouseY, [-0.5, 0.5], [5, -5]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (typeof window === "undefined") return;
    // Normalize coordinates relative to the center of the viewport
    const clientX = e.clientX / window.innerWidth - 0.5;
    const clientY = e.clientY / window.innerHeight - 0.5;
    mouseX.set(clientX);
    mouseY.set(clientY);
  };

  return (
    <section 
      id="projects" 
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#480607] px-8 py-32 text-white"
    >
      <BackgroundLines />

      <div className="relative z-10 mx-auto max-w-7xl">
        
        {/* HEADERS WITH PARALLAX */}
        <div className="mb-20">
          <motion.div style={{ x: labelX, y: labelY }}>
            <p className="mb-4 inline-block uppercase tracking-[0.4em] text-red-300">
              Projects
            </p>
          </motion.div>
          
          <motion.div style={{ x: titleX, y: titleY }}>
            <h2 className="text-5xl font-bold">
              Selected Work
            </h2>
          </motion.div>
        </div>

        {/* CARDS CONTAINER: Upgraded to a 2-Column Grid */}
        <motion.div 
          style={{ x: cardsX, y: cardsY }} 
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10"
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>

      </div>
    </section>
  );
}