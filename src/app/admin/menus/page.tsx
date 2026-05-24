"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, ExternalLink, FolderPlus, Pencil, Trash2 } from "lucide-react";
import { usePlatform } from "@/hooks/use-platform";
import { RestaurantSelector } from "@/components/admin/restaurant-selector";
import { MenuItemAdminCard } from "@/components/admin/menu-item-admin-card";
import { MenuItemFormModal } from "@/components/admin/menu-item-form-modal";
import { CategoryFormModal } from "@/components/admin/category-form-modal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ROUTES } from "@/constants/routes";
import type { MenuItem, MenuCategory } from "@/types";

export default function AdminMenusPage() {
  const {
    selectedRestaurant,
    deleteMenuItem,
    patchMenuItemFields,
    deleteCategory,
  } = usePlatform();

  const [itemModal, setItemModal] = useState(false);
  const [categoryModal, setCategoryModal] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [editingCategory, setEditingCategory] = useState<MenuCategory | null>(
    null
  );
  const [filterCategory, setFilterCategory] = useState<string>("all");

  if (!selectedRestaurant) {
    return (
      <p className="text-zinc-500">Add a restaurant to manage menus.</p>
    );
  }

  const restaurant = selectedRestaurant;
  const items =
    filterCategory === "all"
      ? restaurant.items
      : restaurant.items.filter((i) => i.categoryId === filterCategory);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">
            Menu Management
          </h1>
          <p className="mt-1 text-zinc-500">
            {restaurant.branding.name} — {restaurant.items.length} items ·{" "}
            {restaurant.categories.length} categories
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <RestaurantSelector className="min-w-[220px]" />
          <Link href={ROUTES.menu(restaurant.slug)} target="_blank">
            <Button variant="admin">
              <ExternalLink className="h-4 w-4" />
              Live Preview
            </Button>
          </Link>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <Button
          variant="admin"
          size="sm"
          onClick={() => {
            setEditingItem(null);
            setItemModal(true);
          }}
        >
          <Plus className="h-4 w-4" />
          Add Item
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            setEditingCategory(null);
            setCategoryModal(true);
          }}
        >
          <FolderPlus className="h-4 w-4" />
          Add Category
        </Button>
      </div>

      <div className="mb-6 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-zinc-500">
          Categories
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterCategory("all")}
            className={`rounded-full px-3 py-1.5 text-sm ${
              filterCategory === "all"
                ? "bg-violet-600 text-white"
                : "bg-zinc-800 text-zinc-400"
            }`}
          >
            All
          </button>
          {restaurant.categories.map((cat) => (
            <div
              key={cat.id}
              className={`flex items-center gap-1 rounded-full pl-3 pr-1 py-1 text-sm ${
                filterCategory === cat.id
                  ? "bg-violet-600 text-white"
                  : "bg-zinc-800 text-zinc-400"
              }`}
            >
              <button
                type="button"
                onClick={() => setFilterCategory(cat.id)}
                className="flex items-center gap-1"
              >
                {cat.icon} {cat.name}
                <Badge variant="outline" className="ml-1 border-0 opacity-80">
                  {restaurant.items.filter((i) => i.categoryId === cat.id).length}
                </Badge>
              </button>
              <button
                type="button"
                className="rounded-full p-1 hover:bg-white/10"
                onClick={() => {
                  setEditingCategory(cat);
                  setCategoryModal(true);
                }}
                aria-label="Edit category"
              >
                <Pencil className="h-3 w-3" />
              </button>
              <button
                type="button"
                className="rounded-full p-1 hover:bg-red-500/20 text-red-400"
                onClick={() => {
                  if (
                    window.confirm(
                      `Delete "${cat.name}" and all its menu items?`
                    )
                  ) {
                    deleteCategory(restaurant.id, cat.id);
                    if (filterCategory === cat.id) setFilterCategory("all");
                  }
                }}
                aria-label="Delete category"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-700 py-16 text-center text-zinc-500">
          No items in this category. Add your first menu item.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <MenuItemAdminCard
              key={item.id}
              item={item}
              onEdit={() => {
                setEditingItem(item);
                setItemModal(true);
              }}
              onDelete={() => {
                if (window.confirm(`Remove "${item.name}"?`)) {
                  deleteMenuItem(restaurant.id, item.id);
                }
              }}
              onToggleSoldOut={() =>
                patchMenuItemFields(restaurant.id, item.id, {
                  soldOut: !item.soldOut,
                })
              }
              onToggleHidden={() =>
                patchMenuItemFields(restaurant.id, item.id, {
                  hidden: !item.hidden,
                })
              }
            />
          ))}
        </div>
      )}

      <MenuItemFormModal
        open={itemModal}
        onOpenChange={setItemModal}
        restaurant={restaurant}
        item={editingItem}
      />
      <CategoryFormModal
        open={categoryModal}
        onOpenChange={setCategoryModal}
        restaurant={restaurant}
        category={editingCategory}
      />
    </div>
  );
}
