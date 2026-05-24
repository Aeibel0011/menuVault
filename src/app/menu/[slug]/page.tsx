import { MenuPageClient } from "@/components/menu/menu-page-client";
import { createSeedPlatformState } from "@/data/seed-platform";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const restaurant = createSeedPlatformState().restaurants.find(
    (r) => r.slug === slug
  );
  return {
    title: restaurant
      ? `${restaurant.branding.name} — Digital Menu`
      : "Digital Menu",
    description: restaurant?.branding.tagline ?? "Premium digital menu",
  };
}

export default async function MenuPage({ params }: PageProps) {
  const { slug } = await params;
  return <MenuPageClient slug={slug} />;
}
