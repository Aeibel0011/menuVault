"use client";

import { motion } from "framer-motion";

interface FloatingGradientProps {
  className?: string;
  color?: "amber" | "violet" | "emerald";
}

const colors = {
  amber: "from-amber-500/30 via-orange-500/20 to-transparent",
  violet: "from-violet-500/30 via-purple-500/20 to-transparent",
  emerald: "from-emerald-500/30 via-teal-500/20 to-transparent",
};

export function FloatingGradient({
  className = "",
  color = "amber",
}: FloatingGradientProps) {
  return (
    <motion.div
      className={`pointer-events-none absolute rounded-full bg-gradient-radial blur-3xl ${colors[color]} ${className}`}
      animate={{
        x: [0, 30, -20, 0],
        y: [0, -40, 20, 0],
        scale: [1, 1.1, 0.95, 1],
      }}
      transition={{
        duration: 12,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}
