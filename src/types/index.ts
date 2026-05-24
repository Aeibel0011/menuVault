export type DietType = "veg" | "non-veg" | "vegan" | "egg";
export type RestaurantPlan = "starter" | "premium" | "enterprise";
export type RestaurantStatus = "active" | "inactive" | "pending";
export type QrStyle = "classic" | "rounded" | "brand";

export interface MenuItemVariant {
  id: string;
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  /** Base price, or lowest variant price when hasVariants */
  price: number;
  /** Set by normalizeMenuItem; true when variants array is non-empty */
  hasVariants?: boolean;
  variants?: MenuItemVariant[];
  categoryId: string;
  image: string;
  diet: DietType;
  soldOut: boolean;
  hidden: boolean;
  popular?: boolean;
  spicy?: boolean;
  chefSpecial?: boolean;
  tags?: string[];
}

export interface MenuItemVariantInput {
  id?: string;
  label: string;
  price: number;
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
  description?: string;
}

export interface RestaurantBranding {
  name: string;
  tagline: string;
  logo: string;
  coverImage: string;
  primaryColor: string;
  accentColor: string;
  address: string;
  phone: string;
  hours: string;
  cuisine: string;
  rating: number;
  reviewCount: number;
}

export interface Restaurant {
  id: string;
  slug: string;
  city: string;
  scans: number;
  branding: RestaurantBranding;
  categories: MenuCategory[];
  items: MenuItem[];
  qrCodeUrl?: string;
  status: RestaurantStatus;
  plan: RestaurantPlan;
  createdAt: string;
  ownerId?: string;
}

export interface PlatformSettings {
  platformName: string;
  supportEmail: string;
  whatsappNumber: string;
  whatsappMessage: string;
  defaultPrimaryColor: string;
  defaultAccentColor: string;
  qrStyle: QrStyle;
  notifications: {
    newSignups: boolean;
    supportRequests: boolean;
  };
  restaurantDefaults: {
    plan: RestaurantPlan;
    status: RestaurantStatus;
  };
}

export interface PlatformState {
  restaurants: Restaurant[];
  selectedRestaurantId: string;
  ownerRestaurantSlug: string;
  settings: PlatformSettings;
}

export interface RestaurantFormInput {
  name: string;
  slug: string;
  city: string;
  plan: RestaurantPlan;
  status: RestaurantStatus;
  logo: string;
  coverImage: string;
}

export interface MenuItemFormInput {
  name: string;
  description: string;
  hasVariants: boolean;
  price: number;
  variants: MenuItemVariantInput[];
  categoryId: string;
  image: string;
  diet: DietType;
  soldOut: boolean;
  hidden: boolean;
  popular: boolean;
  spicy: boolean;
  chefSpecial: boolean;
}

export interface CategoryFormInput {
  name: string;
  icon: string;
  description?: string;
}

export interface AdminStats {
  totalRestaurants: number;
  activeMenus: number;
  totalScans: number;
  revenue: number;
  growth: number;
}
