"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ImageUploadField } from "@/components/ui/image-upload-field";
import { SafeImage } from "@/components/ui/safe-image";
import { Palette } from "lucide-react";
import { RestaurantSelector } from "@/components/admin/restaurant-selector";
import { usePlatform } from "@/hooks/use-platform";
import type { RestaurantBranding } from "@/types";

export default function AdminBrandingPage() {
  const { selectedRestaurant, updateBranding } = usePlatform();
  const [draft, setDraft] = useState<RestaurantBranding | null>(null);

  useEffect(() => {
    if (selectedRestaurant) {
      setDraft({ ...selectedRestaurant.branding });
    }
  }, [selectedRestaurant]);

  if (!selectedRestaurant || !draft) {
    return <p className="text-zinc-500">Select a restaurant to edit branding.</p>;
  }

  const save = () => {
    updateBranding(selectedRestaurant.id, draft);
  };

  const set = <K extends keyof RestaurantBranding>(
    key: K,
    value: RestaurantBranding[K]
  ) => setDraft((prev) => (prev ? { ...prev, [key]: value } : prev));

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">
            Branding Controls
          </h1>
          <p className="mt-1 text-zinc-500">
            Updates reflect on customer menu & owner dashboard
          </p>
        </div>
        <RestaurantSelector />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-zinc-800 overflow-hidden">
          <div className="relative h-48">
            {draft.coverImage ? (
              <SafeImage
                src={draft.coverImage}
                alt="Cover"
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-zinc-900 text-zinc-600">
                No cover image
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
          </div>
          <CardContent className="p-6 space-y-4">
            <div>
              <label className="text-sm text-zinc-500">Restaurant Name</label>
              <Input
                value={draft.name}
                onChange={(e) => set("name", e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm text-zinc-500">Tagline</label>
              <Input
                value={draft.tagline}
                onChange={(e) => set("tagline", e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm text-zinc-500">Address</label>
              <Input
                value={draft.address}
                onChange={(e) => set("address", e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm text-zinc-500">Phone</label>
              <Input
                value={draft.phone}
                onChange={(e) => set("phone", e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm text-zinc-500">Hours</label>
              <Input
                value={draft.hours}
                onChange={(e) => set("hours", e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm text-zinc-500">Cuisine</label>
              <Input
                value={draft.cuisine}
                onChange={(e) => set("cuisine", e.target.value)}
                className="mt-1"
              />
            </div>

            <ImageUploadField
              label="Cover Image"
              value={draft.coverImage}
              onChange={(url) => set("coverImage", url)}
              aspect="banner"
              uploadOptions={{
                storagePath: `restaurants/${selectedRestaurant.slug}/branding/cover.jpg`,
              }}
            />
            <ImageUploadField
              label="Logo"
              value={draft.logo}
              onChange={(url) => set("logo", url)}
              aspect="square"
              uploadOptions={{
                storagePath: `restaurants/${selectedRestaurant.slug}/branding/logo.jpg`,
              }}
            />

            <Button variant="admin" className="w-full" onClick={save}>
              Save Branding
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-zinc-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5 text-violet-400" />
                Brand Colors
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <div
                  className="h-12 w-12 rounded-xl border border-white/10"
                  style={{ backgroundColor: draft.primaryColor }}
                />
                <div className="flex-1">
                  <label className="text-sm text-zinc-500">Primary</label>
                  <Input
                    value={draft.primaryColor}
                    onChange={(e) => set("primaryColor", e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div
                  className="h-12 w-12 rounded-xl border border-white/10"
                  style={{ backgroundColor: draft.accentColor }}
                />
                <div className="flex-1">
                  <label className="text-sm text-zinc-500">Accent</label>
                  <Input
                    value={draft.accentColor}
                    onChange={(e) => set("accentColor", e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6"
          >
            <p className="text-sm text-zinc-500 mb-4">Live Preview</p>
            {draft.logo && (
              <div className="relative mb-4 h-16 w-16 overflow-hidden rounded-xl">
                <SafeImage
                  src={draft.logo}
                  alt="Logo"
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div
              className="rounded-xl bg-[#0a0a0f] p-4 border"
              style={{ borderColor: `${draft.primaryColor}40` }}
            >
              <h3
                className="font-display text-xl"
                style={{ color: draft.primaryColor }}
              >
                {draft.name}
              </h3>
              <p className="text-sm text-zinc-400">{draft.tagline}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
