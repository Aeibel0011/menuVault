"use client";

import { useState } from "react";
import { SafeImage } from "@/components/ui/safe-image";
import Link from "next/link";
import {
  Store,
  RefreshCw,
  ExternalLink,
  QrCode,
  Check,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { usePlatform } from "@/hooks/use-platform";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

export default function AdminDemoControlPage() {
  const {
    restaurants,
    ownerRestaurant,
    setOwnerRestaurantSlug,
    setSelectedRestaurantId,
    resetPlatformToSeed,
  } = usePlatform();
  const [qrSlug, setQrSlug] = useState(ownerRestaurant?.slug ?? "");

  const active = restaurants.find((r) => r.slug === ownerRestaurant?.slug);
  const menuUrl =
    typeof window !== "undefined" && qrSlug
      ? `${window.location.origin}${ROUTES.menu(qrSlug)}`
      : "";

  const selectForPitch = (slug: string, id: string) => {
    setOwnerRestaurantSlug(slug);
    setSelectedRestaurantId(id);
    setQrSlug(slug);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-white">
          Restaurant Demo Control Center
        </h1>
        <p className="mt-1 text-zinc-500">
          Switch showcase restaurants, preview menus, and reset for sales demos
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <Card className="border-zinc-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="h-5 w-5 text-violet-400" />
                Showcase Restaurant
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {restaurants.map((r) => {
                const isActive = r.slug === ownerRestaurant?.slug;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => selectForPitch(r.slug, r.id)}
                    className={cn(
                      "flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all",
                      isActive
                        ? "border-violet-500/50 bg-violet-500/10"
                        : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-700"
                    )}
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                      <SafeImage
                        src={r.branding.coverImage}
                        alt={r.branding.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-white">
                        {r.branding.name}
                      </p>
                      <p className="text-sm text-zinc-500">
                        {r.city} · {r.items.length} items · /{r.slug}
                      </p>
                    </div>
                    {isActive && (
                      <Check className="h-5 w-5 shrink-0 text-violet-400" />
                    )}
                  </button>
                );
              })}
            </CardContent>
          </Card>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="admin"
              onClick={() => {
                if (
                  window.confirm(
                    "Reset all restaurants and menus to default demo data?"
                  )
                ) {
                  resetPlatformToSeed();
                }
              }}
            >
              <RefreshCw className="h-4 w-4" />
              Reset Demo State
            </Button>
            {active && (
              <>
                <Link href={ROUTES.menu(active.slug)} target="_blank">
                  <Button variant="secondary">
                    <ExternalLink className="h-4 w-4" />
                    Preview Customer Menu
                  </Button>
                </Link>
                <Link href={ROUTES.menuScan(active.slug)} target="_blank">
                  <Button variant="secondary">
                    QR Scan Experience
                  </Button>
                </Link>
                <Link href={ROUTES.owner.root}>
                  <Button variant="ghost">Open Owner Dashboard</Button>
                </Link>
              </>
            )}
          </div>
        </div>

        <Card className="border-zinc-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="h-5 w-5 text-violet-400" />
              QR Preview
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            {active && menuUrl ? (
              <>
                <div className="rounded-2xl bg-white p-5">
                  <QRCodeSVG value={menuUrl} size={200} level="H" />
                </div>
                <p className="mt-4 text-center font-semibold text-white">
                  {active.branding.name}
                </p>
                <p className="mt-1 break-all text-center text-xs text-zinc-500">
                  {menuUrl}
                </p>
              </>
            ) : (
              <p className="py-12 text-center text-sm text-zinc-500">
                Select a restaurant to generate QR preview
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
