import type {
  Restaurant,
  RestaurantFormInput,
  RestaurantBranding,
  PlatformSettings,
} from "@/types";
import { generateId, slugify } from "./ids";

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80";

export function createDefaultCategories() {
  return [
    { id: "starters", name: "Starters", icon: "🥗", description: "To begin" },
    { id: "mains", name: "Mains", icon: "🍽️", description: "Main courses" },
    {
      id: "beverages",
      name: "Beverages",
      icon: "🍷",
      description: "Drinks",
    },
  ];
}

export function buildBrandingFromForm(
  input: RestaurantFormInput,
  settings: PlatformSettings
): RestaurantBranding {
  return {
    name: input.name,
    tagline: `${input.city} · Premium Dining`,
    logo: input.logo || DEFAULT_IMAGE,
    coverImage: input.coverImage || DEFAULT_IMAGE,
    primaryColor: settings.defaultPrimaryColor,
    accentColor: settings.defaultAccentColor,
    address: `${input.city}, India`,
    phone: "+91 00000 00000",
    hours: "11:00 AM – 11:00 PM",
    cuisine: "Multi-cuisine",
    rating: 4.5,
    reviewCount: 0,
  };
}

export function createRestaurantFromForm(
  input: RestaurantFormInput,
  settings: PlatformSettings
): Restaurant {
  const slug = slugify(input.slug || input.name);
  return {
    id: generateId("rest"),
    slug,
    city: input.city,
    scans: 0,
    status: input.status,
    plan: input.plan,
    createdAt: new Date().toISOString(),
    branding: buildBrandingFromForm(input, settings),
    categories: createDefaultCategories(),
    items: [],
  };
}

export function updateRestaurantFromForm(
  restaurant: Restaurant,
  input: RestaurantFormInput,
  settings: PlatformSettings
): Restaurant {
  const slug = slugify(input.slug || input.name);
  return {
    ...restaurant,
    slug,
    city: input.city,
    status: input.status,
    plan: input.plan,
    branding: {
      ...restaurant.branding,
      name: input.name,
      logo: input.logo || restaurant.branding.logo,
      coverImage: input.coverImage || restaurant.branding.coverImage,
      primaryColor: settings.defaultPrimaryColor,
      accentColor: settings.defaultAccentColor,
    },
  };
}

export function restaurantToFormInput(restaurant: Restaurant): RestaurantFormInput {
  return {
    name: restaurant.branding.name,
    slug: restaurant.slug,
    city: restaurant.city,
    plan: restaurant.plan,
    status: restaurant.status,
    logo: restaurant.branding.logo,
    coverImage: restaurant.branding.coverImage,
  };
}

export function computePlatformStats(restaurants: Restaurant[]) {
  const activeMenus = restaurants.filter((r) => r.status === "active").length;
  const totalScans = restaurants.reduce((sum, r) => sum + r.scans, 0);
  const revenue = restaurants.reduce((sum, r) => {
    const planMultiplier =
      r.plan === "enterprise" ? 4999 : r.plan === "premium" ? 2499 : 999;
    return sum + planMultiplier;
  }, 0);

  return {
    totalRestaurants: restaurants.length,
    activeMenus,
    totalScans,
    revenue,
    growth: 23.4,
  };
}
