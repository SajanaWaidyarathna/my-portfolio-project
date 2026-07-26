"use client";

import { motion } from "framer-motion";

interface SkillPillProps {
  label: string;
}

export default function SkillPill({ label }: SkillPillProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="cursor-default rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-300 transition-colors duration-300 hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-200 md:px-4 md:py-2 md:text-sm"
    >
      {label}
    </motion.span>
  );
}