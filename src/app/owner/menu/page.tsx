"use client";

import { useState } from "react";
import { OwnerHeader } from "@/components/owner/owner-header";
import { MenuItemControl } from "@/components/owner/menu-item-control";
import { useOwnerMenu } from "@/hooks/use-owner-menu";
import { cn } from "@/lib/utils";

export default function OwnerMenuPage() {
  const {
    items,
    updatePrice,
    updateVariantPrice,
    toggleSoldOut,
    toggleHidden,
    restaurant,
  } = useOwnerMenu();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  if (!restaurant) {
    return <p className="text-zinc-500">No restaurant assigned.</p>;
  }

  const filtered =
    activeCategory === "all"
      ? items
      : items.filter((i) => i.categoryId === activeCategory);

  return (
    <div>
      <OwnerHeader
        branding={restaurant.branding}
        subtitle="Tap to update prices & availability"
      />

      <div className="mb-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <button
          onClick={() => setActiveCategory("all")}
          className={cn(
            "shrink-0 rounded-full px-4 py-2 text-sm font-medium",
            activeCategory === "all"
              ? "bg-emerald-500 text-white"
              : "bg-zinc-800 text-zinc-400"
          )}
        >
          All
        </button>
        {restaurant.categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-sm font-medium",
              activeCategory === cat.id
                ? "bg-emerald-500 text-white"
                : "bg-zinc-800 text-zinc-400"
            )}
          >
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((item) => (
          <MenuItemControl
            key={item.id}
            item={item}
            onPriceChange={(price) => updatePrice(item.id, price)}
            onVariantPriceChange={(variantId, price) =>
              updateVariantPrice(item.id, variantId, price)
            }
            onToggleSoldOut={() => toggleSoldOut(item.id)}
            onToggleHidden={() => toggleHidden(item.id)}
          />
        ))}
      </div>
    </div>
  );
}
