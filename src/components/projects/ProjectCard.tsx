"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  motion,
  AnimatePresence,
} from "framer-motion";
import {
  ExternalLink,
  X,
  ArrowUpRight,
} from "lucide-react";

interface ProjectCardProps {
  project: {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    technologies: string[];
    github: string | null;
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

  // Prevent background scrolling while the modal is open.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Close the modal using Escape.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const visibleTechnologies = project.technologies.slice(0, 3);

  return (
    <>
      {/* Project Card */}
      <motion.article
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        role="button"
        tabIndex={0}
        aria-label={`View details for ${project.title}`}
        onClick={() => setIsOpen(true)}
        onKeyDown={(event) => {
          if (
            event.target === event.currentTarget &&
            (event.key === "Enter" || event.key === " ")
          ) {
            event.preventDefault();
            setIsOpen(true);
          }
        }}
        className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-white/10 bg-[#211819] transition-colors duration-300 hover:border-white/20 hover:bg-[#281d1e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300/70"
      >
        {/* Project Image */}
        <div className="relative aspect-video w-full overflow-hidden bg-[#171314]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-5 transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>

        {/* Project Information */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="mb-3 flex items-start justify-between gap-4">
            <h3 className="text-xl font-semibold leading-snug tracking-tight text-white transition-colors group-hover:text-red-200 sm:text-2xl">
              {project.title}
            </h3>

            {/* External Links */}
            <div className="flex shrink-0 items-center gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  aria-label={`View ${project.title} source code on GitHub`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white/40 hover:text-white"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="17"
                    height="17"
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
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  aria-label={`View ${project.title} live demo`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white/40 hover:text-white"
                >
                  <ExternalLink size={17} />
                </a>
              )}
            </div>
          </div>

          <p className="mb-7 line-clamp-3 text-sm leading-7 text-white/60">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-2 border-t border-white/10 pt-4">
            {visibleTechnologies.map((tech, index) => (
              <span
                key={tech}
                className="text-xs font-medium text-white/55"
              >
                {tech}
                {index !== visibleTechnologies.length - 1 && (
                  <span className="ml-2 text-white/25">·</span>
                )}
              </span>
            ))}

            {project.technologies.length > 3 && (
              <span className="text-xs font-medium text-red-200/70">
                +{project.technologies.length - 3} more
              </span>
            )}
          </div>

          {/* View Details */}
          <div className="mt-5 flex items-center gap-2 text-sm font-medium text-white/70 transition-colors group-hover:text-red-200">
            View project details
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>
        </div>
      </motion.article>

      {/* Project Details Modal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
              >
                {/* Backdrop */}
                <div
                  className="absolute inset-0 bg-black/85"
                  onClick={() => setIsOpen(false)}
                />

                {/* Modal */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  onClick={(event) => event.stopPropagation()}
                  className="relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111111] shadow-2xl"
                >
                  {/* Close Button */}
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close project details"
                    className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white transition-colors hover:bg-white/15"
                  >
                    <X size={20} />
                  </button>

                  {/* Scrollable Content */}
                  <div className="overflow-y-auto overflow-x-hidden">
                    {/* Project Image */}
                    <div className="relative flex h-[220px] w-full items-center justify-center overflow-hidden border-b border-white/10 bg-[#1b1b1b] sm:h-[300px]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 1200px"
                        className="object-contain p-8 sm:p-12"
                      />
                    </div>

                    {/* Project Heading */}
                    <div className="px-6 pb-8 pt-8 sm:px-10 sm:pt-10 lg:px-14">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-red-300/80">
                        Project Overview
                      </p>

                      <h2 className="max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                        {project.title}
                      </h2>

                      <p className="mt-4 max-w-3xl text-base leading-7 text-white/55 sm:text-lg">
                        {project.subtitle}
                      </p>

                      {/* Main Content and Sidebar */}
                      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
                        {/* Case Study */}
                        <div className="min-w-0 lg:col-span-8">
                          <div className="prose prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-white prose-p:leading-7 prose-p:text-white/65 prose-li:text-white/65 prose-strong:text-white prose-a:text-red-300 max-w-none">
                            {project.content ? (
                              project.content
                            ) : (
                              <>
                                <h3>Overview</h3>
                                <p>
                                  Detailed case study coming soon...
                                </p>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Project Sidebar */}
                        <aside className="flex flex-col gap-8 lg:col-span-4">
                          {/* Links */}
                          {(project.github || project.live) && (
                            <div>
                              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
                                Project Links
                              </h3>

                              <div className="flex flex-col gap-3">
                                {project.github && (
                                  <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-between rounded-lg bg-white px-5 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-red-100"
                                  >
                                    View Source Code
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="18"
                                      height="18"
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
                                )}

                                {project.live && (
                                  <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-between rounded-lg border border-white/15 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/35 hover:bg-white/5"
                                  >
                                    Live Demo
                                    <ArrowUpRight size={18} />
                                  </a>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Technologies */}
                          <div>
                            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
                              Technologies
                            </h3>

                            <div className="flex flex-wrap gap-2">
                              {project.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-white/65"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </aside>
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
