"use client";

import { useMemo, useState } from "react";
import type { MenuItem } from "@/types";

export function useMenuFilter(items: MenuItem[]) {
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState<string | "all">("all");
  const [dietFilter, setDietFilter] = useState<"all" | "veg" | "non-veg">("all");

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (item.hidden) return false;
      if (categoryId !== "all" && item.categoryId !== categoryId) return false;
      if (dietFilter === "veg" && item.diet !== "veg" && item.diet !== "vegan")
        return false;
      if (dietFilter === "non-veg" && item.diet === "veg") return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [items, search, categoryId, dietFilter]);

  return {
    search,
    setSearch,
    categoryId,
    setCategoryId,
    dietFilter,
    setDietFilter,
    filtered,
  };
}
