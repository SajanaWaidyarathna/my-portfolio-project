"use client";

import { motion } from "framer-motion";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#skills" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    
    // If clicking Home, smoothly scroll to the absolute top of the page
    if (href === "#home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    // For other links, find the element by ID and scroll to it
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
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: 0.3,
      }}
      className="fixed left-1/2 top-6 z-40 flex -translate-x-1/2 items-center gap-8 rounded-full border border-white/20 bg-white/10 px-8 py-4 backdrop-blur-md"
    >
      {navItems.map((item) => (
        <motion.a
          key={item.name}
          href={item.href}
          onClick={(e) => handleScroll(e, item.href)}
          // Spring physics for hover and tap
          whileHover={{ 
            y: -2, 
            scale: 1.05,
          }}
          whileTap={{ scale: 0.95 }}
          className="text-sm font-medium text-white transition-colors hover:text-red-300"
        >
          {item.name}
        </motion.a>
      ))}
    </motion.nav>
  );
}