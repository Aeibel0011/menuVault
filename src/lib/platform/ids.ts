export function generateId(prefix = "id"): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function isSlugUnique(
  slug: string,
  restaurants: { id: string; slug: string }[],
  excludeId?: string
): boolean {
  return !restaurants.some(
    (r) => r.slug === slug && r.id !== excludeId
  );
}
