export const ROUTES = {
  home: "/",
  menu: (slug: string) => `/menu/${slug}`,
  menuScan: (slug: string) => `/menu/${slug}/scan`,
  owner: {
    root: "/owner",
    menu: "/owner/menu",
    qr: "/owner/qr",
    support: "/owner/support",
  },
  admin: {
    root: "/admin",
    restaurants: "/admin/restaurants",
    analytics: "/admin/analytics",
    menus: "/admin/menus",
    branding: "/admin/branding",
    demo: "/admin/demo",
    settings: "/admin/settings",
  },
} as const;

export const DEMO_SLUG = "maison-aurum";
