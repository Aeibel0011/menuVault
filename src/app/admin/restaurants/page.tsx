"use client";

import { useState } from "react";
import { Plus, Search, Pencil, UtensilsCrossed, Trash2 } from "lucide-react";
import {
  DataTable,
  StatusBadge,
  PlanBadge,
} from "@/components/admin/data-table";
import { RestaurantFormModal } from "@/components/admin/restaurant-form-modal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatNumber } from "@/lib/utils";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { usePlatform } from "@/hooks/use-platform";
import type { Restaurant } from "@/types";

export default function AdminRestaurantsPage() {
  const router = useRouter();
  const {
    restaurants,
    deleteRestaurant,
    setSelectedRestaurantId,
  } = usePlatform();
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Restaurant | null>(null);

  const filtered = restaurants.filter(
    (r) =>
      r.branding.name.toLowerCase().includes(search.toLowerCase()) ||
      r.city.toLowerCase().includes(search.toLowerCase()) ||
      r.slug.includes(search.toLowerCase())
  );

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (r: Restaurant) => {
    setEditing(r);
    setModalOpen(true);
  };

  const manageMenu = (r: Restaurant) => {
    setSelectedRestaurantId(r.id);
    router.push(ROUTES.admin.menus);
  };

  const handleDelete = (r: Restaurant) => {
    if (
      window.confirm(
        `Delete "${r.branding.name}"? This removes all menu data.`
      )
    ) {
      deleteRestaurant(r.id);
    }
  };

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">
            Restaurants
          </h1>
          <p className="mt-1 text-zinc-500">
            {restaurants.length} connected accounts
          </p>
        </div>
        <Button variant="admin" onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Add Restaurant
        </Button>
      </div>

      <div className="mb-6 max-w-md">
        <Input
          icon={<Search className="h-4 w-4" />}
          placeholder="Search restaurants..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <DataTable
        data={filtered}
        emptyMessage="No restaurants found"
        columns={[
          {
            key: "name",
            header: "Restaurant",
            render: (row) => (
              <div>
                <p className="font-medium text-white">{row.branding.name}</p>
                <p className="text-xs text-zinc-500">/{row.slug}</p>
              </div>
            ),
          },
          { key: "city", header: "City" },
          {
            key: "plan",
            header: "Plan",
            render: (row) => <PlanBadge plan={row.plan} />,
          },
          {
            key: "status",
            header: "Status",
            render: (row) => <StatusBadge status={row.status} />,
          },
          {
            key: "items",
            header: "Items",
            render: (row) => row.items.length,
          },
          {
            key: "scans",
            header: "QR Scans",
            render: (row) => formatNumber(row.scans),
          },
          {
            key: "actions",
            header: "Actions",
            render: (row) => (
              <div className="flex flex-wrap gap-1">
                <Button variant="ghost" size="sm" onClick={() => openEdit(row)}>
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => manageMenu(row)}
                >
                  <UtensilsCrossed className="h-3.5 w-3.5" />
                  Menu
                </Button>
                <Link href={ROUTES.menu(row.slug)} target="_blank">
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-400"
                  onClick={() => handleDelete(row)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ),
          },
        ]}
      />

      <RestaurantFormModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        restaurant={editing}
      />
    </div>
  );
}
