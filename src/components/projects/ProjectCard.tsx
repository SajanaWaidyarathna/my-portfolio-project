"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  motion,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import { ExternalLink, X, ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  project: {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    technologies: string[];
    github: string;
    live: string | null;
    content?: React.ReactNode;
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // --- MOUSE TRACKING FOR SPOTLIGHT GLOW ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  const spotlightBackground = useMotionTemplate`radial-gradient(
    800px circle at ${mouseX}px ${mouseY}px, 
    rgba(255,255,255,0.06), 
    transparent 40%
  )`;

  // --- PREVENT BACKGROUND SCROLLING ---
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // --- CLOSE MODAL ON ESCAPE KEY ---
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Determine how many technologies to show on the outer card before adding "+X"
  const visibleTechCount = 3;

  return (
    <>
      {/* =========================================
          THE MAIN PROJECT CARD (Vertical Grid Layout)
      ========================================= */}
      <motion.article
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        onMouseMove={handleMouseMove}
        onClick={() => setIsOpen(true)}
        className="group relative flex cursor-pointer flex-col overflow-hidden rounded-[2rem] border border-white/5 bg-neutral-900/40 p-6 transition-colors hover:border-white/10 hover:bg-neutral-900/60 lg:p-8"
      >
        <motion.div
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: spotlightBackground }}
        />

        {/* 1. Card Image (Top) */}
        <div className="relative z-10 mb-8 flex h-[240px] w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#0a0a0a] lg:h-[280px]">
          <div className="absolute inset-0 z-20 rounded-2xl shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]" />
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-8 brightness-75 transition-all duration-700 ease-out group-hover:rotate-2 group-hover:scale-110 group-hover:brightness-100"
          />
        </div>

        {/* 2. Card Content (Bottom) */}
        <div className="relative z-10 flex flex-1 flex-col">
          
          <div className="mb-4 flex items-start justify-between gap-4">
            <h3 className="text-2xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-red-100 lg:text-3xl">
              {project.title}
            </h3>
            
            {/* Quick Action Buttons (Scaled down slightly for the grid) */}
            <div className="flex shrink-0 gap-2">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()} 
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()} 
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                >
                  <ExternalLink size={18} />
                </a>
              )}
            </div>
          </div>

          <p className="mb-8 line-clamp-3 text-sm leading-relaxed text-gray-400 transition-colors duration-300 group-hover:text-gray-300">
            {project.description}
          </p>

          {/* Technologies - Pushed to the bottom */}
          <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold tracking-[0.15em] text-white/40 transition-colors duration-300 group-hover:text-white/70">
            {project.technologies.slice(0, visibleTechCount).map((tech, index) => (
              <span key={tech} className="flex items-center uppercase">
                {tech}
                {index !== visibleTechCount - 1 && index !== project.technologies.length - 1 && (
                  <span className="ml-3 h-1 w-1 rounded-full bg-white/20 transition-colors duration-300 group-hover:bg-red-400/50" />
                )}
              </span>
            ))}
            {project.technologies.length > visibleTechCount && (
              <span className="flex items-center uppercase text-red-300/70">
                <span className="mr-3 h-1 w-1 rounded-full bg-white/20 transition-colors duration-300 group-hover:bg-red-400/50" />
                +{project.technologies.length - visibleTechCount}
              </span>
            )}
          </div>
        </div>
      </motion.article>

      {/* =========================================
          THE DETAILED MODAL OVERLAY (REACT PORTAL)
      ========================================= */}
      {mounted && createPortal(
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[100] grid place-items-center p-4 sm:p-6 md:p-12"
            >
              <div
                className="absolute inset-0 z-0 bg-black/80 backdrop-blur-md"
                onClick={() => setIsOpen(false)}
              />

              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                onClick={(e) => e.stopPropagation()} 
                className="relative z-10 flex w-full max-w-6xl flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[#0a0a0a] shadow-[0_0_80px_rgba(220,38,38,0.05)] max-h-[90vh]"
              >
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute right-6 top-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white backdrop-blur-md transition-all hover:scale-110 hover:bg-white/20 hover:text-red-300"
                >
                  <X size={24} />
                </button>

                <div className="flex-1 overflow-y-auto overflow-x-hidden
                  [&::-webkit-scrollbar]:w-2 
                  [&::-webkit-scrollbar-track]:bg-transparent 
                  [&::-webkit-scrollbar-thumb]:rounded-full 
                  [&::-webkit-scrollbar-thumb]:bg-white/10 
                  hover:[&::-webkit-scrollbar-thumb]:bg-white/20"
                >
                  <div className="relative flex h-[35vh] min-h-[280px] w-full items-center justify-center overflow-hidden border-b border-white/5 bg-neutral-900/50">
                    <div 
                      className="absolute inset-0 z-0 opacity-20 mix-blend-overlay"
                      style={{
                        backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                        backgroundSize: "30px 30px"
                      }}
                    />
                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent" />
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 1200px"
                      className="relative z-10 object-contain p-12 drop-shadow-2xl"
                    />
                  </div>

                  <div className="px-8 pb-16 pt-10 md:px-12 lg:px-16">
                    <div className="mb-12">
                      <motion.p 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mb-3 text-sm font-bold tracking-[0.3em] text-red-400 uppercase"
                      >
                        Case Study
                      </motion.p>
                      <motion.h2 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-4xl font-black text-white md:text-5xl lg:text-7xl"
                      >
                        {project.title}
                      </motion.h2>
                      <motion.p 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="mt-4 max-w-3xl text-xl leading-relaxed text-gray-400 md:text-2xl"
                      >
                        {project.subtitle}
                      </motion.p>
                    </div>

                    <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="prose prose-invert prose-lg max-w-none lg:col-span-8"
                      >
                        {project.content ? (
                          project.content
                        ) : (
                          <>
                            <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6">Overview</h3>
                            <p className="text-gray-300 leading-relaxed italic">
                              Detailed case study coming soon...
                            </p>
                          </>
                        )}
                      </motion.div>

                      <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-col gap-10 lg:col-span-4"
                      >
                        <div className="flex flex-col gap-4">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex w-full items-center justify-between rounded-xl bg-white px-6 py-4 text-black transition-all hover:scale-[1.02] hover:bg-red-50"
                          >
                            <span className="font-bold tracking-wide">View Source Code</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:scale-110">
                              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                              <path d="M9 18c-4.51 2-5-2-7-2" />
                            </svg>
                          </a>

                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex w-full items-center justify-between rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-white backdrop-blur-md transition-all hover:scale-[1.02] hover:bg-white/10"
                            >
                              <span className="font-bold tracking-wide">Live Demo</span>
                              <ArrowUpRight size={20} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </a>
                          )}
                        </div>

                        <div>
                          <h4 className="mb-4 text-sm font-bold tracking-[0.2em] text-gray-500 uppercase">
                            Technologies Used
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <span 
                                key={tech} 
                                className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}