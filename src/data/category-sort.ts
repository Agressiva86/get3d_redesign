import type { ProductRecord } from "./products";

export type CategorySortKey =
  | "default"
  | "name-asc"
  | "name-desc"
  | "price-asc"
  | "price-desc"
  | "newest";

export const categorySortOptions: { value: CategorySortKey; label: string }[] = [
  { value: "default", label: "Trafność" },
  { value: "name-asc", label: "Nazwa: A do Z" },
  { value: "name-desc", label: "Nazwa: Z do A" },
  { value: "price-asc", label: "Cena: od najniższej" },
  { value: "price-desc", label: "Cena: od najwyższej" },
  { value: "newest", label: "Nowości" },
];

function availabilityTier(p: ProductRecord): number {
  return p.inStock ? 0 : 1;
}

function compareInTier(a: ProductRecord, b: ProductRecord, sort: CategorySortKey): number {
  switch (sort) {
    case "name-asc":
      return a.name.localeCompare(b.name, "pl");
    case "name-desc":
      return b.name.localeCompare(a.name, "pl");
    case "price-asc":
      return a.priceAmount - b.priceAmount;
    case "price-desc":
      return b.priceAmount - a.priceAmount;
    case "newest":
      return (b.listingPriority ?? 0) - (a.listingPriority ?? 0);
    case "default":
    default:
      return (
        (b.listingPriority ?? 0) - (a.listingPriority ?? 0) ||
        a.name.localeCompare(b.name, "pl")
      );
  }
}

/** Dostępne na górze; oczekujące na dostawę na dole. */
export function sortCategoryProducts(
  items: ProductRecord[],
  sort: CategorySortKey = "default",
): ProductRecord[] {
  return [...items].sort((a, b) => {
    const tierDiff = availabilityTier(a) - availabilityTier(b);
    if (tierDiff !== 0) return tierDiff;
    return compareInTier(a, b, sort);
  });
}