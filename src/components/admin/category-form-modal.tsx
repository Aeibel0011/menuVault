"use client";

import { useEffect, useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormField } from "./form-field";
import type { MenuCategory, CategoryFormInput, Restaurant } from "@/types";
import { usePlatform } from "@/hooks/use-platform";

const EMPTY: CategoryFormInput = {
  name: "",
  icon: "🍽️",
  description: "",
};

interface CategoryFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  restaurant: Restaurant;
  category?: MenuCategory | null;
}

export function CategoryFormModal({
  open,
  onOpenChange,
  restaurant,
  category,
}: CategoryFormModalProps) {
  const { createCategory, updateCategory } = usePlatform();
  const isEdit = Boolean(category);
  const [form, setForm] = useState<CategoryFormInput>(EMPTY);

  useEffect(() => {
    if (open) {
      setForm(
        category
          ? {
              name: category.name,
              icon: category.icon,
              description: category.description ?? "",
            }
          : EMPTY
      );
    }
  }, [open, category]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (isEdit && category) {
      updateCategory(restaurant.id, category.id, form);
    } else {
      createCategory(restaurant.id, form);
    }
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Edit Category" : "Add Category"}
      description="Organize menu items with category name and icon."
      className="max-w-sm"
    >
      <form onSubmit={handleSubmit} className="p-6 pt-10">
        <h2
          aria-hidden="true"
          className="font-display text-xl font-bold text-white"
        >
          {isEdit ? "Edit Category" : "Add Category"}
        </h2>
        <div className="mt-6 space-y-4">
          <FormField label="Name">
            <Input
              value={form.name}
              onChange={(e) =>
                setForm((p) => ({ ...p, name: e.target.value }))
              }
            />
          </FormField>
          <FormField label="Icon (emoji)">
            <Input
              value={form.icon}
              onChange={(e) =>
                setForm((p) => ({ ...p, icon: e.target.value }))
              }
              maxLength={4}
            />
          </FormField>
          <FormField label="Description">
            <Input
              value={form.description}
              onChange={(e) =>
                setForm((p) => ({ ...p, description: e.target.value }))
              }
            />
          </FormField>
        </div>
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
            Save
          </Button>
        </div>
      </form>
    </Modal>
  );
}
