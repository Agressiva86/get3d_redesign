import type { ProductManufacturer, ProductRecord } from "./products";

export type CategoryFilterOption = {
  id: string;
  label: string;
  count?: number;
};

export type CategoryFilterGroup = {
  id: string;
  title: string;
  type: "checkbox" | "range";
  priority: "primary" | "more";
  searchable?: boolean;
  collapseAfter?: number;
  options?: CategoryFilterOption[];
  range?: { min: number; max: number; unit: string; key?: string };
};

export type ListingFilterMeta = {
  priceRange: string;
  stock: string;
  promo: string;
  sale: string;
  freeDelivery: string;
  tech: string;
  material: string;
  resin: string;
  comm: string[];
  multi: string;
  filament: string;
};

export type ListingRangeAttrs = {
  bedX?: string;
  bedY?: string;
  bedZ?: string;
  heads?: string;
  bedTemp?: string;
  nozzleTemp?: string;
};

type PrinterListingSpecs = {
  bedX?: number;
  bedY?: number;
  bedZ?: number;
  comm: string[];
  multiMaterial: boolean;
  heads?: number;
  bedTemp?: number;
  nozzleTemp?: number;
  filamentKit: "filament-none" | "filament-sample";
};

const commOpts: CategoryFilterOption[] = [
  { id: "comm-ethernet", label: "Ethernet" },
  { id: "comm-microsd", label: "Karta microSD" },
  { id: "comm-lan", label: "LAN" },
  { id: "comm-usb", label: "USB" },
  { id: "comm-wifi", label: "WiFi" },
];

const multiOpts: CategoryFilterOption[] = [
  { id: "multi-no", label: "Nie" },
  { id: "multi-yes", label: "Tak" },
];

const filamentOpts: CategoryFilterOption[] = [
  { id: "filament-none", label: "Nie" },
  { id: "filament-sample", label: "Próbka" },
];

const volumesBySlug: Record<string, [number, number, number]> = {
  "bambu-lab-a1-mini": [180, 180, 180],
  "bambu-lab-a1": [256, 256, 256],
  "bambu-lab-a1-combo": [256, 256, 256],
  "bambu-lab-a2l": [330, 320, 325],
  "bambu-lab-p1s": [256, 256, 256],
  "bambu-lab-p2s": [256, 256, 256],
  "bambu-lab-p2s-odnowiona": [256, 256, 256],
  "bambu-lab-x2d-combo": [256, 256, 260],
  "bambu-lab-x1e-combo": [256, 256, 256],
  "bambu-lab-h2d": [350, 320, 325],
  "bambu-lab-h2s": [340, 320, 340],
  "bambu-lab-h2c": [330, 320, 325],
  "bambu-lab-h3c": [330, 320, 325],
  "prusa-mk4s": [250, 210, 220],
  "prusa-core-one": [250, 220, 270],
  "prusa-xl": [360, 360, 360],
  "raise3d-pro3": [300, 300, 300],
  "raise3d-pro3-hs": [300, 300, 300],
  "raise3d-e3": [255, 255, 255],
  "ultimaker-s3": [230, 190, 200],
  "ultimaker-s5": [330, 240, 300],
  "ultimaker-factor-4": [330, 240, 300],
  "formlabs-form-4": [200, 125, 210],
  "formlabs-form-4l": [353, 196, 350],
  "formlabs-form-3plus": [145, 145, 185],
  "bigrep-one": [1005, 1005, 1005],
  "bigrep-studio": [500, 1000, 500],
  "eufymake-e1": [220, 220, 220],
  "minifactory-ignite": [330, 180, 180],
  "sinterit-lisa-x": [150, 200, 260],
  "desktop-metal-studio": [300, 200, 200],
};

function printerListingSpecs(product: ProductRecord): PrinterListingSpecs {
  const tags = product.listingFilterTags ?? {};
  const slug = product.slug;
  const name = `${product.name} ${slug}`.toLowerCase();
  const accessory = tags.tech === "tech-accessory" || /^bambu-lab-ams/.test(slug);

  if (accessory) {
    return {
      comm: ["comm-usb", "comm-wifi"],
      multiMaterial: true,
      filamentKit: "filament-none",
    };
  }

  const volume = volumesBySlug[slug] ?? [256, 256, 256];
  const dual =
    /h2d|h2c|xl|pro3|ultimaker|factor|s3|s5/i.test(name) && !/h2s|form/i.test(name);
  const heads = /h3c/.test(slug) ? 9 : /h2c/.test(slug) ? 7 : dual ? 2 : 1;
  const industrial = /bigrep|minifactory|desktop-metal|sinterit|x1e|factor/.test(slug);
  const comm = industrial
    ? ["comm-ethernet", "comm-lan", "comm-usb", "comm-wifi"]
    : ["comm-wifi", "comm-usb", "comm-microsd"];
  const bedTemp = /minifactory/.test(slug) ? 155 : /raise|factor/.test(slug) ? 120 : /formlabs/.test(slug) ? 80 : 100;
  const nozzleTemp = /minifactory/.test(slug) ? 500 : /raise|factor/.test(slug) ? 320 : /formlabs/.test(slug) ? 260 : 300;

  return {
    bedX: volume[0],
    bedY: volume[1],
    bedZ: volume[2],
    comm,
    multiMaterial: dual || /combo|ams|xl|h2|h3/.test(name),
    heads,
    bedTemp,
    nozzleTemp,
    filamentKit: /a1-mini|a1$|a1-combo/.test(slug) ? "filament-sample" : "filament-none",
  };
}

export function listingRangeAttrs(product: ProductRecord): ListingRangeAttrs {
  const spec = printerListingSpecs(product);
  const attrs: ListingRangeAttrs = {};
  if (spec.bedX != null) attrs.bedX = String(spec.bedX);
  if (spec.bedY != null) attrs.bedY = String(spec.bedY);
  if (spec.bedZ != null) attrs.bedZ = String(spec.bedZ);
  if (spec.heads != null) attrs.heads = String(spec.heads);
  if (spec.bedTemp != null) attrs.bedTemp = String(spec.bedTemp);
  if (spec.nozzleTemp != null) attrs.nozzleTemp = String(spec.nozzleTemp);
  return attrs;
}

function specExtent(
  products: ProductRecord[],
  key: keyof ListingRangeAttrs,
  fallback: { min: number; max: number },
): { min: number; max: number } {
  const vals = products
    .map((p) => listingRangeAttrs(p)[key])
    .filter((v): v is string => Boolean(v))
    .map(Number)
    .filter((n) => !Number.isNaN(n));
  if (!vals.length) return fallback;
  return { min: Math.min(...vals), max: Math.max(...vals) };
}

const availability: CategoryFilterOption[] = [
  { id: "stock-in", label: "Na stanie" },
  { id: "stock-preorder", label: "Oczekujemy na dostawę" },
];

const promos: CategoryFilterOption[] = [
  { id: "badge-promo", label: "Promocja" },
  { id: "badge-sale", label: "Wyprzedaż" },
  { id: "badge-free", label: "Darmowa dostawa" },
];

const techDrukarki: CategoryFilterOption[] = [
  { id: "tech-fdm", label: "FDM / FFF (filament)" },
  { id: "tech-resin", label: "Żywiczna (SLA / MSLA)" },
  { id: "tech-sls", label: "SLS (proszek)" },
  { id: "tech-accessory", label: "Akcesoria do druku" },
];

/** Producenci drukarek z oferty get3D (menu / get3d.pl). */
export const get3dPrinterBrands: ProductManufacturer[] = [
  { slug: "bambu-lab", name: "Bambu Lab" },
  { slug: "bigrep", name: "BigRep" },
  { slug: "desktop-metal", name: "Desktop Metal" },
  { slug: "eufymake", name: "eufyMake" },
  { slug: "formlabs", name: "Formlabs" },
  { slug: "minifactory", name: "miniFactory" },
  { slug: "prusa", name: "Prusa" },
  { slug: "raise3d", name: "Raise3D" },
  { slug: "sinterit", name: "Sinterit" },
  { slug: "ultimaker", name: "UltiMaker" },
];

function manufacturerOptions(manufacturers: ProductManufacturer[]): CategoryFilterOption[] {
  return manufacturers.map((m) => ({ id: `brand-${m.slug}`, label: m.name }));
}

function priceRangeId(amount: number): string {
  if (amount < 1000) return "price-0-1000";
  if (amount < 2000) return "price-1000-2000";
  if (amount < 5000) return "price-2000-5000";
  return "price-5000-plus";
}

export function listingFilterMeta(product: ProductRecord): ListingFilterMeta {
  const tags = product.listingFilterTags ?? {};
  const spec = printerListingSpecs(product);
  const tech = tags.tech ?? (product.category.slug === "drukarki-3d" ? "tech-fdm" : "");
  const onSale = Boolean(product.saveDisplay && Number(product.saveDisplay) >= 300);
  return {
    priceRange: priceRangeId(product.priceAmount),
    stock: product.inStock ? "stock-in" : "stock-preorder",
    promo: product.saveDisplay ? "badge-promo" : "",
    sale: onSale ? "badge-sale" : "",
    freeDelivery: product.priceAmount >= 250 || tags.freeDelivery ? "badge-free" : "",
    tech,
    material: tags.material ?? "",
    resin: tags.resin ?? "",
    comm: spec.comm,
    multi: spec.multiMaterial ? "multi-yes" : "multi-no",
    filament: spec.filamentKit,
  };
}

export function listingFilterDataset(meta: ListingFilterMeta, manufacturerSlug: string) {
  const tokens = [
    meta.priceRange,
    `brand-${manufacturerSlug}`,
    meta.stock,
    meta.promo,
    meta.sale,
    meta.freeDelivery,
    meta.tech,
    meta.material,
    meta.resin,
    meta.multi,
    meta.filament,
    ...meta.comm,
  ].filter(Boolean);

  return { filters: tokens.join(",") };
}

export function categoryPriceExtent(products: ProductRecord[]): { min: number; max: number } {
  if (!products.length) return { min: 0, max: 0 };
  const amounts = products.map((p) => p.priceAmount);
  return { min: Math.min(...amounts), max: Math.max(...amounts) };
}

function productTokens(product: ProductRecord): string[] {
  const meta = listingFilterMeta(product);
  return listingFilterDataset(meta, product.manufacturer.slug).filters.split(",");
}

function withCounts(
  options: CategoryFilterOption[],
  products: ProductRecord[],
  keepEmpty = false,
): CategoryFilterOption[] {
  const lists = products.map(productTokens);
  const counted = options.map((opt) => ({
    ...opt,
    count: lists.filter((tokens) => tokens.includes(opt.id)).length,
  }));
  return keepEmpty ? counted : counted.filter((opt) => (opt.count ?? 0) > 0);
}

/** Grupy filtrów jak w sklepie Botland. */
export function getCategoryFilterGroups(
  categorySlug: string,
  manufacturers: ProductManufacturer[],
  products: ProductRecord[],
): CategoryFilterGroup[] {
  const extent = categoryPriceExtent(products);
  const brandSource = categorySlug === "drukarki-3d" ? get3dPrinterBrands : manufacturers;
  const brandOpts = withCounts(manufacturerOptions(brandSource), products, categorySlug === "drukarki-3d");
  const stockOpts = withCounts(availability, products);
  const badgeOpts = withCounts(promos, products);

  const price: CategoryFilterGroup = {
    id: "price",
    title: "Cena",
    type: "range",
    priority: "primary",
    range: { min: extent.min, max: extent.max, unit: "zł", key: "price" },
  };

  const brand: CategoryFilterGroup | null = brandOpts.length
    ? {
        id: "brand",
        title: "Producent",
        type: "checkbox",
        priority: "primary",
        searchable: brandOpts.length > 8,
        collapseAfter: 8,
        options: brandOpts,
      }
    : null;

  const stock: CategoryFilterGroup = {
    id: "stock",
    title: "Dostępność",
    type: "checkbox",
    priority: "primary",
    options: stockOpts,
  };

  const offer: CategoryFilterGroup = {
    id: "badges",
    title: "Oferta",
    type: "checkbox",
    priority: "more",
    options: badgeOpts,
  };

  const groups: CategoryFilterGroup[] = [price, stock];
  if (brand) groups.push(brand);

  if (categorySlug === "drukarki-3d") {
    groups.push({
      id: "tech",
      title: "Technologia",
      type: "checkbox",
      priority: "primary",
      options: withCounts(techDrukarki, products),
    });

    const bedX = specExtent(products, "bedX", { min: 4, max: 800 });
    const bedY = specExtent(products, "bedY", { min: 37, max: 800 });
    const bedZ = specExtent(products, "bedZ", { min: 160, max: 1000 });
    const heads = specExtent(products, "heads", { min: 1, max: 9 });
    const bedTemp = specExtent(products, "bedTemp", { min: 80, max: 155 });
    const nozzleTemp = specExtent(products, "nozzleTemp", { min: 260, max: 500 });

    groups.push(
      {
        id: "bed-x",
        title: "Wymiary pola roboczego - oś X",
        type: "range",
        priority: "primary",
        range: { ...bedX, unit: "mm", key: "bedX" },
      },
      {
        id: "bed-y",
        title: "Wymiary pola roboczego - oś Y",
        type: "range",
        priority: "primary",
        range: { ...bedY, unit: "mm", key: "bedY" },
      },
      {
        id: "bed-z",
        title: "Wymiary pola roboczego - oś Z",
        type: "range",
        priority: "primary",
        range: { ...bedZ, unit: "mm", key: "bedZ" },
      },
      {
        id: "comm",
        title: "Komunikacja",
        type: "checkbox",
        priority: "primary",
        options: withCounts(commOpts, products),
      },
      {
        id: "multi",
        title: "Obsługa wielu materiałów",
        type: "checkbox",
        priority: "primary",
        options: withCounts(multiOpts, products, true),
      },
      {
        id: "heads",
        title: "Ilość głowic",
        type: "range",
        priority: "primary",
        range: { ...heads, unit: "", key: "heads" },
      },
      {
        id: "bed-temp",
        title: "Temperatura stołu",
        type: "range",
        priority: "primary",
        range: { ...bedTemp, unit: "°C", key: "bedTemp" },
      },
      {
        id: "nozzle-temp",
        title: "Temperatura dyszy",
        type: "range",
        priority: "primary",
        range: { ...nozzleTemp, unit: "°C", key: "nozzleTemp" },
      },
      {
        id: "filament",
        title: "Filament w zestawie",
        type: "checkbox",
        priority: "primary",
        options: withCounts(filamentOpts, products, true),
      },
    );
  }

  if (categorySlug === "filamenty") {
    groups.push({
      id: "material",
      title: "Rodzaj tworzywa",
      type: "checkbox",
      priority: "primary",
      options: withCounts(
        [
          { id: "mat-pla", label: "PLA" },
          { id: "mat-petg", label: "PETG" },
          { id: "mat-abs", label: "ABS" },
          { id: "mat-tpu", label: "TPU" },
          { id: "mat-special", label: "Specjalistyczne" },
        ],
        products,
      ),
    });
  }

  if (categorySlug === "zywice") {
    groups.push({
      id: "resin",
      title: "Typ żywicy",
      type: "checkbox",
      priority: "primary",
      options: withCounts(
        [
          { id: "resin-standard", label: "Standard" },
          { id: "resin-tough", label: "Tough" },
          { id: "resin-medical", label: "Medyczna" },
        ],
        products,
      ),
    });
  }

  groups.push(offer);
  return groups;
}