"use client";

import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { MenuItemVariantInput } from "@/types";
import { createEmptyVariantInput } from "@/lib/menu/variants";

interface VariantEditorProps {
  variants: MenuItemVariantInput[];
  onChange: (variants: MenuItemVariantInput[]) => void;
}

export function VariantEditor({ variants, onChange }: VariantEditorProps) {
  const update = (index: number, patch: Partial<MenuItemVariantInput>) => {
    onChange(
      variants.map((v, i) => (i === index ? { ...v, ...patch } : v))
    );
  };

  const remove = (index: number) => {
    onChange(variants.filter((_, i) => i !== index));
  };

  const move = (index: number, direction: -1 | 1) => {
    const next = index + direction;
    if (next < 0 || next >= variants.length) return;
    const copy = [...variants];
    [copy[index], copy[next]] = [copy[next], copy[index]];
    onChange(copy);
  };

  const add = () => {
    onChange([...variants, createEmptyVariantInput()]);
  };

  return (
    <div className="space-y-3 rounded-xl border border-violet-500/20 bg-violet-500/5 p-4">
      <p className="text-sm font-medium text-violet-300">Serving sizes</p>
      {variants.length === 0 ? (
        <p className="text-xs text-zinc-500">
          Add at least one serving size with label and price.
        </p>
      ) : (
        variants.map((v, index) => (
          <div
            key={v.id ?? `new-${index}`}
            className="flex flex-col gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 p-3 sm:flex-row sm:items-end"
          >
            <div className="flex-1 space-y-2">
              <label className="text-xs text-zinc-500">Label</label>
              <Input
                value={v.label}
                onChange={(e) => update(index, { label: e.target.value })}
                placeholder="e.g. Half, Large, Family Pack"
              />
            </div>
            <div className="w-full space-y-2 sm:w-28">
              <label className="text-xs text-zinc-500">Price (₹)</label>
              <Input
                type="number"
                min={0}
                value={v.price}
                onChange={(e) =>
                  update(index, { price: Number(e.target.value) })
                }
              />
            </div>
            <div className="flex gap-1 sm:pb-0.5">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => move(index, -1)}
                disabled={index === 0}
                aria-label="Move up"
              >
                <ChevronUp className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => move(index, 1)}
                disabled={index === variants.length - 1}
                aria-label="Move down"
              >
                <ChevronDown className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="text-red-400"
                onClick={() => remove(index)}
                aria-label="Remove variant"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))
      )}
      <Button type="button" variant="secondary" size="sm" onClick={add}>
        <Plus className="h-4 w-4" />
        Add Variant
      </Button>
    </div>
  );
}
