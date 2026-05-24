"use client";

import { AnalyticsChart } from "@/components/admin/analytics-chart";
import { StatCard } from "@/components/admin/stat-card";
import { chartData } from "@/data/seed-platform";
import { BarChart3, Scan, TrendingUp, Users } from "lucide-react";

export default function AdminAnalyticsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-white">
          Analytics
        </h1>
        <p className="mt-1 text-zinc-500">
          Platform performance & growth metrics
        </p>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Avg. Scans / Restaurant"
          value={2242}
          icon={Scan}
          trend={12.5}
          color="violet"
        />
        <StatCard
          title="Conversion Rate"
          value="68%"
          icon={TrendingUp}
          trend={4.2}
          color="emerald"
        />
        <StatCard
          title="Active Users"
          value={8940}
          icon={Users}
          trend={15.8}
          color="amber"
        />
        <StatCard
          title="Engagement Score"
          value={92}
          icon={BarChart3}
          suffix="/100"
          color="blue"
        />
      </div>

      <div className="grid gap-6">
        <AnalyticsChart data={chartData} title="Monthly QR Scans" />
        <AnalyticsChart
          data={chartData}
          title="Monthly Revenue (₹)"
          dataKey="revenue"
        />
      </div>
    </div>
  );
}
