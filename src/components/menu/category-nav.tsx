"use client";

import { motion } from "framer-motion";
import type { MenuCategory } from "@/types";
import { cn } from "@/lib/utils";

interface CategoryNavProps {
  categories: MenuCategory[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function CategoryNav({
  categories,
  activeId,
  onSelect,
}: CategoryNavProps) {
  return (
    <div className="sticky top-[60px] z-40 -mx-4 border-b border-white/5 bg-[#0a0a0f]/90 px-4 py-3 backdrop-blur-xl">
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        <button
          onClick={() => onSelect("all")}
          className={cn(
            "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all",
            activeId === "all"
              ? "bg-amber-500 text-black shadow-lg shadow-amber-500/30"
              : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
          )}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={cn(
              "flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all",
              activeId === cat.id
                ? "bg-amber-500 text-black shadow-lg shadow-amber-500/30"
                : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
            )}
          >
            <span>{cat.icon}</span>
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
}
