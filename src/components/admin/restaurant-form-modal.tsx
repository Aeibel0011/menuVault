"use client";

import { useEffect, useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormField, SelectInput } from "./form-field";
import { ImageUploadField } from "@/components/ui/image-upload-field";
import type { Restaurant, RestaurantFormInput } from "@/types";
import { restaurantToFormInput } from "@/lib/platform/restaurant-crud";
import { slugify } from "@/lib/platform/ids";
import { usePlatform } from "@/hooks/use-platform";

const EMPTY_FORM: RestaurantFormInput = {
  name: "",
  slug: "",
  city: "",
  plan: "premium",
  status: "active",
  logo: "",
  coverImage: "",
};

interface RestaurantFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  restaurant?: Restaurant | null;
}

export function RestaurantFormModal({
  open,
  onOpenChange,
  restaurant,
}: RestaurantFormModalProps) {
  const { createRestaurant, updateRestaurant, settings } = usePlatform();
  const isEdit = Boolean(restaurant);
  const [form, setForm] = useState<RestaurantFormInput>(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(
        restaurant
          ? restaurantToFormInput(restaurant)
          : {
              ...EMPTY_FORM,
              plan: settings.restaurantDefaults.plan,
              status: settings.restaurantDefaults.status,
            }
      );
      setError(null);
      setSlugTouched(false);
    }
  }, [open, restaurant, settings.restaurantDefaults]);

  const set = <K extends keyof RestaurantFormInput>(
    key: K,
    value: RestaurantFormInput[K]
  ) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "name" && !slugTouched) {
        next.slug = slugify(String(value));
      }
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.city.trim()) {
      setError("Name and city are required.");
      return;
    }
    const payload = {
      ...form,
      slug: slugify(form.slug || form.name),
    };
    const result = isEdit && restaurant
      ? updateRestaurant(restaurant.id, payload)
      : createRestaurant(payload);
    if (!result.ok) {
      setError(result.error ?? "Could not save restaurant.");
      return;
    }
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Edit Restaurant" : "Add Restaurant"}
      description={
        isEdit
          ? "Update restaurant details, branding images, and plan."
          : "Create a new restaurant with menu route and branding."
      }
      className="max-w-md max-h-[90vh] overflow-y-auto"
    >
      <form onSubmit={handleSubmit} className="p-6 pt-10">
        <h2
          aria-hidden="true"
          className="font-display text-xl font-bold text-white"
        >
          {isEdit ? "Edit Restaurant" : "Add Restaurant"}
        </h2>
        <p className="mt-1 text-sm text-zinc-500">
          Creates a live menu route at /menu/your-slug
        </p>

        <div className="mt-6 space-y-4">
          <FormField label="Restaurant Name">
            <Input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Maison Aurum"
            />
          </FormField>
          <FormField label="URL Slug" hint="/menu/[slug]">
            <Input
              value={form.slug}
              onChange={(e) => {
                setSlugTouched(true);
                set("slug", e.target.value);
              }}
              placeholder="maison-aurum"
            />
          </FormField>
          <FormField label="City">
            <Input
              value={form.city}
              onChange={(e) => set("city", e.target.value)}
              placeholder="Mumbai"
            />
          </FormField>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Plan">
              <SelectInput
                value={form.plan}
                onChange={(e) =>
                  set("plan", e.target.value as RestaurantFormInput["plan"])
                }
              >
                <option value="starter">Starter</option>
                <option value="premium">Premium</option>
                <option value="enterprise">Enterprise</option>
              </SelectInput>
            </FormField>
            <FormField label="Status">
              <SelectInput
                value={form.status}
                onChange={(e) =>
                  set("status", e.target.value as RestaurantFormInput["status"])
                }
              >
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="inactive">Inactive</option>
              </SelectInput>
            </FormField>
          </div>
          <ImageUploadField
            label="Logo"
            value={form.logo}
            onChange={(url) => set("logo", url)}
            aspect="square"
            uploadOptions={{
              storagePath: `restaurants/${form.slug || "new"}/logo.jpg`,
            }}
          />
          <ImageUploadField
            label="Cover Image"
            value={form.coverImage}
            onChange={(url) => set("coverImage", url)}
            aspect="banner"
            uploadOptions={{
              storagePath: `restaurants/${form.slug || "new"}/cover.jpg`,
            }}
          />
        </div>

        {error && (
          <p className="mt-4 text-sm text-red-400">{error}</p>
        )}

        <div className="mt-6 flex gap-3">
          <Button
            type="button"
            variant="secondary"
            className="flex-1"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="submit" variant="admin" className="flex-1">
            {isEdit ? "Save Changes" : "Create Restaurant"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
