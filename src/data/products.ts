import { listingCatalog } from "./listing-catalog";
import { productHref } from "./product-url";

export type ProductManufacturer = {
  slug: string;
  name: string;
};

export type ProductCategory = {
  slug: string;
  name: string;
};

export type ProductVariant = {
  id: string;
  label: string;
  priceDisplay: string;
  priceAmount: number;
  inStock?: boolean;
};

export type ProductDownload = {
  label: string;
  href: string;
};

export type ProductFaqItem = {
  question: string;
  answer: string;
};

export type ProductSpecRow = {
  label: string;
  value: string;
};

/** Krótka pozycja „Dodatkowe akcesoria” na karcie produktu. */
export type ProductCrossSellItem = {
  id: string;
  name: string;
  description: string;
  priceAmount: number;
  /** Wyświetlana cena, np. „994,00”. */
  priceLabel: string;
  img: string;
  alt: string;
  href?: string;
};

export type ProductRecord = {
  slug: string;
  name: string;
  sku: string;
  type: "simple" | "variable";
  manufacturer: ProductManufacturer;
  category: ProductCategory;
  shortDescription: string;
  descriptionHtml?: string;
  /** Fragment opisu po sekcji FAQ (tabela, pliki do pobrania itd.). */
  descriptionRestHtml?: string;
  /** Panel zakładki Bezpieczeństwo (GPSR / producent). */
  safetyHtml?: string;
  img: string;
  gallery: string[];
  alt: string;
  badges: string[];
  priceDisplay: string;
  priceAmount: number;
  priceFrom?: boolean;
  saveDisplay?: string;
  lowestDisplay?: string;
  inStock: boolean;
  stockLabel?: string;
  /** Data orientacyjnej wysyłki przy braku na stanie, np. „27.12.2026”. */
  expectedShipDisplay?: string;
  variants?: ProductVariant[];
  defaultVariantId?: string;
  buy?: { id: string; name: string; price: string; priceAmount: number };
  specification: ProductSpecRow[];
  downloads: ProductDownload[];
  faq: ProductFaqItem[];
  relatedSlugs: string[];
  accessorySlugs: string[];
  crossSellItems?: ProductCrossSellItem[];
  videoUrl?: string;
  /** Koszyk — data-* jak na stronie głównej */
  addToCartId?: string;
  /** Sortowanie na liście kategorii (wyżej = nowsze / ważniejsze). */
  listingPriority?: number;
  /** Tagi filtrów bocznych (technologia, materiał itd.). */
  listingFilterTags?: {
    tech?: string;
    material?: string;
    resin?: string;
    freeDelivery?: boolean;
  };
};

const defaultImg = "assets/drukarka-3d-bambu-lab-a1-combo.webp";
const amsImg = "assets/bambu-lab-ams-2-pro.webp";
/** Galeria z https://get3d.pl/bambu-lab/drukarka-3d-bambu-lab-a2l/ (data-large_image). */
const a2lGallery = [
  "assets/images/products/bambu-lab-a2l/bambu-lab-a2l-combo.jpg",
  "assets/images/products/bambu-lab-a2l/bambu-lab-a2l-shot-08.jpg",
  "assets/images/products/bambu-lab-a2l/bambu-lab-a2l-shot-04.jpg",
  "assets/images/products/bambu-lab-a2l/bambu-lab-a2l-shot-06.jpg",
  "assets/images/products/bambu-lab-a2l/bambu-lab-a2l-shot-03.jpg",
  "assets/images/products/bambu-lab-a2l/bambu-lab-a2l-shot-05.jpg",
  "assets/images/products/bambu-lab-a2l/bambu-lab-a2l-shot-11.jpg",
  "assets/images/products/bambu-lab-a2l/bambu-lab-a2l-shot-10.jpg",
  "assets/images/products/bambu-lab-a2l/bambu-lab-a2l-shot-09.jpg",
  "assets/images/products/bambu-lab-a2l/bambu-lab-a2l-shot-07.jpg",
  "assets/images/products/bambu-lab-a2l/bambu-lab-a2l-silent.jpg",
  "assets/images/products/bambu-lab-a2l/bambu-lab-a2l-cutter-module.jpg",
  "assets/images/products/bambu-lab-a2l/bambu-lab-a2l-smartphone-align.jpg",
  "assets/images/products/bambu-lab-a2l/bambu-lab-a2l-polaczenia.jpg",
  "assets/images/products/bambu-lab-a2l/bambu-lab-a2l-ams-support.jpg",
  "assets/images/products/bambu-lab-a2l/bambu-lab-a2l-chuchuang0602a.jpg",
];
const a2lImg = a2lGallery[0];
const imgFilamenty = "assets/images/get3d-filamenty.webp";
const imgZywice = "assets/images/get3d-zywice.webp";
const imgAkcesoria = "assets/images/get3d-akcesoria.webp";

const bambu: ProductManufacturer = { slug: "bambu-lab", name: "Bambu Lab" };

const catDrukarki: ProductCategory = { slug: "drukarki-3d", name: "Drukarki 3D" };

const genericFaq: ProductFaqItem[] = [
  {
    question: "Ile trwa dostawa?",
    answer: "Produkty z magazynu wysyłamy w 24 godziny robocze na terenie Polski.",
  },
  {
    question: "Czy mogę odebrać zamówienie w showroomie?",
    answer: "Tak — odbiór osobisty przy Wróblewskiego 70/72 w Łodzi. Darmowa dostawa do showroomu od 250 zł.",
  },
  {
    question: "Czy pomagacie przy pierwszym uruchomieniu?",
    answer: "Tak. Zespół get3D wspiera przy konfiguracji, pierwszym wydruku i doborze materiałów.",
  },
];

function stubProduct(
  partial: Omit<ProductRecord, "specification" | "downloads" | "faq" | "relatedSlugs" | "accessorySlugs" | "gallery"> &
    Partial<Pick<ProductRecord, "specification" | "downloads" | "faq" | "relatedSlugs" | "accessorySlugs" | "gallery">>,
): ProductRecord {
  return {
    gallery: [partial.img],
    specification: partial.specification ?? [
      { label: "Marka", value: partial.manufacturer.name },
      { label: "Kategoria", value: partial.category.name },
    ],
    downloads: partial.downloads ?? [],
    faq: partial.faq ?? genericFaq,
    relatedSlugs: partial.relatedSlugs ?? [],
    accessorySlugs: partial.accessorySlugs ?? [],
    ...partial,
  };
}

const a2lLead =
  "Bambu Lab A2L to wszechstronny „twórczy plac zabaw” zaprojektowany dla twórców, którzy potrzebują swobody przestrzeni, oferujący dużą przestrzeń roboczą o wymiarach 330 x 320 x 325 mm. Ta duża przestrzeń jest o 105% większa niż w standardowych drukarkach 256 mm, co czyni ją idealnym narzędziem do drukowania dużych rekwizytów bez konieczności dzielenia na części, a także do produkcji dużych partii w projektach życia codziennego czy zabawek zdalnie sterowanych.";

/** Materiały graficzne hostowane na get3d.pl — bez kopiowania do repozytorium. */
const a2lGet3dMedia = {
  kv: "https://get3d.pl/wp-content/uploads/2026/05/kv-compressed-1024x320.jpg",
  cuttingModule: "https://get3d.pl/wp-content/uploads/2026/05/Bambu-Lab-A2L-Module.jpg",
  penModule: "https://get3d.pl/wp-content/uploads/2026/05/Bambu-Lab-A2L-Pen-Module.jpg",
  greenguard: "https://get3d.pl/wp-content/uploads/2026/05/Bambu-Lab-A2L-Greenguard.jpg",
  pkgA2l: "https://get3d.pl/wp-content/uploads/2026/05/A2L.jpg",
  pkgToolBox: "https://get3d.pl/wp-content/uploads/2026/05/Tool_Box.jpg",
  pkgBuildPlate: "https://get3d.pl/wp-content/uploads/2026/05/Build_Plate.jpg",
  pkgSpoolHolder: "https://get3d.pl/wp-content/uploads/2026/05/Spool_Holder.jpg",
  pkgAmsLite: "https://get3d.pl/wp-content/uploads/2026/05/AMS_lite.jpg",
  bambuLogo: "https://get3d.pl/wp-content/uploads/2023/05/Bambu_Lab_Logo-300x93.png",
};

const extFigure = (href: string, alt: string, width: number, height: number) =>
  `<figure class="product-description-figure product-description-figure--external"><a href="${href}" target="_blank" rel="noopener noreferrer"><img src="${href}" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async" referrerpolicy="no-referrer"></a></figure>`;

const pkgThumb = (href: string, alt: string) =>
  `<a class="product-package-thumb" href="${href}" target="_blank" rel="noopener noreferrer"><img src="${href}" alt="${alt}" width="60" height="53" loading="lazy" decoding="async" referrerpolicy="no-referrer"></a>`;

const checkIcon = `<span class="product-package-check" aria-hidden="true">✓</span>`;

const a2lDescription = `
${extFigure(a2lGet3dMedia.kv, "Bambu Lab A2L", 1024, 320)}
<h2>Bambu Lab A2L</h2>
<h2>Wielka przestrzeń dla wielkich pomysłów</h2>
<p>${a2lLead}</p>
${extFigure(a2lGet3dMedia.cuttingModule, "Bambu Lab A2L Cutting Module", 1600, 762)}
<p>Oprócz tradycyjnego druku 3D, Bambu Lab A2L oferuje modułowe dodatki, które natychmiast przekształcają maszynę w inteligentne narzędzie do cięcia ostrzami i rysowania piórem, umożliwiając personalizację projektów za pomocą niestandardowych naklejek, skóry i tkanin. Oferuje płynne, wielokolorowe doznania dzięki kompatybilności z niezawodnymi systemami AMS lite / AMS i AMS 2 generacji, które zapewniają aktywne suszenie filamentu i hermetyczne przechowywanie. Dzięki inteligentnemu monitorowaniu oraz cichej pracy na poziomie 49 dB, A2L zapewnia zautomatyzowane, bezpieczne i wydajne środowisko dla każdego początkującego użytkownika, który chce myśleć przyszłościowo.</p>
${extFigure(a2lGet3dMedia.penModule, "Bambu Lab A2L Pen Module", 1600, 762)}
`;

const a2lDescriptionRest = `
<h3 class="product-description-heading">Zawartość opakowania</h3>
<table class="product-package-table woocommerce-table">
  <thead>
    <tr>
      <th scope="col"></th>
      <th scope="col"></th>
      <th scope="col">A2L</th>
      <th scope="col">A2L Combo</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>${pkgThumb(a2lGet3dMedia.pkgA2l, "Bambu Lab A2L")}</td>
      <td>Drukarka 3D A2L</td>
      <td>${checkIcon}</td>
      <td>${checkIcon}</td>
    </tr>
    <tr>
      <td>${pkgThumb(a2lGet3dMedia.pkgToolBox, "Tool Box")}</td>
      <td>Skrzynka narzędziowa</td>
      <td>${checkIcon}</td>
      <td>${checkIcon}</td>
    </tr>
    <tr>
      <td>${pkgThumb(a2lGet3dMedia.pkgBuildPlate, "Build Plate")}</td>
      <td>Płyta robocza</td>
      <td>${checkIcon}</td>
      <td>${checkIcon}</td>
    </tr>
    <tr>
      <td>${pkgThumb(a2lGet3dMedia.pkgSpoolHolder, "Spool Holder")}</td>
      <td>Uchwyt na szpulę</td>
      <td>${checkIcon}</td>
      <td>${checkIcon}</td>
    </tr>
    <tr>
      <td>${pkgThumb(a2lGet3dMedia.pkgAmsLite, "AMS lite")}</td>
      <td>AMS Lite (wersja Combo)</td>
      <td></td>
      <td>${checkIcon}</td>
    </tr>
  </tbody>
</table>
${extFigure(a2lGet3dMedia.greenguard, "Bambu Lab A2L Greenguard", 1600, 694)}
<h2>Do pobrania</h2>
<ul class="product-downloads">
  <li><a class="mini-link" href="https://get3d.pl/wp-content/uploads/2026/05/Bambu_Lab_A2L_TDS_EN.pdf" target="_blank" rel="noopener noreferrer">Specyfikacja techniczna (EN)</a></li>
  <li><a class="mini-link" href="https://get3d.pl/wp-content/uploads/2026/05/%E3%80%90BBL-DE%E3%80%91EU-Declaration-of-Conformity_A2L.pdf" target="_blank" rel="noopener noreferrer">Deklaracja zgodności EU</a></li>
</ul>
`;

const a2lSafetyHtml = `
<div class="product-safety">
  <p class="product-safety-brand">Bambu Lab</p>
  <div class="product-safety-producer">
    <a class="product-safety-logo" href="${a2lGet3dMedia.bambuLogo}" target="_blank" rel="noopener noreferrer">
      <img src="${a2lGet3dMedia.bambuLogo}" alt="Bambu Lab" width="250" height="78" loading="lazy" decoding="async" referrerpolicy="no-referrer">
    </a>
    <div>
      <h2>Producent</h2>
      <p>Shenzhen Tuozhu Technology Co., Ltd.<br>First Qianhai Shengang Cooperation Zone No. 1, Building A<br>518000 Shenzhen<br>Chiny<br><a href="mailto:Contact@bambulab.com">Contact@bambulab.com</a></p>
    </div>
  </div>
  <div class="product-safety-responsible">
    <h2>Podmiot odpowiedzialny</h2>
    <p>Bambulab GmbH<br>Hanauer Landstraße 291b<br>60314 Hessen<br>Niemcy<br><a href="mailto:ComplianceEU@bambulab.com">ComplianceEU@bambulab.com</a></p>
  </div>
</div>
`;

const a2lFaq: ProductFaqItem[] = [
  {
    question: "Jakie są główne różnice między A2L a modelem A1? Czy jest to po prostu większa wersja A1?",
    answer: `<p>Oprócz wzrostu objętości roboczej o 105% (do 330 mm x 320 mm x 325 mm) model A2L oferuje znaczące przełomy w zakresie kluczowego sprzętu i algorytmów:</p>
<ul>
  <li>Ulepszenie systemu ekstruzji: wyposażony w serwoekstruder PMSM z pętlą zamkniętą, zapewniający stabilną moc wyjściową podczas szybkiego drukowania i obsługujący aktywne monitorowanie anomalii ekstruzji.</li>
  <li>Adaptacyjna kompensacja drgań: pierwszy model z adaptacyjnym algorytmem z wielopunktową kalibracją i dostosowaniem do obciążenia, znacząco ograniczającym ghosting i ringing na dużych lub wysokich wydrukach.</li>
  <li>Fizyczne tłumienie rezonansu: dwa tłumiki granulowane są wbudowane w ramę, aby fizycznie pochłaniać rezonans, dodatkowo poprawiając jakość powierzchni.</li>
  <li>Wielofunkcyjna kreatywność: nowy modułowy punkt montażowy umożliwia instalację modułu tnącego do kreatywnych projektów 2D.</li>
  <li>Bardziej niezawodne wykrywanie zalepienia dyszy: dodano nowy przełącznik wykrywania zalepienia dyszy. Dedykowany sprzęt przeprowadza teraz wykrywanie przez fizyczny kontakt, dzięki czemu jest ono stabilniejsze i bardziej niezawodne.</li>
</ul>`,
  },
  {
    question: "Jaki jest typowy poziom hałasu podczas pracy?",
    answer:
      "<p>A2L zapewnia wyjątkowo cichą pracę. W trybie cichym poziom hałasu pozostaje poniżej 49 dB (porównywalnie z cichym szeptem w bibliotece). W trybie standardowym szczytowy poziom hałasu wynosi około 52 dB. (Źródło danych: wewnętrzne testy Bambu Lab)</p>",
  },
  {
    question: "Dlaczego maksymalna temperatura stołu jest niższa niż w modelu A1?",
    answer:
      "<p>Jako drukarka otwarta, A2L została zaprojektowana do druku z materiałów nieinżynieryjnych, jak PLA czy PETG, które mają niższe wymagania temperatury stołu. Z powodu znacznie większej powierzchni stołu, utrzymanie wysokiej temperatury oznaczałoby wysokie zużycie energii. Aby ochronić domowe sieci energetyczne, ustaliliśmy maksymalną temperaturę stołu na 80°C. Pozwala to na efektywne drukowanie z typowych materiałów oraz rozsądne zużycie energii.</p>",
  },
  {
    question: "Ile stacji AMS może być podłączonych jednocześnie do A2L?",
    answer:
      "<p>Drukarka Bambu Lab A2L wspiera maksymalnie cztery stacje AMS oraz 1 stację AMS lite, umożliwiając nawet 19-kolorowe wydruki.</p>",
  },
  {
    question: "Czy korzystanie z funkcji suszenia w stacjach AMS wymaga osobnego zasilacza?",
    answer: "<p>Tak.</p>",
  },
  {
    question: "Czy drukarka A2L wspiera wycinanie laserem?",
    answer:
      "<p>Z uwagi na otwartą konstrukcję drukarki oraz zapewnienie bezpieczeństwa, drukarka A2L nie umożliwia obróbki laserowej. Możliwa jest natomiast obróbka materiałów za pomocą noża oraz funkcja plotera.</p>",
  },
];

const catalog: ProductRecord[] = [
  stubProduct({
    slug: "bambu-lab-a2l",
    name: "Drukarka 3D Bambu Lab A2L",
    sku: "BL-A2L",
    type: "variable",
    manufacturer: bambu,
    category: catDrukarki,
    shortDescription: a2lLead,
    descriptionHtml: a2lDescription,
    descriptionRestHtml: a2lDescriptionRest,
    safetyHtml: a2lSafetyHtml,
    img: a2lImg,
    gallery: [...a2lGallery],
    alt: "Drukarka 3D Bambu Lab A2L",
    badges: ["330×320×325 mm", "AMS", "49 dB"],
    priceDisplay: "1 745",
    priceAmount: 1745,
    priceFrom: true,
    saveDisplay: "200",
    lowestDisplay: "1 945,00",
    inStock: true,
    stockLabel: "Dostępny",
    listingPriority: 100,
    variants: [
      { id: "a2l", label: "A2L", priceDisplay: "1 745", priceAmount: 1745, inStock: true },
      { id: "a2l-combo", label: "A2L Combo (z AMS Lite)", priceDisplay: "2 199", priceAmount: 2199, inStock: true },
    ],
    defaultVariantId: "a2l",
    specification: [{ label: "Marka", value: "Bambu Lab" }],
    downloads: [
      {
        label: "Instrukcja",
        href: "https://wiki.bambulab.com/en/a2l/manual",
      },
      {
        label: "Specyfikacja techniczna (EN)",
        href: "https://get3d.pl/wp-content/uploads/2026/05/Bambu_Lab_A2L_TDS_EN.pdf",
      },
      {
        label: "Deklaracja zgodności EU",
        href: "https://get3d.pl/wp-content/uploads/2026/05/%E3%80%90BBL-DE%E3%80%91EU-Declaration-of-Conformity_A2L.pdf",
      },
    ],
    faq: a2lFaq,
    relatedSlugs: [],
    accessorySlugs: [],
    crossSellItems: [
      {
        id: "ams-2-pro-bundle",
        name: "System AMS 2 Pro + Filament PLA Glossy",
        description: "Drukarka stołowa — automatyczny system materiałów i filament PLA.",
        priceAmount: 994,
        priceLabel: "994,00",
        img: amsImg,
        alt: "Bambu Lab AMS 2 Pro",
      },
      {
        id: "bambu-dynamic-pla",
        name: "Bambu Lab Dynamic PLA",
        description: "Filament z kategorii Basic do druku na Bambu Lab A2L.",
        priceAmount: 84,
        priceLabel: "84,00",
        img: imgFilamenty,
        alt: "Bambu Lab Dynamic PLA",
      },
      {
        id: "bambu-a2-build-plate",
        name: "Magnetyczna patyczkowa folia BBL A2",
        description: "Stół drukujący kompatybilny z Bambu Lab A2 / A2L.",
        priceAmount: 104,
        priceLabel: "104,00",
        img: a2lGallery[7],
        alt: "Magnetyczna folia BBL A2",
      },
      {
        id: "bambu-abs-basic",
        name: "Bambu ABS Basic",
        description: "Filament z kategorii Basic — wytrzymałe wydruki funkcjonalne.",
        priceAmount: 94,
        priceLabel: "94,00",
        img: imgFilamenty,
        alt: "Bambu ABS Basic",
      },
      {
        id: "bambu-ptfe-kit",
        name: "System PTFE Tube & Fitting",
        description: "Zestaw wężyka i złączy do konserwacji stanowiska Bambu Lab.",
        priceAmount: 74,
        priceLabel: "74,00",
        img: imgAkcesoria,
        alt: "PTFE Tube & Fitting",
      },
    ],
    videoUrl: "https://store.bblcdn.eu/s8/default/f7f89dfa7c9f434d8ea44a343eb3a975/pc.mp4",
  }),
];

const allCatalogProducts: ProductRecord[] = [...catalog, ...listingCatalog];

export const products: ProductRecord[] = allCatalogProducts;

export const productsBySlug: Record<string, ProductRecord> = Object.fromEntries(
  products.map((p) => [p.slug, p]),
);

export function getProduct(slug: string): ProductRecord | undefined {
  return productsBySlug[slug];
}

export function getProductsByManufacturer(manufacturerSlug: string): ProductRecord[] {
  return allCatalogProducts.filter((p) => p.manufacturer.slug === manufacturerSlug);
}

export function getProductsByCategory(categorySlug: string): ProductRecord[] {
  return allCatalogProducts.filter((p) => p.category.slug === categorySlug);
}

export function getManufacturersInCategory(categorySlug: string): ProductManufacturer[] {
  const items = getProductsByCategory(categorySlug);
  return [...new Map(items.map((p) => [p.manufacturer.slug, p.manufacturer])).values()].sort(
    (a, b) => a.name.localeCompare(b.name, "pl"),
  );
}

export const manufacturers = [
  ...new Map(allCatalogProducts.map((p) => [p.manufacturer.slug, p.manufacturer])).values(),
];

/** Pola karty jak w Bestsellery — jeden katalog. */
export function toCardProduct(p: ProductRecord) {
  return {
    href: productHref(p.slug),
    img: p.img,
    alt: p.alt,
    name: p.name,
    badges: p.badges,
    price: p.priceDisplay,
    from: p.priceFrom,
    save: p.saveDisplay,
    low: p.lowestDisplay,
    variants: p.type === "variable" ? `${p.variants?.length ?? "kilka"} wariantów` : undefined,
    buy: p.buy
      ? { id: p.buy.id, name: p.buy.name, price: p.buy.price }
      : undefined,
    inStock: p.inStock,
    stockLabel: p.stockLabel,
    expectedShipDisplay: p.expectedShipDisplay,
  };
}

type ProductCardFields = ReturnType<typeof toCardProduct>;

const homepageCard = (partial: Omit<ProductCardFields, "href">): ProductCardFields => ({
  href: productHref("bambu-lab-a2l"),
  ...partial,
});

const a2lProduct = catalog[0];

export const bestselleryDrukarki: ProductCardFields[] = [
  toCardProduct(a2lProduct),
  homepageCard({
    img: defaultImg,
    alt: "Drukarka 3D Bambu Lab A1 Combo",
    name: "Bambu Lab A1 Combo",
    badges: ["256×256×256 mm", "AMS", "WiFi"],
    price: "1 160",
    from: true,
    save: "150",
    low: "1 310,00",
    variants: "2 wariantów",
  }),
  homepageCard({
    img: defaultImg,
    alt: "Drukarka 3D Bambu Lab A1",
    name: "Bambu Lab A1",
    badges: ["256×256×256 mm", "AMS", "WiFi"],
    price: "1 160",
    from: true,
    variants: "2 wariantów",
  }),
  homepageCard({
    img: defaultImg,
    alt: "Drukarka 3D Bambu Lab A1 mini",
    name: "Bambu Lab A1 mini",
    badges: ["180×180×180 mm", "AMS", "WiFi"],
    price: "845",
    from: true,
    variants: "2 wariantów",
  }),
  homepageCard({
    img: defaultImg,
    alt: "Drukarka 3D Bambu Lab X2D Combo",
    name: "Bambu Lab X2D Combo",
    badges: ["256×256×260 mm", "AMS", "WiFi"],
    price: "3 379",
    save: "400",
    low: "3 779,00",
    buy: { id: "x2d-combo", name: "Bambu Lab X2D Combo", price: "3379" },
  }),
  homepageCard({
    img: amsImg,
    alt: "Bambu Lab AMS 2 Pro",
    name: "Bambu Lab AMS 2 Pro",
    badges: ["372×280×226 mm", "Suszenie 65°C", "RFID"],
    price: "990",
    save: "300",
    low: "1 110,00",
    buy: { id: "ams-2-pro", name: "Bambu Lab AMS 2 Pro", price: "990" },
  }),
  homepageCard({
    img: defaultImg,
    alt: "Drukarka 3D Bambu Lab P1S",
    name: "Bambu Lab P1S",
    badges: ["256×256×256 mm", "Enclosed", "WiFi"],
    price: "2 499",
    from: true,
    variants: "2 wariantów",
    inStock: false,
    expectedShipDisplay: "27.12.2026",
  }),
  homepageCard({
    img: defaultImg,
    alt: "Drukarka 3D Bambu Lab H2D",
    name: "Bambu Lab H2D",
    badges: ["350×320×325 mm", "Dual nozzle", "WiFi"],
    price: "4 299",
    save: "200",
    low: "4 499,00",
    inStock: false,
    expectedShipDisplay: "27.12.2026",
  }),
];

export const bestselleryFilamenty: ProductCardFields[] = [
  homepageCard({
    img: imgFilamenty,
    alt: "PLA Basic",
    name: "PLA Basic 1 kg",
    badges: ["1,75 mm", "PLA", "1 kg"],
    price: "79",
    from: true,
    variants: "kilka wariantów",
  }),
  homepageCard({
    img: imgFilamenty,
    alt: "PETG Natural",
    name: "PETG Natural 1 kg",
    badges: ["1,75 mm", "PETG", "1 kg"],
    price: "89",
    save: "10",
    low: "99,00",
    buy: { id: "petg-natural", name: "PETG Natural 1 kg", price: "89" },
  }),
  homepageCard({
    img: imgFilamenty,
    alt: "ABS Black",
    name: "ABS Black 1 kg",
    badges: ["1,75 mm", "ABS", "1 kg"],
    price: "89",
    from: true,
    variants: "kilka wariantów",
  }),
  homepageCard({
    img: imgFilamenty,
    alt: "TPU 95A",
    name: "TPU 95A 1 kg",
    badges: ["1,75 mm", "TPU", "1 kg"],
    price: "119",
    from: true,
    low: "119,00",
    variants: "kilka wariantów",
  }),
  homepageCard({
    img: imgZywice,
    alt: "Żywica Tough Grey",
    name: "Żywica Tough Grey 1 kg",
    badges: ["405 nm", "Tough", "1 kg"],
    price: "149",
    save: "20",
    low: "169,00",
    buy: { id: "resin-tough-grey", name: "Żywica Tough Grey 1 kg", price: "149" },
  }),
  homepageCard({
    img: imgFilamenty,
    alt: "PLA Silk",
    name: "PLA Silk 1 kg",
    badges: ["1,75 mm", "Silk", "1 kg"],
    price: "99",
    from: true,
    variants: "kilka wariantów",
  }),
];

export const bestselleryAkcesoria: ProductCardFields[] = [
  homepageCard({
    img: amsImg,
    alt: "Bambu Lab AMS 2 Pro",
    name: "Bambu Lab AMS 2 Pro",
    badges: ["372×280×226 mm", "Suszenie 65°C", "RFID"],
    price: "990",
    save: "300",
    low: "1 110,00",
    buy: { id: "ams-2-pro", name: "Bambu Lab AMS 2 Pro", price: "990" },
  }),
  homepageCard({
    img: imgAkcesoria,
    alt: "Stół PEI dwustronny",
    name: "Stół PEI dwustronny",
    badges: ["256 mm", "PEI", "Dwustronny"],
    price: "129",
    from: true,
    variants: "kilka wariantów",
  }),
  homepageCard({
    img: imgAkcesoria,
    alt: "Zestaw dysz hardened",
    name: "Zestaw dysz hardened 0,4 mm",
    badges: ["0,4 mm", "Hardened", "Zestaw"],
    price: "89",
    save: "20",
    low: "109,00",
    buy: { id: "nozzle-04", name: "Zestaw dysz hardened 0,4 mm", price: "89" },
  }),
  homepageCard({
    img: imgAkcesoria,
    alt: "Suszarka filamentów",
    name: "Suszarka filamentów",
    badges: ["65°C", "Filament", "RFID"],
    price: "449",
    from: true,
    variants: "kilka wariantów",
  }),
  homepageCard({
    img: imgAkcesoria,
    alt: "Obudowa filamentu",
    name: "Obudowa filamentu z wagą",
    badges: ["Waga", "Obudowa", "1 szpula"],
    price: "229",
    low: "229,00",
    buy: { id: "spool-box", name: "Obudowa filamentu z wagą", price: "229" },
  }),
  homepageCard({
    img: imgAkcesoria,
    alt: "Zestaw narzędzi",
    name: "Zestaw narzędzi do usuwania modeli",
    badges: ["Nóż", "Szpachelka", "Zestaw"],
    price: "59",
    save: "10",
    low: "69,00",
    buy: { id: "tool-kit", name: "Zestaw narzędzi do usuwania modeli", price: "59" },
  }),
];

