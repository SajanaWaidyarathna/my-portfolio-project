"use client";

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import BackgroundLines from "../background/BackgroundLines";

export default function Hero() {
  const [isMounted, setIsMounted] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  // --- MOUSE TRACKING FOR PARALLAX ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothMouseX = useSpring(mouseX, { damping: 30, stiffness: 150 });
  const smoothMouseY = useSpring(mouseY, { damping: 30, stiffness: 150 });

  const bgX = useTransform(smoothMouseX, [-0.5, 0.5], [20, -20]);
  const bgY = useTransform(smoothMouseY, [-0.5, 0.5], [20, -20]);

  const titleX = useTransform(smoothMouseX, [-0.5, 0.5], [-15, 15]);
  const titleY = useTransform(smoothMouseY, [-0.5, 0.5], [-15, 15]);

  const avatarX = useTransform(smoothMouseX, [-0.5, 0.5], [-35, 35]);
  const avatarY = useTransform(smoothMouseY, [-0.5, 0.5], [-15, 15]);

  useEffect(() => {
    setIsMounted(true);
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 4200);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (typeof window === "undefined") return;
    const clientX = e.clientX / window.innerWidth - 0.5;
    const clientY = e.clientY / window.innerHeight - 0.5;
    mouseX.set(clientX);
    mouseY.set(clientY);
  };

  if (!isMounted) return null;

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-screen overflow-hidden bg-[#480607] text-white"
    >
      <BackgroundLines />
      
      {/* =========================================
          1. THE INTRO OVERLAY
      ========================================= */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1, y: "0%" }}
            exit={{
              y: "-100%",
              opacity: 0,
              transition: {
                duration: 0.8,
                ease: [0.76, 0, 0.24, 1],
                delay: 0.2,
              },
            }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0a0a0a]"
          >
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
            <div className="relative z-10 flex flex-col items-center">
              <div className="mb-8 h-4 w-4 animate-pulse rounded-full bg-white"></div>
              <div className="text-xl font-medium tracking-widest text-white/80">
                Innovating. Empowering. Delivering.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================
          2. NAVBAR
      ========================================= */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: showIntro ? 0 : 1, y: showIntro ? -50 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="relative z-40"
      >
        <Navbar />
      </motion.div>

      {/* =========================================
          3. BACKGROUND TYPOGRAPHY
      ========================================= */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: showIntro ? 0 : 0.15, scale: showIntro ? 0.8 : 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-center text-[18vw] font-black uppercase leading-none"
        >
          SAJANA
        </motion.h1>
      </motion.div>

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-between pt-24 pb-12">
        
        {/* TOP CONTENT: Name & Main Title */}
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: showIntro ? 0 : 1, y: showIntro ? -20 : 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-4 text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-300">
              Sajana Waidyarathna
            </p>
            <p className="mt-1 text-sm tracking-widest text-gray-300">
              Data Scientist & Software Engineer
            </p>
          </motion.div>

          <motion.div style={{ x: titleX, y: titleY }} className="z-10 mt-4">
            <motion.h2
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: showIntro ? 0 : 1, y: showIntro ? 60 : 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="cursor-default text-center text-4xl font-bold md:text-7xl lg:text-8xl"
            >
              Building Intelligent
              <br />
              Systems
            </motion.h2>
          </motion.div>
        </div>

        {/* BOTTOM CONTENT: Avatar Image safely pushed down */}
        <motion.div
          style={{ x: avatarX, y: avatarY }}
          className="pointer-events-none mt-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 150 }}
            animate={{ opacity: showIntro ? 0 : 1, scale: showIntro ? 0.5 : 1, y: showIntro ? 150 : 0 }}
            whileHover={{ scale: 1.05, y: -10 }}
            transition={{ type: "spring", stiffness: 150, damping: 12, delay: 0.2 }}
            className="pointer-events-auto h-[320px] w-[240px] cursor-pointer overflow-hidden rounded-t-full border border-white/20 bg-white/10 backdrop-blur-md md:h-[380px] md:w-[280px]"
          >
            <img
              src="/profile.png"
              alt="Sajana Waidyarathna"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}