"use client";

import { SafeImage } from "@/components/ui/safe-image";
import { motion } from "framer-motion";
import { Sparkles, Flame } from "lucide-react";
import type { MenuItem } from "@/types";
import { Modal } from "@/components/ui/modal";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import { itemHasVariants, getDisplayPrice } from "@/lib/menu/variants";
import { VariantPriceList } from "./variant-price-list";

interface FoodModalProps {
  item: MenuItem | null;
  open: boolean;
  onClose: () => void;
}

export function FoodModal({ item, open, onClose }: FoodModalProps) {
  if (!item) return null;

  const hasVariants = itemHasVariants(item);

  return (
    <Modal
      open={open}
      onOpenChange={(v) => !v && onClose()}
      title={item.name}
      description={item.description}
      className="max-w-md"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-3xl">
        <SafeImage
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes="400px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
          <Badge variant={item.diet === "veg" ? "veg" : "non-veg"}>
            {item.diet === "veg" ? "Vegetarian" : "Non-Vegetarian"}
          </Badge>
          {item.spicy && (
            <Badge variant="spicy">
              <Flame className="h-3 w-3" /> Spicy
            </Badge>
          )}
          {item.chefSpecial && (
            <Badge variant="special">
              <Sparkles className="h-3 w-3" /> Chef&apos;s Special
            </Badge>
          )}
        </div>
      </div>

      <motion.div
        className="p-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            aria-hidden="true"
            className="font-display text-2xl font-bold text-white"
          >
            {item.name}
          </h2>
          {!hasVariants && (
            <span className="shrink-0 font-display text-2xl font-bold text-amber-400">
              {formatPrice(item.price)}
            </span>
          )}
        </div>

        {hasVariants && (
          <p className="mt-1 text-sm text-amber-400/80">
            From {formatPrice(getDisplayPrice(item))}
          </p>
        )}

        <p className="mt-4 text-zinc-400 leading-relaxed">{item.description}</p>

        {hasVariants && (
          <div className="mt-5">
            <VariantPriceList item={item} variant="modal" />
          </div>
        )}

        {item.tags && item.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {item.soldOut ? (
          <div className="mt-6 rounded-xl border border-zinc-700 bg-zinc-800/50 py-4 text-center text-zinc-400">
            Currently unavailable
          </div>
        ) : (
          <p className="mt-6 text-center text-sm text-zinc-500">
            Ask your server to place an order
          </p>
        )}
      </motion.div>
    </Modal>
  );
}
