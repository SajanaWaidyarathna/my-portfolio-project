"use client";

import ProjectCard from "./ProjectCard";
import { projects } from "./projectData";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#2b1113] px-5 py-24 text-white sm:px-8 lg:py-28"
    >
      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-12 max-w-2xl md:mb-16">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-red-300/80">
            Projects
          </p>

          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Selected Work
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-white/60">
            A selection of projects I've worked on, exploring data engineering,
            software development, and applied AI.
          </p>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
