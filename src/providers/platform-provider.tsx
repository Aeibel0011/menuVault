"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  PlatformState,
  PlatformSettings,
  Restaurant,
  RestaurantFormInput,
  MenuItem,
  MenuItemFormInput,
  CategoryFormInput,
  RestaurantBranding,
} from "@/types";
import {
  createSeedPlatformState,
  SEED_RESTAURANTS,
} from "@/data/seed-platform";
import {
  loadPlatformState,
  savePlatformState,
  clearPlatformState,
} from "@/lib/platform/storage";
import {
  createRestaurantFromForm,
  updateRestaurantFromForm,
  computePlatformStats,
} from "@/lib/platform/restaurant-crud";
import {
  createMenuItemFromForm,
  updateMenuItemFromForm,
  upsertMenuItem,
  removeMenuItem,
  patchMenuItem,
  createCategoryFromForm,
  upsertCategory,
  removeCategory,
  updateRestaurantBranding,
  replaceRestaurant,
  normalizeRestaurantItems,
} from "@/lib/platform/menu-crud";
import { isSlugUnique } from "@/lib/platform/ids";

interface PlatformContextValue {
  hydrated: boolean;
  state: PlatformState;
  restaurants: Restaurant[];
  settings: PlatformSettings;
  selectedRestaurant: Restaurant | null;
  ownerRestaurant: Restaurant | null;
  stats: ReturnType<typeof computePlatformStats>;
  getRestaurantBySlug: (slug: string) => Restaurant | undefined;
  getRestaurantById: (id: string) => Restaurant | undefined;
  setSelectedRestaurantId: (id: string) => void;
  setOwnerRestaurantSlug: (slug: string) => void;
  createRestaurant: (input: RestaurantFormInput) => { ok: boolean; error?: string };
  updateRestaurant: (
    id: string,
    input: RestaurantFormInput
  ) => { ok: boolean; error?: string };
  deleteRestaurant: (id: string) => void;
  updateBranding: (restaurantId: string, branding: Partial<RestaurantBranding>) => void;
  createMenuItem: (restaurantId: string, input: MenuItemFormInput) => void;
  updateMenuItem: (
    restaurantId: string,
    itemId: string,
    input: MenuItemFormInput
  ) => void;
  deleteMenuItem: (restaurantId: string, itemId: string) => void;
  patchMenuItemFields: (
    restaurantId: string,
    itemId: string,
    patch: Partial<MenuItem>
  ) => void;
  createCategory: (restaurantId: string, input: CategoryFormInput) => void;
  updateCategory: (
    restaurantId: string,
    categoryId: string,
    input: CategoryFormInput
  ) => void;
  deleteCategory: (restaurantId: string, categoryId: string) => void;
  updateSettings: (patch: Partial<PlatformSettings>) => void;
  resetPlatformToSeed: () => void;
  exportPlatformJson: () => string;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

function normalizePlatformState(state: PlatformState): PlatformState {
  return {
    ...state,
    restaurants: state.restaurants.map(normalizeRestaurantItems),
  };
}

function mutateRestaurants(
  state: PlatformState,
  updater: (restaurants: Restaurant[]) => Restaurant[]
): PlatformState {
  return { ...state, restaurants: updater(state.restaurants) };
}

export function PlatformProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PlatformState>(createSeedPlatformState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = loadPlatformState();
    if (stored?.restaurants?.length) {
      setState(normalizePlatformState(stored));
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    savePlatformState(state);
  }, [state, hydrated]);

  const getRestaurantBySlug = useCallback(
    (slug: string) => state.restaurants.find((r) => r.slug === slug),
    [state.restaurants]
  );

  const getRestaurantById = useCallback(
    (id: string) => state.restaurants.find((r) => r.id === id),
    [state.restaurants]
  );

  const selectedRestaurant = useMemo(
    () =>
      state.restaurants.find((r) => r.id === state.selectedRestaurantId) ??
      state.restaurants[0] ??
      null,
    [state.restaurants, state.selectedRestaurantId]
  );

  const ownerRestaurant = useMemo(
    () =>
      state.restaurants.find((r) => r.slug === state.ownerRestaurantSlug) ??
      state.restaurants[0] ??
      null,
    [state.restaurants, state.ownerRestaurantSlug]
  );

  const stats = useMemo(
    () => computePlatformStats(state.restaurants),
    [state.restaurants]
  );

  const setSelectedRestaurantId = useCallback((id: string) => {
    setState((s) => ({ ...s, selectedRestaurantId: id }));
  }, []);

  const setOwnerRestaurantSlug = useCallback((slug: string) => {
    setState((s) => ({ ...s, ownerRestaurantSlug: slug }));
  }, []);

  const createRestaurant = useCallback(
    (input: RestaurantFormInput) => {
      if (!isSlugUnique(input.slug, state.restaurants)) {
        return { ok: false, error: "This URL slug is already in use." };
      }
      const restaurant = createRestaurantFromForm(input, state.settings);
      setState((s) => ({
        ...s,
        restaurants: [...s.restaurants, restaurant],
        selectedRestaurantId: restaurant.id,
      }));
      return { ok: true };
    },
    [state.restaurants, state.settings]
  );

  const updateRestaurant = useCallback(
    (id: string, input: RestaurantFormInput) => {
      const existing = state.restaurants.find((r) => r.id === id);
      if (!existing) return { ok: false, error: "Restaurant not found." };
      if (!isSlugUnique(input.slug, state.restaurants, id)) {
        return { ok: false, error: "This URL slug is already in use." };
      }
      const updated = updateRestaurantFromForm(
        existing,
        input,
        state.settings
      );
      setState((s) =>
        mutateRestaurants(s, (list) => replaceRestaurant(list, updated))
      );
      return { ok: true };
    },
    [state.restaurants, state.settings]
  );

  const deleteRestaurant = useCallback((id: string) => {
    setState((s) => {
      const restaurants = s.restaurants.filter((r) => r.id !== id);
      const fallback = restaurants[0];
      return {
        ...s,
        restaurants,
        selectedRestaurantId:
          s.selectedRestaurantId === id
            ? fallback?.id ?? ""
            : s.selectedRestaurantId,
        ownerRestaurantSlug:
          s.restaurants.find((r) => r.id === id)?.slug === s.ownerRestaurantSlug
            ? fallback?.slug ?? s.ownerRestaurantSlug
            : s.ownerRestaurantSlug,
      };
    });
  }, []);

  const updateBranding = useCallback(
    (restaurantId: string, branding: Partial<RestaurantBranding>) => {
      setState((s) =>
        mutateRestaurants(s, (list) => {
          const r = list.find((x) => x.id === restaurantId);
          if (!r) return list;
          return replaceRestaurant(list, updateRestaurantBranding(r, branding));
        })
      );
    },
    []
  );

  const createMenuItem = useCallback(
    (restaurantId: string, input: MenuItemFormInput) => {
      setState((s) =>
        mutateRestaurants(s, (list) => {
          const r = list.find((x) => x.id === restaurantId);
          if (!r) return list;
          const item = createMenuItemFromForm(input, restaurantId);
          return replaceRestaurant(list, upsertMenuItem(r, item, true));
        })
      );
    },
    []
  );

  const updateMenuItem = useCallback(
    (restaurantId: string, itemId: string, input: MenuItemFormInput) => {
      setState((s) =>
        mutateRestaurants(s, (list) => {
          const r = list.find((x) => x.id === restaurantId);
          if (!r) return list;
          const existing = r.items.find((i) => i.id === itemId);
          if (!existing) return list;
          const item = updateMenuItemFromForm(existing, input);
          return replaceRestaurant(list, upsertMenuItem(r, item, false));
        })
      );
    },
    []
  );

  const deleteMenuItem = useCallback((restaurantId: string, itemId: string) => {
    setState((s) =>
      mutateRestaurants(s, (list) => {
        const r = list.find((x) => x.id === restaurantId);
        if (!r) return list;
        return replaceRestaurant(list, removeMenuItem(r, itemId));
      })
    );
  }, []);

  const patchMenuItemFields = useCallback(
    (restaurantId: string, itemId: string, patch: Partial<MenuItem>) => {
      setState((s) =>
        mutateRestaurants(s, (list) => {
          const r = list.find((x) => x.id === restaurantId);
          if (!r) return list;
          return replaceRestaurant(list, patchMenuItem(r, itemId, patch));
        })
      );
    },
    []
  );

  const createCategory = useCallback(
    (restaurantId: string, input: CategoryFormInput) => {
      setState((s) =>
        mutateRestaurants(s, (list) => {
          const r = list.find((x) => x.id === restaurantId);
          if (!r) return list;
          const category = createCategoryFromForm(input);
          return replaceRestaurant(list, upsertCategory(r, category, true));
        })
      );
    },
    []
  );

  const updateCategory = useCallback(
    (restaurantId: string, categoryId: string, input: CategoryFormInput) => {
      setState((s) =>
        mutateRestaurants(s, (list) => {
          const r = list.find((x) => x.id === restaurantId);
          if (!r) return list;
          const category = { ...createCategoryFromForm(input), id: categoryId };
          return replaceRestaurant(list, upsertCategory(r, category, false));
        })
      );
    },
    []
  );

  const deleteCategory = useCallback(
    (restaurantId: string, categoryId: string) => {
      setState((s) =>
        mutateRestaurants(s, (list) => {
          const r = list.find((x) => x.id === restaurantId);
          if (!r) return list;
          return replaceRestaurant(list, removeCategory(r, categoryId));
        })
      );
    },
    []
  );

  const updateSettings = useCallback((patch: Partial<PlatformSettings>) => {
    setState((s) => ({
      ...s,
      settings: {
        ...s.settings,
        ...patch,
        notifications: patch.notifications
          ? { ...s.settings.notifications, ...patch.notifications }
          : s.settings.notifications,
        restaurantDefaults: patch.restaurantDefaults
          ? {
              ...s.settings.restaurantDefaults,
              ...patch.restaurantDefaults,
            }
          : s.settings.restaurantDefaults,
      },
    }));
  }, []);

  const resetPlatformToSeed = useCallback(() => {
    clearPlatformState();
    setState(createSeedPlatformState());
  }, []);

  const exportPlatformJson = useCallback(
    () => JSON.stringify(state, null, 2),
    [state]
  );

  const value = useMemo<PlatformContextValue>(
    () => ({
      hydrated,
      state,
      restaurants: state.restaurants,
      settings: state.settings,
      selectedRestaurant,
      ownerRestaurant,
      stats,
      getRestaurantBySlug,
      getRestaurantById,
      setSelectedRestaurantId,
      setOwnerRestaurantSlug,
      createRestaurant,
      updateRestaurant,
      deleteRestaurant,
      updateBranding,
      createMenuItem,
      updateMenuItem,
      deleteMenuItem,
      patchMenuItemFields,
      createCategory,
      updateCategory,
      deleteCategory,
      updateSettings,
      resetPlatformToSeed,
      exportPlatformJson,
    }),
    [
      hydrated,
      state,
      selectedRestaurant,
      ownerRestaurant,
      stats,
      getRestaurantBySlug,
      getRestaurantById,
      setSelectedRestaurantId,
      setOwnerRestaurantSlug,
      createRestaurant,
      updateRestaurant,
      deleteRestaurant,
      updateBranding,
      createMenuItem,
      updateMenuItem,
      deleteMenuItem,
      patchMenuItemFields,
      createCategory,
      updateCategory,
      deleteCategory,
      updateSettings,
      resetPlatformToSeed,
      exportPlatformJson,
    ]
  );

  return (
    <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>
  );
}

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) {
    throw new Error("usePlatform must be used within PlatformProvider");
  }
  return ctx;
}

/** For Firebase migration: same shape as persisted state */
export { SEED_RESTAURANTS };
