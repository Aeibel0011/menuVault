"use client";

import { SafeImage } from "@/components/ui/safe-image";
import { motion } from "framer-motion";
import { Eye, EyeOff, Minus, Plus } from "lucide-react";
import type { MenuItem } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { itemHasVariants } from "@/lib/menu/variants";

interface MenuItemControlProps {
  item: MenuItem;
  onPriceChange: (price: number) => void;
  onVariantPriceChange: (variantId: string, price: number) => void;
  onToggleSoldOut: () => void;
  onToggleHidden: () => void;
}

export function MenuItemControl({
  item,
  onPriceChange,
  onVariantPriceChange,
  onToggleSoldOut,
  onToggleHidden,
}: MenuItemControlProps) {
  const hasVariants = itemHasVariants(item);

  const adjustPrice = (delta: number) => {
    const next = Math.max(0, item.price + delta);
    onPriceChange(next);
  };

  const adjustVariantPrice = (variantId: string, current: number, delta: number) => {
    onVariantPriceChange(variantId, Math.max(0, current + delta));
  };

  return (
    <motion.div
      layout
      className={cn(
        "rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4",
        item.hidden && "opacity-50"
      )}
    >
      <div className="flex gap-4">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
          <SafeImage
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="80px"
          />
          {item.soldOut && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60">
              <Badge variant="soldOut">Sold Out</Badge>
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-white truncate">{item.name}</h3>
          <div className="mt-1 flex flex-wrap gap-1">
            <Badge variant={item.diet === "veg" ? "veg" : "non-veg"}>
              {item.diet}
            </Badge>
            {hasVariants && <Badge variant="outline">Multi-size</Badge>}
          </div>

          {hasVariants && item.variants ? (
            <div className="mt-3 space-y-2">
              {item.variants.map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between gap-2 rounded-xl bg-zinc-800/80 px-2 py-1.5"
                >
                  <span className="text-sm text-zinc-300 truncate">{v.label}</span>
                  <div className="flex items-center gap-1 shrink-0">
                    <Button
                      variant="secondary"
                      size="icon"
                      onClick={() => adjustVariantPrice(v.id, v.price, -50)}
                      className="h-9 w-9 rounded-lg"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="min-w-[72px] text-center text-sm font-bold text-emerald-400">
                      {formatPrice(v.price)}
                    </span>
                    <Button
                      variant="secondary"
                      size="icon"
                      onClick={() => adjustVariantPrice(v.id, v.price, 50)}
                      className="h-9 w-9 rounded-lg"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-3 flex items-center gap-2">
              <Button
                variant="secondary"
                size="icon"
                onClick={() => adjustPrice(-50)}
                className="h-12 w-12 rounded-xl"
              >
                <Minus className="h-5 w-5" />
              </Button>
              <span className="min-w-[100px] text-center font-display text-xl font-bold text-emerald-400">
                {formatPrice(item.price)}
              </span>
              <Button
                variant="secondary"
                size="icon"
                onClick={() => adjustPrice(50)}
                className="h-12 w-12 rounded-xl"
              >
                <Plus className="h-5 w-5" />
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Button
          variant={item.soldOut ? "success" : "destructive"}
          size="owner"
          onClick={onToggleSoldOut}
          className="w-full"
        >
          {item.soldOut ? "Mark Available" : "Mark Sold Out"}
        </Button>
        <Button
          variant="secondary"
          size="owner"
          onClick={onToggleHidden}
          className="w-full"
        >
          {item.hidden ? (
            <>
              <Eye className="h-5 w-5" /> Show Item
            </>
          ) : (
            <>
              <EyeOff className="h-5 w-5" /> Hide Item
            </>
          )}
        </Button>
      </div>
    </motion.div>
  );
}
