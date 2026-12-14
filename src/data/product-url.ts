const base = import.meta.env.BASE_URL;

/** Główny szablon karty produktu — wszystkie linki z sekcji kierują tutaj. */
export const primaryProductSlug = "bambu-lab-a2l";

export function productHref(_slug?: string): string {
  return `${base}produkt/${primaryProductSlug}.html`;
}

export function manufacturerHref(slug: string): string {
  return `${base}producent/${slug}.html`;
}

export function categoryHref(slug: string): string {
  return `${base}kategoria/${slug}.html`;
}

export function homeHref(): string {
  return base;
}

/** Link do karty produktu po nazwie (jak na stronie głównej). */
export function productHrefByName(_name: string, _slug?: string): string {
  return productHref(primaryProductSlug);
}