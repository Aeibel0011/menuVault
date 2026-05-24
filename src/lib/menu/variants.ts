import type { MenuItem, MenuItemVariant, MenuItemFormInput } from "@/types";
import { generateId } from "@/lib/platform/ids";

export function normalizeMenuItem(item: MenuItem): MenuItem {
  const hasVariants = Boolean(
    item.hasVariants && item.variants && item.variants.length > 0
  );

  if (!hasVariants) {
    return {
      ...item,
      hasVariants: false,
      variants: undefined,
      price: item.price ?? 0,
    };
  }

  const variants = item.variants!.map((v) => ({
    id: v.id || generateId("var"),
    label: v.label,
    price: v.price,
  }));

  return {
    ...item,
    hasVariants: true,
    variants,
    price: getMinVariantPrice(variants),
  };
}

export function getMinVariantPrice(variants: MenuItemVariant[]): number {
  if (!variants.length) return 0;
  return Math.min(...variants.map((v) => v.price));
}

export function itemHasVariants(item: MenuItem): boolean {
  return Boolean(item.hasVariants && item.variants && item.variants.length > 0);
}

export function getDisplayPrice(item: MenuItem): number {
  if (itemHasVariants(item)) {
    return getMinVariantPrice(item.variants!);
  }
  return item.price;
}

export function getDisplayPriceLabel(item: MenuItem): string {
  const price = getDisplayPrice(item);
  if (itemHasVariants(item)) {
    return `From ${formatPriceInternal(price)}`;
  }
  return formatPriceInternal(price);
}

function formatPriceInternal(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildVariantsFromFormInput(
  variants: MenuItemFormInput["variants"],
  existing?: MenuItemVariant[]
): MenuItemVariant[] {
  return variants
    .filter((v) => v.label.trim())
    .map((v, index) => ({
      id:
        v.id ??
        existing?.[index]?.id ??
        generateId("var"),
      label: v.label.trim(),
      price: Math.max(0, v.price),
    }));
}

export function syncItemPriceFromVariants(item: MenuItem): MenuItem {
  if (!itemHasVariants(item)) return item;
  return {
    ...item,
    price: getMinVariantPrice(item.variants!),
  };
}

export function createEmptyVariantInput(): MenuItemFormInput["variants"][0] {
  return { label: "", price: 0 };
}
