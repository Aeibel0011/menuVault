"use client";

import { useCallback } from "react";
import { usePlatform } from "@/hooks/use-platform";
import { getMinVariantPrice, itemHasVariants } from "@/lib/menu/variants";

export function useOwnerMenu() {
  const { ownerRestaurant, patchMenuItemFields } = usePlatform();

  const restaurant = ownerRestaurant;
  const items = restaurant?.items ?? [];

  const updatePrice = useCallback(
    (id: string, price: number) => {
      if (!restaurant) return;
      patchMenuItemFields(restaurant.id, id, { price });
    },
    [restaurant, patchMenuItemFields]
  );

  const updateVariantPrice = useCallback(
    (itemId: string, variantId: string, price: number) => {
      if (!restaurant) return;
      const item = items.find((i) => i.id === itemId);
      if (!item?.variants) return;
      const variants = item.variants.map((v) =>
        v.id === variantId ? { ...v, price } : v
      );
      patchMenuItemFields(restaurant.id, itemId, {
        variants,
        price: getMinVariantPrice(variants),
        hasVariants: true,
      });
    },
    [restaurant, items, patchMenuItemFields]
  );

  const toggleSoldOut = useCallback(
    (id: string) => {
      if (!restaurant) return;
      const item = items.find((i) => i.id === id);
      if (!item) return;
      patchMenuItemFields(restaurant.id, id, { soldOut: !item.soldOut });
    },
    [restaurant, items, patchMenuItemFields]
  );

  const toggleHidden = useCallback(
    (id: string) => {
      if (!restaurant) return;
      const item = items.find((i) => i.id === id);
      if (!item) return;
      patchMenuItemFields(restaurant.id, id, { hidden: !item.hidden });
    },
    [restaurant, items, patchMenuItemFields]
  );

  return {
    items,
    updatePrice,
    updateVariantPrice,
    toggleSoldOut,
    toggleHidden,
    restaurant,
    itemHasVariants,
  };
}
