"use client";

import { useEffect, useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormField, SelectInput } from "./form-field";
import { VariantEditor } from "./variant-editor";
import type { MenuItem, MenuItemFormInput, Restaurant } from "@/types";
import { menuItemToFormInput } from "@/lib/platform/menu-crud";
import { createEmptyVariantInput } from "@/lib/menu/variants";
import { usePlatform } from "@/hooks/use-platform";
import { ImageUploadField } from "@/components/ui/image-upload-field";

const EMPTY: MenuItemFormInput = {
  name: "",
  description: "",
  hasVariants: false,
  price: 0,
  variants: [],
  categoryId: "",
  image: "",
  diet: "veg",
  soldOut: false,
  hidden: false,
  popular: false,
  spicy: false,
  chefSpecial: false,
};

interface MenuItemFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  restaurant: Restaurant;
  item?: MenuItem | null;
}

export function MenuItemFormModal({
  open,
  onOpenChange,
  restaurant,
  item,
}: MenuItemFormModalProps) {
  const { createMenuItem, updateMenuItem } = usePlatform();
  const isEdit = Boolean(item);
  const [form, setForm] = useState<MenuItemFormInput>(EMPTY);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setForm(
        item
          ? menuItemToFormInput(item)
          : {
              ...EMPTY,
              categoryId: restaurant.categories[0]?.id ?? "",
              image:
                "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
            }
      );
      setError(null);
    }
  }, [open, item, restaurant.categories]);

  const set = <K extends keyof MenuItemFormInput>(
    key: K,
    value: MenuItemFormInput[K]
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  const toggleVariants = (enabled: boolean) => {
    setForm((prev) => ({
      ...prev,
      hasVariants: enabled,
      variants:
        enabled && prev.variants.length === 0
          ? [createEmptyVariantInput(), createEmptyVariantInput()]
          : prev.variants,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.categoryId) {
      setError("Name and category are required.");
      return;
    }
    if (form.hasVariants) {
      const valid = form.variants.filter((v) => v.label.trim());
      if (valid.length === 0) {
        setError("Add at least one serving size with a label and price.");
        return;
      }
    }
    if (isEdit && item) {
      updateMenuItem(restaurant.id, item.id, form);
    } else {
      createMenuItem(restaurant.id, form);
    }
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Edit Menu Item" : "Add Menu Item"}
      description="Manage dish details, pricing, serving sizes, and image."
      className="max-w-lg max-h-[90vh] overflow-y-auto"
    >
      <form onSubmit={handleSubmit} className="p-6 pt-10">
        <h2
          aria-hidden="true"
          className="font-display text-xl font-bold text-white"
        >
          {isEdit ? "Edit Menu Item" : "Add Menu Item"}
        </h2>

        <div className="mt-6 space-y-4">
          <FormField label="Name">
            <Input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
            />
          </FormField>
          <FormField label="Description">
            <textarea
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              rows={3}
              className="flex w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
            />
          </FormField>

          <label className="flex items-center justify-between rounded-xl border border-zinc-800 px-4 py-3">
            <div>
              <p className="text-sm font-medium text-white">
                Has multiple serving sizes?
              </p>
              <p className="text-xs text-zinc-500">
                Quarter/Half/Full, Small/Medium/Large, etc.
              </p>
            </div>
            <input
              type="checkbox"
              checked={form.hasVariants}
              onChange={(e) => toggleVariants(e.target.checked)}
              className="h-5 w-5 rounded"
            />
          </label>

          {form.hasVariants ? (
            <VariantEditor
              variants={form.variants}
              onChange={(variants) => set("variants", variants)}
            />
          ) : (
            <FormField label="Price (₹)">
              <Input
                type="number"
                min={0}
                value={form.price}
                onChange={(e) => set("price", Number(e.target.value))}
              />
            </FormField>
          )}

          <FormField label="Category">
            <SelectInput
              value={form.categoryId}
              onChange={(e) => set("categoryId", e.target.value)}
            >
              {restaurant.categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icon} {c.name}
                </option>
              ))}
            </SelectInput>
          </FormField>
          <ImageUploadField
            label="Food Image"
            value={form.image}
            onChange={(url) => set("image", url)}
            aspect="wide"
            uploadOptions={{
              storagePath: `restaurants/${restaurant.slug}/items/${form.name || "item"}.jpg`,
            }}
          />
          <FormField label="Diet">
            <SelectInput
              value={form.diet}
              onChange={(e) =>
                set("diet", e.target.value as MenuItemFormInput["diet"])
              }
            >
              <option value="veg">Vegetarian</option>
              <option value="non-veg">Non-Vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="egg">Contains Egg</option>
            </SelectInput>
          </FormField>
          <div className="grid grid-cols-2 gap-3">
            {(
              [
                ["soldOut", "Sold Out"],
                ["hidden", "Hidden"],
                ["popular", "Popular"],
                ["spicy", "Spicy"],
                ["chefSpecial", "Chef Special"],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="flex items-center gap-2 rounded-xl border border-zinc-800 px-3 py-2 text-sm text-zinc-300"
              >
                <input
                  type="checkbox"
                  checked={form[key]}
                  onChange={(e) => set(key, e.target.checked)}
                  className="h-4 w-4 rounded"
                />
                {label}
              </label>
            ))}
          </div>
        </div>

        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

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
            {isEdit ? "Save Item" : "Add Item"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
