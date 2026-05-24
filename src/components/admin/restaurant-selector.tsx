"use client";

import { usePlatform } from "@/hooks/use-platform";
import { cn } from "@/lib/utils";

interface RestaurantSelectorProps {
  className?: string;
}

export function RestaurantSelector({ className }: RestaurantSelectorProps) {
  const { restaurants, selectedRestaurant, setSelectedRestaurantId } =
    usePlatform();

  return (
    <select
      value={selectedRestaurant?.id ?? ""}
      onChange={(e) => setSelectedRestaurantId(e.target.value)}
      className={cn(
        "h-11 rounded-xl border border-zinc-700 bg-zinc-900 px-4 text-sm text-white focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20",
        className
      )}
    >
      {restaurants.map((r) => (
        <option key={r.id} value={r.id}>
          {r.branding.name} — {r.city}
        </option>
      ))}
    </select>
  );
}
