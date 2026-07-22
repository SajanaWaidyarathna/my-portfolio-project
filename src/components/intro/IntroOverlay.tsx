"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

// Structured into distinct lines so it tells your actual story 
// and never breaks awkwardly on smaller screens.
const lines = [
  "Analytical.",
  "Curious.",
  "Innovative."
];

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.8,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const child = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

// 1. The Upgraded Custom Cursor Component with Smaller Torch Effect
function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[9999] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
      animate={{
        x: mousePosition.x,
        y: mousePosition.y,
      }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 28,
        mass: 0.5,
      }}
    >
      {/* The Torch Glow (Size reduced from 400px to 200px) */}
      <div className="absolute h-[200px] w-[200px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.05)_0%,transparent_50%)]" />
      
      {/* The Core Dot */}
      <div className="absolute h-4 w-4 rounded-full bg-white mix-blend-difference" />
    </motion.div>
  );
}

// 2. Your Updated Intro Overlay
export default function IntroOverlay() {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Overall timer to remove the overlay (3.8 seconds)
    const timer = setTimeout(() => {
      setShow(false);
    }, 3800);

    // Dynamic number counter logic (Starts at 1.5s, finishes in 2s)
    const delayTimer = setTimeout(() => {
      let startValue = 0;
      const interval = setInterval(() => {
        startValue += 2; // Increments by 2
        if (startValue > 100) startValue = 100;
        setProgress(startValue);
        
        if (startValue === 100) {
          clearInterval(interval);
        }
      }, 40); // 40ms interval * 50 steps = 2 seconds
      
      return () => clearInterval(interval);
    }, 1500);

    return () => {
      clearTimeout(timer);
      clearTimeout(delayTimer);
    };
  }, []);

  return (
    <>
      <CustomCursor />

      <AnimatePresence mode="wait">
        {show && (
          <motion.div
            initial={{ opacity: 1, y: "0%" }}
            exit={{
              y: "-100%",
              opacity: 0,
              transition: {
                duration: 0.8,
                ease: [0.76, 0, 0.24, 1],
                delay: 0.4,
              },
            }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0a0a0a]"
          >
            {/* --- THE MOVING LINES BACKGROUND --- */}
            <motion.div
              className="absolute inset-0 z-0 opacity-20"
              style={{
                backgroundImage: `
                  linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)
                `,
                backgroundSize: "40px 40px",
              }}
              animate={{
                backgroundPosition: ["0px 0px", "40px 40px"],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
                ease: "linear",
              }}
            />

            {/* --- MAIN CONTENT --- */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative z-10 flex flex-col items-center"
            >
              {/* Premium Pulse */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mb-8 h-4 w-4 animate-pulse rounded-full bg-white"
              />

              {/* Letter Animation (Forced Line Breaks for perfect alignment) */}
              <div className="flex flex-col items-center gap-2 px-8 text-center">
                {lines.map((line, lineIndex) => (
                  <div key={lineIndex} className="flex overflow-hidden">
                    {line.split("").map((letter, index) => (
                      <motion.span
                        key={index}
                        variants={child}
                        className="text-lg font-light tracking-[0.2em] text-white md:text-2xl"
                      >
                        {letter === " " ? "\u00A0" : letter}
                      </motion.span>
                    ))}
                  </div>
                ))}
              </div>

              {/* --- NEW LOADING ANIMATION --- */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.5 }}
                className="mt-16 flex w-64 flex-col items-center gap-3 sm:w-80"
              >
                <div className="flex w-full justify-between text-[10px] font-semibold uppercase tracking-widest text-white/50">
                  <span>System Initialization</span>
                  <span className="tabular-nums">{progress}%</span>
                </div>
                
                {/* The Progress Bar */}
                <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2, delay: 1.5, ease: "easeInOut" }}
                    className="h-full bg-white"
                  />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}