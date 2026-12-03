import { productHref } from "./product-url";
import type { ProductRecord } from "./products";
import { bestselleryDrukarki } from "./products";

/** Wspólny model karty głównej (home, menu, hero, bestsellery, producent). */
export type MainCardProduct = {
  href: string;
  img: string;
  alt: string;
  name: string;
  badges: string[];
  price: string;
  from?: boolean;
  save?: string;
  low?: string;
  variants?: string;
  buy?: { id: string; name: string; price: string };
  inStock?: boolean;
  stockLabel?: string;
  expectedShipDisplay?: string;
};

export type MakerCardProduct = {
  href: string;
  img: string;
  alt?: string;
  name: string;
  price: string;
  from?: boolean;
  save?: string;
  low?: string;
};

type HomepageCard = (typeof bestselleryDrukarki)[number];

export function mainCardFromRecord(product: ProductRecord): MainCardProduct {
  return {
    href: productHref(product.slug),
    img: product.img,
    alt: product.alt,
    name: product.name,
    badges: product.badges,
    price: product.priceDisplay,
    from: product.priceFrom,
    save: product.saveDisplay,
    low: product.lowestDisplay,
    variants:
      product.type === "variable" && product.variants?.length
        ? `${product.variants.length} warianty`
        : undefined,
    buy: product.buy
      ? { id: product.buy.id, name: product.buy.name, price: product.buy.price }
      : undefined,
    inStock: product.inStock,
    stockLabel: product.stockLabel,
    expectedShipDisplay: product.expectedShipDisplay,
  };
}

export function mainCardFromHomepage(card: HomepageCard): MainCardProduct {
  return {
    href: card.href,
    img: card.img,
    alt: card.alt,
    name: card.name,
    badges: card.badges,
    price: card.price,
    from: card.from,
    save: card.save,
    low: card.low,
    variants: card.variants,
    buy: card.buy,
    inStock: card.inStock,
    stockLabel: card.stockLabel,
    expectedShipDisplay: card.expectedShipDisplay,
  };
}

/** Slider w Hero i sekcji Bambu Lab (bez A2L z Oferty dnia). */
export const heroSliderProducts: MainCardProduct[] = bestselleryDrukarki.slice(1, 6).map(mainCardFromHomepage);

/** Karta promocyjna w mega-menu desktop (Drukarki / Formierki / Materiały / Akcesoria). */
export const menuFeaturedProduct: MainCardProduct = {
  ...mainCardFromHomepage(bestselleryDrukarki[1]),
  variants: "3 warianty",
};