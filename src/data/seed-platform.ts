import type { PlatformSettings, PlatformState, Restaurant } from "@/types";
import { demoRestaurant } from "@/data/demo-restaurant";
import { createDefaultCategories } from "@/lib/platform/restaurant-crud";
import { normalizeRestaurantItems } from "@/lib/platform/menu-crud";

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

export const DEFAULT_PLATFORM_SETTINGS: PlatformSettings = {
  platformName: "MenuVault",
  supportEmail: "support@menuvault.app",
  whatsappNumber: "8281113627",
  whatsappMessage:
    "Hi MenuVault team, I need help with my restaurant menu.",
  defaultPrimaryColor: "#C9A227",
  defaultAccentColor: "#1A1A2E",
  qrStyle: "brand",
  notifications: {
    newSignups: true,
    supportRequests: true,
  },
  restaurantDefaults: {
    plan: "premium",
    status: "active",
  },
};

function createStubRestaurant(
  partial: Pick<Restaurant, "id" | "slug" | "city" | "plan" | "status" | "scans"> & {
    name: string;
    coverImage: string;
    itemCount?: number;
  }
): Restaurant {
  const categories = createDefaultCategories();
  return {
    id: partial.id,
    slug: partial.slug,
    city: partial.city,
    scans: partial.scans,
    plan: partial.plan,
    status: partial.status,
    createdAt: "2025-01-15T00:00:00.000Z",
    categories,
    items: [],
    branding: {
      name: partial.name,
      tagline: `${partial.city} · Fine Dining`,
      logo: partial.coverImage,
      coverImage: partial.coverImage,
      primaryColor: "#C9A227",
      accentColor: "#1A1A2E",
      address: `${partial.city}, India`,
      phone: "+91 22 0000 0000",
      hours: "12:00 PM – 11:00 PM",
      cuisine: "Multi-cuisine",
      rating: 4.6,
      reviewCount: 500,
    },
  };
}

/** Full demo restaurant with city/scans on record */
export const seedMaisonAurum: Restaurant = {
  ...demoRestaurant,
  city: "Mumbai",
  scans: 12450,
};

const seedSpiceRoute = createStubRestaurant({
  id: "rest_spice_route",
  slug: "spice-route",
  name: "Spice Route",
  city: "Delhi",
  plan: "enterprise",
  status: "active",
  scans: 28900,
  coverImage: img("photo-1585937421612-70a008592f82"),
});

const seedCoastalTable = createStubRestaurant({
  id: "rest_coastal_table",
  slug: "coastal-table",
  name: "Coastal Table",
  city: "Goa",
  plan: "premium",
  status: "active",
  scans: 8720,
  coverImage: img("photo-1559339352-11d035aa65de"),
});

export const SEED_RESTAURANTS: Restaurant[] = [
  seedMaisonAurum,
  seedSpiceRoute,
  seedCoastalTable,
];

export function createSeedPlatformState(): PlatformState {
  return {
    restaurants: SEED_RESTAURANTS.map((r) =>
      normalizeRestaurantItems({
        ...r,
        items: r.items.map((i) => ({ ...i })),
        categories: [...r.categories],
        branding: { ...r.branding },
      })
    ),
    selectedRestaurantId: seedMaisonAurum.id,
    ownerRestaurantSlug: seedMaisonAurum.slug,
    settings: { ...DEFAULT_PLATFORM_SETTINGS },
  };
}

export const chartData = [
  { month: "Jan", scans: 18200, revenue: 245000 },
  { month: "Feb", scans: 22400, revenue: 312000 },
  { month: "Mar", scans: 28900, revenue: 398000 },
  { month: "Apr", scans: 32100, revenue: 445000 },
  { month: "May", scans: 38400, revenue: 528000 },
  { month: "Jun", scans: 45200, revenue: 612000 },
];
