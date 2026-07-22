"use client";

import { motion } from "framer-motion";
import SkillPill from "./SkillPill";

interface BentoCardProps {
  title: string;
  skills: string[];
}

export default function BentoCard({ title, skills }: BentoCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 220 }}
      className="rounded-2xl bg-neutral-900 p-6"
    >
      <h3 className="mb-5 text-lg font-semibold text-white">
        {title}
      </h3>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <SkillPill key={skill} label={skill} />
        ))}
      </div>
    </motion.div>
  );
}