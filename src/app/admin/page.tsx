"use client";

import { Store, Scan, IndianRupee, Users } from "lucide-react";
import { StatCard } from "@/components/admin/stat-card";
import { AnalyticsChart } from "@/components/admin/analytics-chart";
import {
  DataTable,
  StatusBadge,
  PlanBadge,
} from "@/components/admin/data-table";
import { chartData } from "@/data/seed-platform";
import { formatNumber } from "@/lib/utils";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { Button } from "@/components/ui/button";
import { usePlatform } from "@/hooks/use-platform";

export default function AdminDashboardPage() {
  const { stats, restaurants, ownerRestaurant } = usePlatform();

  const tableRows = restaurants.map((r) => ({
    id: r.id,
    name: r.branding.name,
    slug: r.slug,
    city: r.city,
    plan: r.plan,
    status: r.status,
    scans: r.scans,
    items: r.items.length,
  }));

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">
            Dashboard
          </h1>
          <p className="mt-1 text-zinc-500">
            Live platform overview from connected restaurant data
          </p>
        </div>
        {ownerRestaurant && (
          <Link href={ROUTES.menu(ownerRestaurant.slug)} target="_blank">
            <Button variant="admin">Preview Active Demo</Button>
          </Link>
        )}
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Restaurants"
          value={stats.totalRestaurants}
          icon={Store}
          trend={stats.growth}
          index={0}
          color="violet"
        />
        <StatCard
          title="Active Menus"
          value={stats.activeMenus}
          icon={Users}
          index={1}
          color="emerald"
        />
        <StatCard
          title="Total QR Scans"
          value={stats.totalScans}
          icon={Scan}
          index={2}
          color="amber"
        />
        <StatCard
          title="Est. MRR"
          value={stats.revenue}
          icon={IndianRupee}
          prefix="₹"
          trend={18.2}
          index={3}
          color="blue"
        />
      </div>

      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <AnalyticsChart data={chartData} />
        <AnalyticsChart
          data={chartData}
          title="Revenue Trend"
          dataKey="revenue"
        />
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Your Restaurants</h2>
          <Link href={ROUTES.admin.restaurants}>
            <Button variant="ghost" size="sm">
              Manage all
            </Button>
          </Link>
        </div>
        <DataTable
          columns={[
            {
              key: "name",
              header: "Restaurant",
              render: (row) => (
                <div>
                  <p className="font-medium text-white">{row.name}</p>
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
              key: "scans",
              header: "Scans",
              render: (row) => formatNumber(row.scans),
            },
          ]}
          data={tableRows}
        />
      </div>
    </div>
  );
}
