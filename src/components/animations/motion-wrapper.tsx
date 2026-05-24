"use client";

import { motion, type MotionProps } from "framer-motion";
import { fadeUp, fadeIn, pageTransition } from "@/constants/animations";

type Variant = "fadeUp" | "fadeIn" | "page";

const variants = {
  fadeUp,
  fadeIn,
  page: pageTransition,
};

interface MotionWrapperProps extends MotionProps {
  variant?: Variant;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}

export function MotionWrapper({
  variant = "fadeUp",
  delay = 0,
  className,
  children,
  ...props
}: MotionWrapperProps) {
  const v = variants[variant];

  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={v}
      custom={delay}
      {...props}
    >
      {children}
    </motion.div>
  );
}
