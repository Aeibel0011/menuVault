"use client";

import { useState, useMemo } from "react";
import type { Restaurant, MenuItem } from "@/types";
import { useMenuFilter } from "@/hooks/use-menu-filter";
import { MenuHero } from "./menu-hero";
import { MenuNavbar } from "./menu-navbar";
import { CategoryNav } from "./category-nav";
import { MenuSearchBar } from "./menu-search-bar";
import { DietFilter } from "./diet-filter";
import { MenuSection } from "./menu-section";
import { FoodModal } from "./food-modal";
import { FloatingGradient } from "@/components/animations/floating-gradient";

interface MenuExperienceProps {
  restaurant: Restaurant;
}

export function MenuExperience({ restaurant }: MenuExperienceProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const {
    search,
    setSearch,
    categoryId,
    setCategoryId,
    dietFilter,
    setDietFilter,
    filtered,
  } = useMenuFilter(restaurant.items);

  const itemsByCategory = useMemo(() => {
    const map = new Map<string, MenuItem[]>();
    for (const cat of restaurant.categories) {
      map.set(
        cat.id,
        filtered.filter((item) => item.categoryId === cat.id)
      );
    }
    return map;
  }, [restaurant.categories, filtered]);

  const visibleCategories =
    categoryId === "all"
      ? restaurant.categories
      : restaurant.categories.filter((c) => c.id === categoryId);

  return (
    <div className="relative min-h-screen bg-[#0a0a0f]">
      <FloatingGradient className="left-0 top-1/3 h-72 w-72 opacity-40" color="amber" />
      <FloatingGradient className="right-0 top-2/3 h-56 w-56 opacity-30" color="violet" />

      <MenuNavbar
        branding={restaurant.branding}
        slug={restaurant.slug}
        onSearchClick={() => setSearchOpen(true)}
      />
      <MenuSearchBar
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        value={search}
        onChange={setSearch}
      />

      <MenuHero branding={restaurant.branding} />

      <main className="relative mx-auto max-w-lg px-4 pb-24">
        <CategoryNav
          categories={restaurant.categories}
          activeId={categoryId}
          onSelect={setCategoryId}
        />

        <div className="mb-6 flex items-center justify-between">
          <DietFilter value={dietFilter} onChange={setDietFilter} />
          <span className="text-sm text-zinc-600">
            {filtered.length} dishes
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-zinc-500">No dishes match your search</p>
          </div>
        ) : (
          visibleCategories.map((cat) => (
            <MenuSection
              key={cat.id}
              category={cat}
              items={itemsByCategory.get(cat.id) ?? []}
              onItemClick={setSelectedItem}
            />
          ))
        )}
      </main>

      <FoodModal
        item={selectedItem}
        open={!!selectedItem}
        onClose={() => setSelectedItem(null)}
      />

      <footer className="border-t border-white/5 py-8 text-center text-xs text-zinc-600">
        <p>Powered by MenuVault</p>
        <p className="mt-1">Scan · Browse · Order with your server</p>
      </footer>
    </div>
  );
}
