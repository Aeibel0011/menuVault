"use client";

import { motion } from "framer-motion";
import type { RestaurantBranding } from "@/types";

interface OwnerHeaderProps {
  branding: RestaurantBranding;
  subtitle?: string;
}

export function OwnerHeader({ branding, subtitle }: OwnerHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6"
    >
      <p className="text-sm text-emerald-400/80">Your Restaurant</p>
      <h1 className="font-display text-2xl font-bold text-white">
        {branding.name}
      </h1>
      {subtitle && <p className="mt-1 text-zinc-400">{subtitle}</p>}
    </motion.header>
  );
}
