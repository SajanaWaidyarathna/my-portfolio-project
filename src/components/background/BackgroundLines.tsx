"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function BackgroundLines() {
  const { scrollY } = useScroll();

  // Changed modulo to 32 to match the new 32px dot spacing
  const y = useTransform(scrollY, (val) => -(val * 0.4) % 32);
  const x = useTransform(scrollY, (val) => (val * 0.25) % 32);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <motion.div
        style={{
          x,
          y,
          // Premium minimalist dots instead of squares
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.15) 1.5px, transparent 1.5px)`,
          backgroundSize: "32px 32px",
        }}
        // Radial mask keeps the edges dark and moody
        className="absolute inset-[-10%] h-[120%] w-[120%] [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)]"
      />
    </div>
  );
}