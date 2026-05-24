"use client";

import { MenuExperience } from "@/components/menu/menu-experience";
import { usePlatform } from "@/hooks/use-platform";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface MenuPageClientProps {
  slug: string;
}

export function MenuPageClient({ slug }: MenuPageClientProps) {
  const { getRestaurantBySlug, hydrated } = usePlatform();
  const restaurant = getRestaurantBySlug(slug);

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0f]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-amber-500 border-t-transparent" />
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0f] px-6 text-center">
        <h1 className="font-display text-2xl font-bold text-white">
          Restaurant not found
        </h1>
        <p className="mt-2 text-zinc-500">
          No menu exists for <span className="text-amber-400">/{slug}</span>
        </p>
        <Link href="/" className="mt-6">
          <Button>Back to Home</Button>
        </Link>
      </div>
    );
  }

  return <MenuExperience restaurant={restaurant} />;
}
