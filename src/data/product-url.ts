import { toSlug } from "./slug";

const base = import.meta.env.BASE_URL;

export function productHref(slug: string): string {
  return `${base}produkt/${slug}.html`;
}

export function manufacturerHref(slug: string): string {
  return `${base}producent/${slug}.html`;
}

export function homeHref(): string {
  return base;
}

/** Link do karty produktu po nazwie (jak na stronie głównej). */
export function productHrefByName(name: string, slug?: string): string {
  return productHref(slug ?? toSlug(name));
}