import type {
  Restaurant,
  MenuItem,
  MenuItemFormInput,
  MenuCategory,
  CategoryFormInput,
  RestaurantBranding,
} from "@/types";
import { generateId, slugify } from "./ids";
import {
  buildVariantsFromFormInput,
  normalizeMenuItem,
  itemHasVariants,
} from "@/lib/menu/variants";

function buildMenuItemFromForm(
  input: MenuItemFormInput,
  existingId?: string
): MenuItem {
  const hasVariants =
    input.hasVariants && input.variants.filter((v) => v.label.trim()).length > 0;

  const base = {
    id: existingId ?? generateId("item"),
    name: input.name,
    description: input.description,
    categoryId: input.categoryId,
    image: input.image,
    diet: input.diet,
    soldOut: input.soldOut,
    hidden: input.hidden,
    popular: input.popular,
    spicy: input.spicy,
    chefSpecial: input.chefSpecial,
    hasVariants,
  };

  if (hasVariants) {
    const variants = buildVariantsFromFormInput(input.variants);
    return normalizeMenuItem({
      ...base,
      price: 0,
      variants,
    });
  }

  return normalizeMenuItem({
    ...base,
    price: Math.max(0, input.price),
    variants: undefined,
  });
}

export function createMenuItemFromForm(
  input: MenuItemFormInput,
  _restaurantId: string
): MenuItem {
  return buildMenuItemFromForm(input);
}

export function updateMenuItemFromForm(
  item: MenuItem,
  input: MenuItemFormInput
): MenuItem {
  return buildMenuItemFromForm(input, item.id);
}

export function menuItemToFormInput(item: MenuItem): MenuItemFormInput {
  const normalized = normalizeMenuItem(item);
  return {
    name: normalized.name,
    description: normalized.description,
    hasVariants: itemHasVariants(normalized),
    price: normalized.price,
    variants:
      normalized.variants?.map((v) => ({
        id: v.id,
        label: v.label,
        price: v.price,
      })) ?? [],
    categoryId: normalized.categoryId,
    image: normalized.image,
    diet: normalized.diet,
    soldOut: normalized.soldOut,
    hidden: normalized.hidden,
    popular: normalized.popular ?? false,
    spicy: normalized.spicy ?? false,
    chefSpecial: normalized.chefSpecial ?? false,
  };
}

export function upsertMenuItem(
  restaurant: Restaurant,
  item: MenuItem,
  isNew: boolean
): Restaurant {
  const normalized = normalizeMenuItem(item);
  const items = isNew
    ? [...restaurant.items, normalized]
    : restaurant.items.map((i) => (i.id === normalized.id ? normalized : i));
  return { ...restaurant, items };
}

export function removeMenuItem(
  restaurant: Restaurant,
  itemId: string
): Restaurant {
  return {
    ...restaurant,
    items: restaurant.items.filter((i) => i.id !== itemId),
  };
}

export function patchMenuItem(
  restaurant: Restaurant,
  itemId: string,
  patch: Partial<MenuItem>
): Restaurant {
  return {
    ...restaurant,
    items: restaurant.items.map((i) => {
      if (i.id !== itemId) return i;
      return normalizeMenuItem({ ...i, ...patch });
    }),
  };
}

export function createCategoryFromForm(input: CategoryFormInput): MenuCategory {
  return {
    id: slugify(input.name) || generateId("cat"),
    name: input.name,
    icon: input.icon,
    description: input.description,
  };
}

export function upsertCategory(
  restaurant: Restaurant,
  category: MenuCategory,
  isNew: boolean
): Restaurant {
  const categories = isNew
    ? [...restaurant.categories, category]
    : restaurant.categories.map((c) =>
        c.id === category.id ? category : c
      );
  return { ...restaurant, categories };
}

export function removeCategory(
  restaurant: Restaurant,
  categoryId: string
): Restaurant {
  return {
    ...restaurant,
    categories: restaurant.categories.filter((c) => c.id !== categoryId),
    items: restaurant.items.filter((i) => i.categoryId !== categoryId),
  };
}

export function updateRestaurantBranding(
  restaurant: Restaurant,
  branding: Partial<RestaurantBranding>
): Restaurant {
  return {
    ...restaurant,
    branding: { ...restaurant.branding, ...branding },
  };
}

export function replaceRestaurant(
  restaurants: Restaurant[],
  updated: Restaurant
): Restaurant[] {
  return restaurants.map((r) => (r.id === updated.id ? updated : r));
}

export function normalizeRestaurantItems(restaurant: Restaurant): Restaurant {
  return {
    ...restaurant,
    items: restaurant.items.map(normalizeMenuItem),
  };
}
