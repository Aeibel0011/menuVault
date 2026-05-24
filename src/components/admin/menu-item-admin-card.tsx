"use client";

import { SafeImage } from "@/components/ui/safe-image";
import { Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import type { MenuItem } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { itemHasVariants, getDisplayPrice } from "@/lib/menu/variants";

interface MenuItemAdminCardProps {
  item: MenuItem;
  onEdit: () => void;
  onDelete: () => void;
  onToggleSoldOut: () => void;
  onToggleHidden: () => void;
}

export function MenuItemAdminCard({
  item,
  onEdit,
  onDelete,
  onToggleSoldOut,
  onToggleHidden,
}: MenuItemAdminCardProps) {
  const hasVariants = itemHasVariants(item);

  return (
    <Card className="overflow-hidden border-zinc-800">
      <div className="relative aspect-video">
        <SafeImage
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes="300px"
        />
        {item.hidden && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60">
            <Badge variant="outline">Hidden</Badge>
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium text-white">{item.name}</h3>
          <span className="shrink-0 text-amber-400">
            {hasVariants ? (
              <>From {formatPrice(getDisplayPrice(item))}</>
            ) : (
              formatPrice(item.price)
            )}
          </span>
        </div>
        {hasVariants && item.variants && (
          <div className="mt-2 space-y-1">
            {item.variants.map((v) => (
              <div
                key={v.id}
                className="flex justify-between text-xs text-zinc-500"
              >
                <span>{v.label}</span>
                <span>{formatPrice(v.price)}</span>
              </div>
            ))}
          </div>
        )}
        <p className="mt-2 text-xs text-zinc-500 line-clamp-2">
          {item.description}
        </p>
        <div className="mt-2 flex flex-wrap gap-1">
          <Badge variant={item.diet === "veg" ? "veg" : "non-veg"}>
            {item.diet}
          </Badge>
          {hasVariants && <Badge variant="outline">Variants</Badge>}
          {item.soldOut && <Badge variant="soldOut">Sold Out</Badge>}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button variant="ghost" size="sm" onClick={onEdit}>
            <Pencil className="h-3.5 w-3.5" />
            Edit
          </Button>
          <Button variant="ghost" size="sm" onClick={onToggleSoldOut}>
            {item.soldOut ? "Available" : "Sold Out"}
          </Button>
          <Button variant="ghost" size="sm" onClick={onToggleHidden}>
            {item.hidden ? (
              <>
                <Eye className="h-3.5 w-3.5" /> Show
              </>
            ) : (
              <>
                <EyeOff className="h-3.5 w-3.5" /> Hide
              </>
            )}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-red-400 hover:text-red-300"
            onClick={onDelete}
          >
            <Trash2 className="h-3.5 w-3.5" />
            Remove
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
