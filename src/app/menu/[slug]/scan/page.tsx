"use client";

import { use } from "react";
import { QrScanExperience } from "@/components/menu/qr-scan-experience";
import { usePlatform } from "@/hooks/use-platform";
import { ROUTES } from "@/constants/routes";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ScanPage({ params }: PageProps) {
  const { slug } = use(params);
  const { getRestaurantBySlug, hydrated } = usePlatform();
  const restaurant = getRestaurantBySlug(slug);

  if (!hydrated || !restaurant) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0f]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-amber-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <QrScanExperience
      restaurantName={restaurant.branding.name}
      menuUrl={ROUTES.menu(slug)}
    />
  );
}
