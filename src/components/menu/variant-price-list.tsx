"use client";

import { motion } from "framer-motion";
import type { MenuItem } from "@/types";
import { itemHasVariants } from "@/lib/menu/variants";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface VariantPriceListProps {
  item: MenuItem;
  variant?: "card" | "modal";
  className?: string;
}

export function VariantPriceList({
  item,
  variant = "modal",
  className,
}: VariantPriceListProps) {
  if (!itemHasVariants(item) || !item.variants?.length) return null;

  return (
    <div className={cn("space-y-2", className)}>
      {variant === "modal" && (
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Serving sizes
        </p>
      )}
      <div className="space-y-1.5">
        {item.variants.map((v, i) => (
          <motion.div
            key={v.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className={cn(
              "flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 backdrop-blur-sm",
              variant === "card" && "px-3 py-2 text-sm"
            )}
          >
            <span className="text-zinc-200">{v.label}</span>
            <span
              className={cn(
                "font-semibold text-amber-400",
                variant === "card" ? "text-sm" : "font-display text-lg"
              )}
            >
              {formatPrice(v.price)}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
