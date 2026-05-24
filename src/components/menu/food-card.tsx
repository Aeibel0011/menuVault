"use client";

import { SafeImage } from "@/components/ui/safe-image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { MenuItem } from "@/types";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { itemHasVariants, getDisplayPrice } from "@/lib/menu/variants";

interface FoodCardProps {
  item: MenuItem;
  onClick: () => void;
  index?: number;
}

export function FoodCard({ item, onClick, index = 0 }: FoodCardProps) {
  const hasVariants = itemHasVariants(item);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all hover:border-amber-500/30 hover:bg-white/[0.08]",
        item.soldOut && "opacity-75"
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <SafeImage
          src={item.image}
          alt={item.name}
          fill
          className={cn(
            "object-cover transition-transform duration-500 group-hover:scale-105",
            item.soldOut && "grayscale"
          )}
          sizes="(max-width: 768px) 50vw, 300px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <Badge variant={item.diet === "veg" || item.diet === "vegan" ? "veg" : "non-veg"}>
            {item.diet === "veg" || item.diet === "vegan" ? "Veg" : "Non-Veg"}
          </Badge>
          {item.popular && <Badge variant="popular">Popular</Badge>}
          {item.chefSpecial && (
            <Badge variant="special">
              <Sparkles className="h-3 w-3" /> Special
            </Badge>
          )}
          {item.soldOut && <Badge variant="soldOut">Sold Out</Badge>}
          {hasVariants && (
            <Badge variant="outline">Sizes</Badge>
          )}
        </div>

        <div className="absolute bottom-3 right-3 rounded-xl bg-black/60 px-3 py-1.5 backdrop-blur-md">
          {hasVariants ? (
            <div className="text-right">
              <span className="text-[10px] uppercase tracking-wider text-zinc-400">
                From
              </span>
              <span className="block font-display text-lg font-bold text-amber-400">
                {formatPrice(getDisplayPrice(item))}
              </span>
            </div>
          ) : (
            <span className="font-display text-lg font-bold text-amber-400">
              {formatPrice(item.price)}
            </span>
          )}
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-display text-lg font-semibold text-white line-clamp-1">
          {item.name}
        </h3>
        <p className="mt-1 text-sm text-zinc-400 line-clamp-2">
          {item.description}
        </p>
        {hasVariants && item.variants && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.variants.slice(0, 3).map((v) => (
              <span
                key={v.id}
                className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-zinc-400"
              >
                {v.label}
              </span>
            ))}
            {item.variants.length > 3 && (
              <span className="text-xs text-zinc-600">
                +{item.variants.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
