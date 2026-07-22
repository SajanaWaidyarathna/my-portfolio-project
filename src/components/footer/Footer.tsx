"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import BackgroundLines from "../background/BackgroundLines";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // --- MOUSE TRACKING FOR PARALLAX ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Apply a slightly heavier spring (higher damping) for a more grounded feel at the end of the site
  const smoothMouseX = useSpring(mouseX, { damping: 40, stiffness: 120 });
  const smoothMouseY = useSpring(mouseY, { damping: 40, stiffness: 120 });

  // 1. Small label moves slightly in the opposite direction
  const labelX = useTransform(smoothMouseX, [-0.5, 0.5], [15, -15]);
  const labelY = useTransform(smoothMouseY, [-0.5, 0.5], [15, -15]);

  // 2. Massive text moves deeply with the cursor to create a heavy 3D effect
  const titleX = useTransform(smoothMouseX, [-0.5, 0.5], [-40, 40]);
  const titleY = useTransform(smoothMouseY, [-0.5, 0.5], [-20, 20]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (typeof window === "undefined") return;
    const clientX = e.clientX / window.innerWidth - 0.5;
    const clientY = e.clientY / window.innerHeight - 0.5;
    mouseX.set(clientX);
    mouseY.set(clientY);
  };

  return (
    <footer
      id="contact"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#5A0F1B] px-8 py-32 text-white"
    >
      <BackgroundLines />

      <div className="mx-auto max-w-7xl relative z-10">
        
        {/* Small Label with Parallax */}
        <motion.p
          style={{ x: labelX, y: labelY }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 uppercase tracking-[0.4em] text-red-300"
        >
          Have a project?
        </motion.p>

        {/* Massive CTA with Deep Parallax */}
        <motion.h2
          style={{
            x: titleX,
            y: titleY,
            fontSize: "clamp(4rem,12vw,12rem)",
          }}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-black uppercase leading-none tracking-tighter"
        >
          LET'S
          <br />
          TALK
        </motion.h2>

        {/* Contact Area (Anchored/Static for easy clicking) */}
        <div className="mt-20 flex flex-col justify-between gap-10 border-t border-white/20 pt-10 md:flex-row md:items-center">
          <div>
            <p className="text-gray-300">
              Available for software engineering, AI, and full-stack opportunities.
            </p>
            <a
              href="mailto:sajanawaidyarathna@gmail.com"
              className="mt-4 block text-2xl font-semibold transition hover:text-red-300"
            >
              sajanawaidyarathna@gmail.com
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-8">
            <a href="https://github.com/SajanaWaidyarathna" className="transition hover:text-red-300">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/sajana-waidyarathna-b97740316/" className="transition hover:text-red-300">
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Back To Top Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={scrollToTop}
        className="absolute bottom-10 right-10 flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md z-50 hover:bg-white/20 transition-colors"
      >
        <ArrowUp size={22} />
      </motion.button>
    </footer>
  );
}