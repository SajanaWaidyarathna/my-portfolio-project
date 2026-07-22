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
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const typewriterContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
    },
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
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, scale: 0.8, y: 50 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 180, damping: 14 },
  },
};

export default function Skills() {
  // --- MOUSE TRACKING FOR PARALLAX ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Apply spring physics for smooth, bouncy tracking
  const smoothMouseX = useSpring(mouseX, { damping: 30, stiffness: 150 });
  const smoothMouseY = useSpring(mouseY, { damping: 30, stiffness: 150 });

  // 1. Left Side (Text) moves slightly with the mouse
  const leftX = useTransform(smoothMouseX, [-0.5, 0.5], [-15, 15]);
  const leftY = useTransform(smoothMouseY, [-0.5, 0.5], [-15, 15]);

  // 2. Right Side (Cards) moves slightly in the opposite direction
  const rightX = useTransform(smoothMouseX, [-0.5, 0.5], [15, -15]);
  const rightY = useTransform(smoothMouseY, [-0.5, 0.5], [15, -15]);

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
      id="skills"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#5A0F1B] px-8 py-32 text-white"
    >
      <BackgroundLines />

      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 relative z-10">
        
        {/* =========================================
            LEFT SIDE: PARALLAX + SCROLL REVEAL
        ========================================= */}
        <motion.div
          style={{ x: leftX, y: leftY }} // Apply Parallax
          variants={textContainerVariants} // Apply Scroll Reveal
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col justify-center"
        >
          <motion.p
            variants={paragraphVariant}
            className="mb-4 uppercase tracking-[0.4em] text-red-300"
          >
            About Me
          </motion.p>

          <motion.h2
            variants={typewriterContainer}
            className="mb-8 text-5xl font-bold leading-tight"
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
            className="text-lg leading-9 text-gray-300"
          >
            I am a Data Science graduate passionate about
            Artificial Intelligence, Machine Learning, and
            building scalable software systems.
            <br />
            <br />
            My experience includes developing AI-powered
            applications, semantic search engines, analytics
            platforms, and full-stack enterprise solutions.
            <br />
            <br />
            I specialize in Retrieval-Augmented Generation
            (RAG), NLP systems, backend architecture, and
            transforming research ideas into practical
            intelligent applications.
          </motion.p>
        </motion.div>

        {/* =========================================
            RIGHT SIDE: PARALLAX + SCROLL REVEAL
        ========================================= */}
        <motion.div
          style={{ x: rightX, y: rightY }} // Apply Parallax
          variants={cardContainerVariants} // Apply Scroll Reveal
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6"
        >
          <motion.div variants={cardVariant}>
            <BentoCard title="AI & Data Science" skills={aiSkills} />
          </motion.div>

          <motion.div variants={cardVariant}>
            <BentoCard title="Backend & Enterprise" skills={backendSkills} />
          </motion.div>

          <motion.div variants={cardVariant}>
            <BentoCard title="Research & AI Engineering" skills={researchSkills} />
          </motion.div>

          {/* Tools & Frameworks Logos */}
          <motion.div variants={cardVariant}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="flex h-[180px] flex-col justify-center rounded-2xl bg-neutral-900 p-6"
            >
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                Core Stack
              </p>
              <div className="grid grid-cols-4 gap-3 md:gap-4">
                {toolLogos.map((logo) => (
                  <div
                    key={logo.name}
                    className="group relative flex items-center justify-center rounded-xl bg-black/20 p-2.5 transition-colors hover:bg-black/50"
                    title={logo.name}
                  >
                    <img
                      src={logo.url}
                      alt={logo.name}
                      className="h-8 w-8 opacity-60 grayscale transition-all duration-300 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0"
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