"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#skills" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { scrollY } = useScroll();

  // Smart Scroll Detection: Hide on scroll down, show on scroll up
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    
    if (href === "#home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    const targetId = href.replace("#", "");
    const elem = document.getElementById(targetId);
    
    if (elem) {
      elem.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <motion.nav
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-150%", opacity: 0 },
      }}
      initial="visible"
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      // Lifted slightly on mobile (top-4) vs desktop (top-6) and adjusted inner padding
      className="fixed left-1/2 top-4 z-50 flex w-[95vw] max-w-fit -translate-x-1/2 items-center justify-center rounded-full border border-white/10 bg-[#0a0a0a]/60 p-1 backdrop-blur-xl shadow-[0_0_40px_rgba(220,38,38,0.05)] md:top-6 md:p-1.5"
    >
      {/* Tightened gap on mobile */}
      <div className="flex items-center gap-0.5 sm:gap-1">
        {navItems.map((item, index) => (
          <a
            key={item.name}
            href={item.href}
            onClick={(e) => handleScroll(e, item.href)}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            // Reduced padding for mobile to keep the pill tightly wrapped
            className="relative rounded-full px-3 py-2 sm:px-4 md:px-5 md:py-2.5"
          >
            {/* The sliding background pill */}
            {hoveredIndex === index && (
              <motion.div
                layoutId="nav-hover"
                className="absolute inset-0 z-0 rounded-full bg-white/10"
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 30,
                }}
              />
            )}
            
            {/* The Text - Made smaller and whitespace-nowrap to prevent line breaks */}
            <span className="relative z-10 whitespace-nowrap text-[10px] font-bold uppercase tracking-widest text-gray-400 transition-colors duration-300 hover:text-white md:text-xs md:tracking-[0.2em]">
              {item.name}
            </span>
          </a>
        ))}
      </div>
    </motion.nav>
  );
}