"use client";

import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import { ExternalLink } from "lucide-react";

interface ProjectCardProps {
  project: {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    technologies: string[];
    github: string;
    live: string | null;
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  // --- MOUSE TRACKING FOR SPOTLIGHT GLOW ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    // Calculate mouse position relative to the card
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  // Creates a radial gradient that follows the mouse coordinates
  const spotlightBackground = useMotionTemplate`radial-gradient(
    800px circle at ${mouseX}px ${mouseY}px, 
    rgba(255,255,255,0.06), 
    transparent 40%
  )`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col-reverse overflow-hidden rounded-[2rem] border border-white/5 bg-neutral-900/40 p-6 transition-colors hover:border-white/10 hover:bg-neutral-900/60 lg:grid lg:grid-cols-2 lg:gap-12 lg:p-10"
    >
      {/* --- INTERACTIVE SPOTLIGHT OVERLAY --- */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: spotlightBackground }}
      />

      {/* CONTENT (Left Side on Desktop) - Z-index ensures it stays above the spotlight */}
      <div className="relative z-10 flex flex-col justify-between pt-8 lg:pr-8 lg:pt-0">
        <div>
          {/* Circular Action Buttons */}
          <div className="mb-10 flex gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
              >
                <ExternalLink size={24} />
              </a>
            )}
          </div>

          {/* Title & Description */}
          <h3 className="mb-6 text-4xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-red-100 md:text-5xl lg:text-6xl">
            {project.title}
          </h3>

          <p className="mb-10 max-w-md text-base leading-relaxed text-gray-400 transition-colors duration-300 group-hover:text-gray-300 md:text-lg">
            {project.description}
          </p>
        </div>

        {/* Technologies - Clean Uppercase Text with Dot Separators */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold tracking-[0.2em] text-white/40 transition-colors duration-300 group-hover:text-white/70">
          {project.technologies.map((tech, index) => (
            <span key={tech} className="flex items-center uppercase">
              {tech}
              {index !== project.technologies.length - 1 && (
                <span className="ml-4 h-1 w-1 rounded-full bg-white/20 transition-colors duration-300 group-hover:bg-red-400/50" />
              )}
            </span>
          ))}
        </div>
      </div>

      {/* IMAGE (Right Side on Desktop) */}
      <div className="relative z-10 flex h-[300px] w-full items-center justify-center overflow-hidden rounded-3xl bg-[#0a0a0a] lg:h-auto lg:min-h-[450px]">
        {/* Subtle inner glow for the image container */}
        <div className="absolute inset-0 z-20 rounded-3xl shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]" />
        
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          // Added a slight rotation and brightness pop alongside the scale effect
          className="object-contain p-8 brightness-75 transition-all duration-700 ease-out group-hover:rotate-1 group-hover:scale-110 group-hover:brightness-100 lg:p-12"
        />
      </div>
    </motion.article>
  );
}