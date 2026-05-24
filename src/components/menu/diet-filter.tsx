"use client";

import { cn } from "@/lib/utils";

interface DietFilterProps {
  value: "all" | "veg" | "non-veg";
  onChange: (value: "all" | "veg" | "non-veg") => void;
}

export function DietFilter({ value, onChange }: DietFilterProps) {
  const options = [
    { id: "all" as const, label: "All" },
    { id: "veg" as const, label: "🟢 Veg" },
    { id: "non-veg" as const, label: "🔴 Non-Veg" },
  ];

  return (
    <div className="flex gap-2">
      {options.map((opt) => (
        <button
          key={opt.id}
          onClick={() => onChange(opt.id)}
          className={cn(
            "rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
            value === opt.id
              ? "bg-white/15 text-white"
              : "text-zinc-500 hover:text-zinc-300"
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
