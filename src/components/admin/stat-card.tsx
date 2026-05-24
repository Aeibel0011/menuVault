"use client";

import { motion } from "framer-motion";
import { type LucideIcon, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  trend?: number;
  prefix?: string;
  suffix?: string;
  index?: number;
  color?: "violet" | "emerald" | "amber" | "blue";
}

const colorMap = {
  violet: "from-violet-500/20 to-violet-600/5 text-violet-400",
  emerald: "from-emerald-500/20 to-emerald-600/5 text-emerald-400",
  amber: "from-amber-500/20 to-amber-600/5 text-amber-400",
  blue: "from-blue-500/20 to-blue-600/5 text-blue-400",
};

export function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  prefix = "",
  suffix = "",
  index = 0,
  color = "violet",
}: StatCardProps) {
  const displayValue =
    typeof value === "number" ? formatNumber(value) : value;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
    >
      <Card className="overflow-hidden border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 transition-colors">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-zinc-500">{title}</p>
              <p className="mt-2 font-display text-3xl font-bold text-white">
                {prefix}
                {displayValue}
                {suffix}
              </p>
              {trend !== undefined && (
                <div className="mt-2 flex items-center gap-1 text-sm text-emerald-400">
                  <TrendingUp className="h-4 w-4" />
                  +{trend}% this month
                </div>
              )}
            </div>
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br",
                colorMap[color]
              )}
            >
              <Icon className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
