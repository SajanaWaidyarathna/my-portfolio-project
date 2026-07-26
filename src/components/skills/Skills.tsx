"use client";

import BentoCard from "./BentoCard";
import BackgroundLines from "../background/BackgroundLines";
import {
  motion,
  Variants,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { BookOpen, Briefcase } from "lucide-react";

const aiSkills = [
  "Python",
  "Machine Learning",
  "RAG Pipelines",
  "RAGAS",
  "FastAPI",
  "NLP",
  "LLMs",
  "FAISS",
  "SentenceTransformers",
];

const backendSkills = [
  "Node.js",
  "NestJS",
  "Next.js",
  "Express",
  "TypeScript",
  "Microservices",
  "MongoDB",
  "PostgreSQL",
  "REST APIs",
];

const researchSkills = [
  "Embeddings",
  "Vector Search",
  "Prompt Engineering",
  "Scikit-Learn",
  "TensorFlow",
  "Elasticsearch",
];

const headingLines = [
  "Building Intelligent",
  "Software That",
  "Solves Problems.",
];

// URLs for the official tool logos via Devicon CDN
const toolLogos = [
  { name: "Python", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "TensorFlow", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg" },
  { name: "FastAPI", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" },
  { name: "Node.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "React / Next.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "PostgreSQL", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
  { name: "MongoDB", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
  { name: "Docker", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
];

// --- FRAMER MOTION VARIANTS ---
const textContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const typewriterContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.03 },
  },
};

const letterVariant: Variants = {
  hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const paragraphVariant: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const cardContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 150, damping: 15 },
  },
};

export default function Skills() {
  // --- MOUSE TRACKING FOR PARALLAX ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothMouseX = useSpring(mouseX, { damping: 30, stiffness: 150 });
  const smoothMouseY = useSpring(mouseY, { damping: 30, stiffness: 150 });

  const topX = useTransform(smoothMouseX, [-0.5, 0.5], [-10, 10]);
  const topY = useTransform(smoothMouseY, [-0.5, 0.5], [-10, 10]);

  const gridX = useTransform(smoothMouseX, [-0.5, 0.5], [10, -10]);
  const gridY = useTransform(smoothMouseY, [-0.5, 0.5], [10, -10]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (typeof window === "undefined") return;
    const clientX = e.clientX / window.innerWidth - 0.5;
    const clientY = e.clientY / window.innerHeight - 0.5;
    mouseX.set(clientX);
    mouseY.set(clientY);
  };

  return (
    <section
      id="skills"
      onMouseMove={handleMouseMove}
      // Tightened vertical padding on mobile (py-20)
      className="relative overflow-hidden bg-[#5A0F1B] px-6 py-20 text-white md:px-8 md:py-32"
    >
      <BackgroundLines />

      <div className="mx-auto max-w-7xl relative z-10">
        
        {/* =========================================
            TOP SECTION: TEXT & INTRO
        ========================================= */}
        <motion.div
          style={{ x: topX, y: topY }}
          variants={textContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          // Tightened margin on mobile
          className="mb-12 max-w-3xl md:mb-20"
        >
          <motion.p
            variants={paragraphVariant}
            className="mb-4 uppercase tracking-[0.4em] text-red-300 text-xs md:text-sm"
          >
            About Me
          </motion.p>

          <motion.h2
            variants={typewriterContainer}
            className="mb-6 text-3xl font-bold leading-tight md:mb-8 md:text-5xl lg:text-6xl"
          >
            {headingLines.map((line, lineIndex) => (
              <span key={lineIndex} className="block">
                {line.split("").map((char, charIndex) => (
                  <motion.span
                    key={charIndex}
                    variants={letterVariant}
                    className="inline-block"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h2>

          <motion.p
            variants={paragraphVariant}
            className="text-base leading-relaxed text-gray-300 md:text-lg"
          >
            I am a Data Science graduate passionate about Artificial Intelligence, Machine Learning, and building scalable software systems. My experience includes developing AI-powered applications, semantic search engines, analytics platforms, and full-stack enterprise solutions. 
            <br className="hidden md:block" />
            <br className="hidden md:block" />
            I specialize in Retrieval-Augmented Generation (RAG), NLP systems, backend architecture, and transforming research ideas into practical intelligent applications.
          </motion.p>
        </motion.div>

        {/* =========================================
            BOTTOM SECTION: TRUE BENTO GRID
        ========================================= */}
        <motion.div
          style={{ x: gridX, y: gridY }}
          variants={cardContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          // Tightened gap on mobile
          className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3"
        >
          {/* 1. Infinity AI Experience */}
          <motion.div variants={cardVariant} className="md:col-span-2 lg:col-span-2">
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative flex h-full flex-col justify-center overflow-hidden rounded-[2rem] border border-white/5 bg-neutral-900/40 p-6 shadow-lg transition-colors hover:border-white/10 hover:bg-neutral-900/60 md:p-8"
            >
              <div className="mb-4 flex items-center gap-2 text-gray-400 md:mb-6">
                <Briefcase size={16} className="md:w-5 md:h-5" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] md:text-xs">
                  Experience
                </p>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-red-100 md:text-2xl">
                  Data Science Intern
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-3 border-b border-white/10 pb-4 md:gap-4 md:pb-5">
                  <p className="text-xs font-bold tracking-wider text-red-300 uppercase md:text-sm">
                    Infinity AI (Pvt) Ltd.
                  </p>
                  <p className="text-[10px] font-semibold text-gray-400 bg-white/5 px-2 py-1 rounded-md md:text-xs md:px-3 md:py-1.5">
                    Jun 2025 – Jan 2026
                  </p>
                </div>
                
                {/* Tighter line height and spacing on mobile */}
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-gray-300 list-disc list-outside pl-4 md:mt-5 md:space-y-3 md:text-base md:pl-5">
                  <li>Built NLP and AI-based data solutions using Python.</li>
                  <li>Worked on machine learning workflows, embeddings, and data preprocessing pipelines.</li>
                  <li>Collaborated on AI product development and experimentation.</li>
                  <li>Applied practical data science methods in production-oriented environments.</li>
                </ul>
              </div>
            </motion.div>
          </motion.div>

          {/* 2. ICHORA Publication */}
          <motion.div variants={cardVariant} className="md:col-span-1 lg:col-span-1">
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative flex h-full flex-col justify-center overflow-hidden rounded-[2rem] border border-white/5 bg-neutral-900/40 p-6 shadow-lg transition-colors hover:border-white/10 hover:bg-neutral-900/60 md:p-8"
            >
              <div className="mb-4 flex items-center gap-2 text-gray-400 md:mb-6">
                <BookOpen size={16} className="md:w-5 md:h-5" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] md:text-xs">
                  Publication
                </p>
              </div>
              
              <div className="flex-1 flex flex-col justify-between relative z-10">
                <div>
                  <h3 className="text-base font-bold text-white leading-relaxed transition-colors duration-300 group-hover:text-red-100 md:text-lg">
                    CardioRAG: Toward Trustworthy Medical Question Answering through Hypothetical Document and Instruction-Aware Embedding
                  </h3>
                  
                  <div className="mt-4 flex flex-wrap items-center gap-2 md:mt-5">
                    <span className="rounded-full bg-red-500/20 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-red-300 transition-colors group-hover:bg-red-500/30 md:px-3 md:py-1.5 md:text-xs">
                      Co-Author
                    </span>
                    <span className="rounded-full bg-white/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white md:px-3 md:py-1.5 md:text-xs">
                      ICHORA 2026
                    </span>
                  </div>
                </div>
                
                <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-gray-400 md:mt-6 md:pt-5 md:text-sm">
                  Published in the International Congress on Human-Computer Interaction, Optimization and Robotic Applications.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* 3. AI Skills */}
          <motion.div variants={cardVariant} className="md:col-span-1 lg:col-span-1">
            <BentoCard title="AI & Data Science" skills={aiSkills} />
          </motion.div>

          {/* 4. Backend Skills */}
          <motion.div variants={cardVariant} className="md:col-span-1 lg:col-span-1">
            <BentoCard title="Backend & Enterprise" skills={backendSkills} />
          </motion.div>

          {/* 5. Research Skills */}
          <motion.div variants={cardVariant} className="md:col-span-1 lg:col-span-1">
            <BentoCard title="Research & AI Engineering" skills={researchSkills} />
          </motion.div>

          {/* 6. Tools & Frameworks Logos */}
          <motion.div variants={cardVariant} className="md:col-span-2 lg:col-span-3">
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden rounded-[2rem] border border-white/5 bg-neutral-900/40 p-6 shadow-lg transition-colors hover:border-white/10 hover:bg-neutral-900/60 md:px-8 md:py-6"
            >
              <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                Core Stack
              </p>
              {/* Forced into a 4-column grid on mobile to save massive vertical space */}
              <div className="relative z-10 grid w-full grid-cols-4 gap-3 md:flex md:w-auto md:flex-wrap md:items-center md:justify-center md:gap-8">
                {toolLogos.map((logo) => (
                  <div
                    key={logo.name}
                    className="group/icon relative flex items-center justify-center rounded-xl bg-black/20 p-3 transition-colors hover:bg-white/5 border border-transparent hover:border-white/10"
                    title={logo.name}
                  >
                    <img
                      src={logo.url}
                      alt={logo.name}
                      className="h-6 w-6 opacity-60 grayscale transition-all duration-300 group-hover/icon:scale-110 group-hover/icon:opacity-100 group-hover/icon:grayscale-0 md:h-8 md:w-8"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}