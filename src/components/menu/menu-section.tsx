"use client";

import { motion } from "framer-motion";
import type { MenuCategory, MenuItem } from "@/types";
import { FoodCard } from "./food-card";
import { fadeUp } from "@/constants/animations";

interface MenuSectionProps {
  category: MenuCategory;
  items: MenuItem[];
  onItemClick: (item: MenuItem) => void;
}

export function MenuSection({ category, items, onItemClick }: MenuSectionProps) {
  if (items.length === 0) return null;

  return (
    <section id={category.id} className="scroll-mt-36 py-8">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        custom={0}
      >
        <div className="mb-6 flex items-end justify-between">
          <div>
            <span className="text-2xl">{category.icon}</span>
            <h2 className="font-display mt-1 text-2xl font-bold text-white">
              {category.name}
            </h2>
            {category.description && (
              <p className="text-sm text-zinc-500">{category.description}</p>
            )}
          </div>
          <span className="text-sm text-zinc-600">{items.length} items</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item, i) => (
          <FoodCard
            key={item.id}
            item={item}
            index={i}
            onClick={() => onItemClick(item)}
          />
        ))}
      </div>
    </section>
  );
}
