import { productHref } from "./product-url";
import { toSlug } from "./slug";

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

export type ProductRecord = {
  slug: string;
  name: string;
  sku: string;
  type: "simple" | "variable";
  manufacturer: ProductManufacturer;
  category: ProductCategory;
  shortDescription: string;
  descriptionHtml?: string;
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
  variants?: ProductVariant[];
  defaultVariantId?: string;
  buy?: { id: string; name: string; price: string; priceAmount: number };
  specification: ProductSpecRow[];
  downloads: ProductDownload[];
  faq: ProductFaqItem[];
  relatedSlugs: string[];
  accessorySlugs: string[];
  videoUrl?: string;
  /** Koszyk — data-* jak na stronie głównej */
  addToCartId?: string;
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
const heroPrinterImg = "assets/hero-drukarka.webp";
const bambuLabStudioImg = "assets/makers/photos/bambu-lab.webp";
const bigRepOneImg = "assets/makers/new/BigRep_ONE-4-scaled.jpg";
const imgFilamenty = "assets/images/get3d-filamenty.webp";
const imgZywice = "assets/images/get3d-zywice.webp";
const imgAkcesoria = "assets/images/get3d-akcesoria.webp";

/** Wszystkie zdjęcia drukarek Bambu Lab dostępne w repozytorium. */
const bambuPrinterShots = [a2lImg, defaultImg, amsImg, heroPrinterImg, bambuLabStudioImg];

function bambuPrinterGallery(lead: string = defaultImg): string[] {
  const rest = bambuPrinterShots.filter((src) => src !== lead);
  return [lead, ...rest];
}

function makerPhoto(slug: string): string {
  return `assets/makers/photos/${slug}.webp`;
}

function makerPrinterGallery(manufacturerSlug: string): string[] {
  const shots = [makerPhoto(manufacturerSlug)];
  if (manufacturerSlug === "bigrep") shots.push(bigRepOneImg);
  return shots;
}

const bambu: ProductManufacturer = { slug: "bambu-lab", name: "Bambu Lab" };
const catDrukarki: ProductCategory = { slug: "drukarki-3d", name: "Drukarki 3D" };
const catMaterialy: ProductCategory = { slug: "materialy", name: "Materiały" };
const catAkcesoria: ProductCategory = { slug: "akcesoria", name: "Akcesoria" };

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
    accessorySlugs: partial.accessorySlugs ?? ["bambu-lab-ams-2-pro", "stol-pei-dwustronny"],
    ...partial,
  };
}

const a2lDescription = `
<h2>Wielka przestrzeń dla wielkich pomysłów</h2>
<p>Bambu Lab A2L to wszechstronny „twórczy plac zabaw” dla twórców, którzy potrzebują swobody przestrzeni — pole robocze ma wymiary 330 × 320 × 325 mm. To o 105% więcej niż w typowych drukarkach 256 mm, idealne do dużych rekwizytów bez dzielenia na części oraz do większych partii w projektach codziennych.</p>
<p>Oprócz klasycznego druku 3D, A2L oferuje modułowe dodatki (m.in. cięcie i rysowanie), wielokolorowe wydruki z systemami AMS lite / AMS / AMS 2 oraz cichą pracę na poziomie ok. 49 dB w trybie cichym.</p>
<h3>Kluczowe cechy</h3>
<ul>
  <li>Serwoekstruder PMSM z pętlą zamkniętą i monitoringiem anomalii ekstruzji</li>
  <li>Adaptacyjna kompensacja drgań i tłumiki rezonansu w ramie</li>
  <li>Modułowy punkt montażowy pod moduł tnący do projektów 2D</li>
  <li>Niezawodniejsze wykrywanie zalepienia dyszy (kontakt fizyczny)</li>
</ul>
`;

const a2lFaq: ProductFaqItem[] = [
  {
    question: "Co wyróżnia A2L względem innych modeli?",
    answer:
      "Oprócz większej komory (330 × 320 × 325 mm) A2L ma ulepszony ekstruder PMSM, adaptacyjną kompensację drgań, tłumiki w ramie, moduł tnący oraz pewniejsze wykrywanie zalepienia dyszy.",
  },
  {
    question: "Jaki jest typowy poziom hałasu podczas pracy?",
    answer:
      "W trybie cichym poniżej 49 dB; w trybie standardowym szczyt około 52 dB (dane wewnętrznych testów Bambu Lab).",
  },
  {
    question: "Dlaczego maksymalna temperatura stołu jest niższa niż w modelu A1?",
    answer:
      "A2L to drukarka otwarta pod materiały nieinżynieryjne (PLA, PETG). Większa powierzchnia stołu wymusza limit 80°C dla rozsądnego zużycia energii w domu.",
  },
  {
    question: "Ile stacji AMS może być podłączonych?",
    answer: "Do czterech stacji AMS oraz jednej AMS lite — nawet 19 kolorów w jednym wydruku.",
  },
  {
    question: "Czy suszenie w AMS wymaga osobnego zasilacza?",
    answer: "Tak.",
  },
  {
    question: "Czy A2L wspiera wycinanie laserem?",
    answer:
      "Ze względu na otwartą konstrukcję i bezpieczeństwo — nie. Dostępne są obróbka nożem i funkcja plotera.",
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
    shortDescription:
      "Duże pole robocze 330 × 320 × 325 mm, moduły kreatywne, wielokolor z AMS i cicha praca — idealna do dużych projektów w domu i pracowni.",
    descriptionHtml: a2lDescription,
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
    variants: [
      { id: "a2l", label: "A2L", priceDisplay: "1 745", priceAmount: 1745, inStock: true },
      { id: "a2l-combo", label: "A2L Combo (z AMS Lite)", priceDisplay: "2 199", priceAmount: 2199, inStock: true },
    ],
    defaultVariantId: "a2l",
    specification: [
      { label: "Marka", value: "Bambu Lab" },
      { label: "Technologia", value: "FDM" },
      { label: "Pole robocze", value: "330 × 320 × 325 mm" },
      { label: "Hałas (tryb cichy)", value: "< 49 dB" },
      { label: "Maks. temp. stołu", value: "80°C" },
      { label: "AMS", value: "do 4× AMS + 1× AMS lite" },
    ],
    downloads: [
      { label: "Specyfikacja techniczna (EN)", href: "#" },
      { label: "Deklaracja zgodności EU", href: "#" },
    ],
    faq: a2lFaq,
    relatedSlugs: ["bambu-lab-a1-combo", "bambu-lab-ams-2-pro", "bambu-lab-p1s-combo"],
    accessorySlugs: ["bambu-lab-ams-2-pro", "pla-basic-1-kg", "stol-pei-dwustronny"],
    videoUrl: "https://store.bblcdn.eu/s8/default/f7f89dfa7c9f434d8ea44a343eb3a975/pc.mp4",
  }),
  stubProduct({
    slug: "bambu-lab-a1-combo",
    name: "Bambu Lab A1 Combo",
    sku: "BL-A1-COMBO",
    type: "variable",
    manufacturer: bambu,
    category: catDrukarki,
    shortDescription: "Kompaktowa drukarka z systemem AMS — szybki start z wielokolorowym drukiem w domu i małej pracowni.",
    img: defaultImg,
    gallery: bambuPrinterGallery(defaultImg),
    alt: "Drukarka 3D Bambu Lab A1 Combo",
    badges: ["256×256×256 mm", "AMS", "WiFi"],
    priceDisplay: "1 160",
    priceAmount: 1160,
    priceFrom: true,
    saveDisplay: "150",
    lowestDisplay: "1 310,00",
    inStock: true,
    relatedSlugs: ["bambu-lab-a1", "bambu-lab-a1-mini", "bambu-lab-ams-2-pro"],
  }),
  stubProduct({
    slug: "bambu-lab-a1",
    name: "Bambu Lab A1",
    sku: "BL-A1",
    type: "variable",
    manufacturer: bambu,
    category: catDrukarki,
    shortDescription: "Uniwersalna drukarka FDM z pełnym wsparciem oprogramowania Bambu Studio i szybką kalibracją.",
    img: defaultImg,
    gallery: bambuPrinterGallery(defaultImg),
    alt: "Drukarka 3D Bambu Lab A1",
    badges: ["256×256×256 mm", "AMS", "WiFi"],
    priceDisplay: "1 160",
    priceAmount: 1160,
    priceFrom: true,
    inStock: true,
    relatedSlugs: ["bambu-lab-a1-combo", "bambu-lab-a1-mini"],
  }),
  stubProduct({
    slug: "bambu-lab-a1-mini",
    name: "Bambu Lab A1 mini",
    sku: "BL-A1-MINI",
    type: "variable",
    manufacturer: bambu,
    category: catDrukarki,
    shortDescription: "Mniejsze pole robocze w kompaktowej obudowie — idealna na biurko i szybkie prototypy.",
    img: defaultImg,
    gallery: bambuPrinterGallery(defaultImg),
    alt: "Drukarka 3D Bambu Lab A1 mini",
    badges: ["180×180×180 mm", "AMS", "WiFi"],
    priceDisplay: "845",
    priceAmount: 845,
    priceFrom: true,
    inStock: true,
    relatedSlugs: ["bambu-lab-a1-combo", "bambu-lab-a1"],
  }),
  stubProduct({
    slug: "bambu-lab-x2d-combo",
    name: "Bambu Lab X2D Combo",
    sku: "BL-X2D-COMBO",
    type: "simple",
    manufacturer: bambu,
    category: catDrukarki,
    shortDescription: "Zaawansowany układ dwuekstruderowy w wersji Combo z AMS do materiałów technicznych i wielokoloru.",
    img: defaultImg,
    gallery: bambuPrinterGallery(defaultImg),
    alt: "Drukarka 3D Bambu Lab X2D Combo",
    badges: ["256×256×260 mm", "AMS", "WiFi"],
    priceDisplay: "3 379",
    priceAmount: 3379,
    saveDisplay: "400",
    lowestDisplay: "3 779,00",
    inStock: true,
    buy: { id: "x2d-combo", name: "Bambu Lab X2D Combo", price: "3379", priceAmount: 3379 },
    addToCartId: "x2d-combo",
    relatedSlugs: ["bambu-lab-p1s-combo", "bambu-lab-ams-2-pro"],
  }),
  stubProduct({
    slug: "bambu-lab-ams-2-pro",
    name: "Bambu Lab AMS 2 Pro",
    sku: "BL-AMS-2-PRO",
    type: "simple",
    manufacturer: bambu,
    category: catAkcesoria,
    shortDescription:
      "Automatic Material System z aktywnym suszeniem filamentu, RFID i obsługą wielu kolorów w jednym wydruku.",
    img: amsImg,
    gallery: [amsImg, defaultImg, a2lImg, heroPrinterImg],
    alt: "Bambu Lab AMS 2 Pro",
    badges: ["372×280×226 mm", "Suszenie 65°C", "RFID"],
    priceDisplay: "990",
    priceAmount: 990,
    saveDisplay: "300",
    lowestDisplay: "1 110,00",
    inStock: true,
    buy: { id: "ams-2-pro", name: "Bambu Lab AMS 2 Pro", price: "990", priceAmount: 990 },
    addToCartId: "ams-2-pro",
    relatedSlugs: ["bambu-lab-a1-combo", "bambu-lab-a1"],
    accessorySlugs: ["pla-basic-1-kg", "stol-pei-dwustronny"],
  }),
  stubProduct({
    slug: "bambu-lab-p1s-combo",
    name: "Bambu Lab P1S Combo",
    sku: "BL-P1S-COMBO",
    type: "variable",
    manufacturer: bambu,
    category: catDrukarki,
    shortDescription: "Obudowana drukarka pod materiały wymagające stabilnej temperatury — wersja Combo z AMS.",
    img: defaultImg,
    gallery: bambuPrinterGallery(defaultImg),
    alt: "Drukarka 3D Bambu Lab P1S Combo",
    badges: ["256×256×256 mm", "AMS", "WiFi"],
    priceDisplay: "2 899",
    priceAmount: 2899,
    priceFrom: true,
    saveDisplay: "200",
    lowestDisplay: "3 099,00",
    inStock: true,
    relatedSlugs: ["bambu-lab-a1-combo", "bambu-lab-x2d-combo"],
  }),
  stubProduct({
    slug: "pla-basic-1-kg",
    name: "PLA Basic 1 kg",
    sku: "MAT-PLA-BASIC",
    type: "variable",
    manufacturer: { slug: "bambu-lab", name: "Bambu Lab" },
    category: catMaterialy,
    shortDescription: "Uniwersalny filament PLA do codziennego druku — dostępny w wielu kolorach.",
    img: imgFilamenty,
    alt: "PLA Basic",
    badges: ["1,75 mm", "PLA", "1 kg"],
    priceDisplay: "79",
    priceAmount: 79,
    priceFrom: true,
    inStock: true,
    relatedSlugs: ["petg-natural-1-kg", "pla-silk-1-kg"],
  }),
  stubProduct({
    slug: "petg-natural-1-kg",
    name: "PETG Natural 1 kg",
    sku: "MAT-PETG-NAT",
    type: "simple",
    manufacturer: { slug: "bambu-lab", name: "Bambu Lab" },
    category: catMaterialy,
    shortDescription: "PETG o dobrej przezroczystości i odporności termicznej — naturalna szpula 1 kg.",
    img: imgFilamenty,
    alt: "PETG Natural",
    badges: ["1,75 mm", "PETG", "1 kg"],
    priceDisplay: "89",
    priceAmount: 89,
    saveDisplay: "10",
    lowestDisplay: "99,00",
    inStock: true,
    buy: { id: "petg-natural", name: "PETG Natural 1 kg", price: "89", priceAmount: 89 },
    addToCartId: "petg-natural",
  }),
  stubProduct({
    slug: "abs-black-1-kg",
    name: "ABS Black 1 kg",
    sku: "MAT-ABS-BLK",
    type: "variable",
    manufacturer: { slug: "bambu-lab", name: "Bambu Lab" },
    category: catMaterialy,
    shortDescription: "ABS w kolorze czarnym — wytrzymały materiał pod części funkcjonalne.",
    img: imgFilamenty,
    alt: "ABS Black",
    badges: ["1,75 mm", "ABS", "1 kg"],
    priceDisplay: "89",
    priceAmount: 89,
    priceFrom: true,
    inStock: true,
  }),
  stubProduct({
    slug: "tpu-95a-1-kg",
    name: "TPU 95A 1 kg",
    sku: "MAT-TPU-95A",
    type: "variable",
    manufacturer: { slug: "bambu-lab", name: "Bambu Lab" },
    category: catMaterialy,
    shortDescription: "Elastyczny TPU 95A do uszczelek, nakładek i amortyzacji.",
    img: imgFilamenty,
    alt: "TPU 95A",
    badges: ["1,75 mm", "TPU", "1 kg"],
    priceDisplay: "119",
    priceAmount: 119,
    priceFrom: true,
    lowestDisplay: "119,00",
    inStock: true,
  }),
  stubProduct({
    slug: "zywica-tough-grey-1-kg",
    name: "Żywica Tough Grey 1 kg",
    sku: "MAT-RESIN-TOUGH",
    type: "simple",
    manufacturer: { slug: "formlabs", name: "Formlabs" },
    category: catMaterialy,
    shortDescription: "Żywica tough w kolorze grey pod wytrzymałe modele SLA/DLP.",
    img: imgZywice,
    alt: "Żywica Tough Grey",
    badges: ["405 nm", "Tough", "1 kg"],
    priceDisplay: "149",
    priceAmount: 149,
    saveDisplay: "20",
    lowestDisplay: "169,00",
    inStock: true,
    buy: { id: "resin-tough-grey", name: "Żywica Tough Grey 1 kg", price: "149", priceAmount: 149 },
    addToCartId: "resin-tough-grey",
  }),
  stubProduct({
    slug: "pla-silk-1-kg",
    name: "PLA Silk 1 kg",
    sku: "MAT-PLA-SILK",
    type: "variable",
    manufacturer: { slug: "bambu-lab", name: "Bambu Lab" },
    category: catMaterialy,
    shortDescription: "PLA z połyskiem silk — dekoracyjne wykończenie powierzchni.",
    img: imgFilamenty,
    alt: "PLA Silk",
    badges: ["1,75 mm", "Silk", "1 kg"],
    priceDisplay: "99",
    priceAmount: 99,
    priceFrom: true,
    inStock: true,
  }),
  stubProduct({
    slug: "stol-pei-dwustronny",
    name: "Stół PEI dwustronny",
    sku: "ACC-PEI-256",
    type: "variable",
    manufacturer: { slug: "bambu-lab", name: "Bambu Lab" },
    category: catAkcesoria,
    shortDescription: "Dwustronna płyta PEI pod lepszą adhezję pierwszej warstwy.",
    img: imgAkcesoria,
    alt: "Stół PEI dwustronny",
    badges: ["256 mm", "PEI", "Dwustronny"],
    priceDisplay: "129",
    priceAmount: 129,
    priceFrom: true,
    inStock: true,
  }),
  stubProduct({
    slug: "zestaw-dysz-hardened-04",
    name: "Zestaw dysz hardened 0,4 mm",
    sku: "ACC-NOZ-04",
    type: "simple",
    manufacturer: { slug: "bambu-lab", name: "Bambu Lab" },
    category: catAkcesoria,
    shortDescription: "Hardened dysze 0,4 mm do materiałów z wypełnieniem ściernym.",
    img: imgAkcesoria,
    alt: "Zestaw dysz hardened",
    badges: ["0,4 mm", "Hardened", "Zestaw"],
    priceDisplay: "89",
    priceAmount: 89,
    saveDisplay: "20",
    lowestDisplay: "109,00",
    inStock: true,
    buy: { id: "nozzle-04", name: "Zestaw dysz hardened 0,4 mm", price: "89", priceAmount: 89 },
    addToCartId: "nozzle-04",
  }),
  stubProduct({
    slug: "suszarka-filamentow",
    name: "Suszarka filamentów",
    sku: "ACC-DRY",
    type: "variable",
    manufacturer: { slug: "bambu-lab", name: "Bambu Lab" },
    category: catAkcesoria,
    shortDescription: "Suszenie i przechowywanie szpul — mniej problemów z wilgocią w PETG i nylonie.",
    img: imgAkcesoria,
    alt: "Suszarka filamentów",
    badges: ["65°C", "Filament", "RFID"],
    priceDisplay: "449",
    priceAmount: 449,
    priceFrom: true,
    inStock: true,
  }),
  stubProduct({
    slug: "obudowa-filamentu-z-waga",
    name: "Obudowa filamentu z wagą",
    sku: "ACC-SPOOL-BOX",
    type: "simple",
    manufacturer: { slug: "bambu-lab", name: "Bambu Lab" },
    category: catAkcesoria,
    shortDescription: "Obudowa ze zintegrowaną wagą — kontrola zużycia materiału podczas druku.",
    img: imgAkcesoria,
    alt: "Obudowa filamentu",
    badges: ["Waga", "Obudowa", "1 szpula"],
    priceDisplay: "229",
    priceAmount: 229,
    lowestDisplay: "229,00",
    inStock: true,
    buy: { id: "spool-box", name: "Obudowa filamentu z wagą", price: "229", priceAmount: 229 },
    addToCartId: "spool-box",
  }),
  stubProduct({
    slug: "zestaw-narzedzi-modeli",
    name: "Zestaw narzędzi do usuwania modeli",
    sku: "ACC-TOOL",
    type: "simple",
    manufacturer: { slug: "get3d", name: "get3D" },
    category: catAkcesoria,
    shortDescription: "Nóż, szpachelka i akcesoria do bezpiecznego zdejmowania wydruków ze stołu.",
    img: imgAkcesoria,
    alt: "Zestaw narzędzi",
    badges: ["Nóż", "Szpachelka", "Zestaw"],
    priceDisplay: "59",
    priceAmount: 59,
    saveDisplay: "10",
    lowestDisplay: "69,00",
    inStock: true,
    buy: { id: "tool-kit", name: "Zestaw narzędzi do usuwania modeli", price: "59", priceAmount: 59 },
    addToCartId: "tool-kit",
  }),
];

const makersStubs: Array<{
  name: string;
  manufacturer: ProductManufacturer;
  priceDisplay: string;
  priceAmount: number;
  priceFrom?: boolean;
}> = [
  { name: "BigRep ONE", manufacturer: { slug: "bigrep", name: "BigRep" }, priceDisplay: "62 900", priceAmount: 62900, priceFrom: true },
  { name: "BigRep Studio", manufacturer: { slug: "bigrep", name: "BigRep" }, priceDisplay: "48 500", priceAmount: 48500, priceFrom: true },
  { name: "BigRep Pro", manufacturer: { slug: "bigrep", name: "BigRep" }, priceDisplay: "89 000", priceAmount: 89000, priceFrom: true },
  {
    name: "Desktop Metal Studio System",
    manufacturer: { slug: "desktop-metal", name: "Desktop Metal" },
    priceDisplay: "19 900",
    priceAmount: 19900,
    priceFrom: true,
  },
  {
    name: "Desktop Metal Shop System",
    manufacturer: { slug: "desktop-metal", name: "Desktop Metal" },
    priceDisplay: "45 000",
    priceAmount: 45000,
    priceFrom: true,
  },
  {
    name: "Desktop Metal PureSinter",
    manufacturer: { slug: "desktop-metal", name: "Desktop Metal" },
    priceDisplay: "29 500",
    priceAmount: 29500,
    priceFrom: true,
  },
  { name: "eufyMake E1", manufacturer: { slug: "eufymake", name: "eufyMake" }, priceDisplay: "4 999", priceAmount: 4999, priceFrom: true },
  { name: "Zestaw startowy eufyMake", manufacturer: { slug: "eufymake", name: "eufyMake" }, priceDisplay: "699", priceAmount: 699 },
  { name: "Filament eufyMake PLA", manufacturer: { slug: "eufymake", name: "eufyMake" }, priceDisplay: "89", priceAmount: 89, priceFrom: true },
  { name: "Formlabs Form 4", manufacturer: { slug: "formlabs", name: "Formlabs" }, priceDisplay: "24 900", priceAmount: 24900, priceFrom: true },
  { name: "Formlabs Form 4L", manufacturer: { slug: "formlabs", name: "Formlabs" }, priceDisplay: "38 500", priceAmount: 38500, priceFrom: true },
  { name: "Formlabs Form 3+", manufacturer: { slug: "formlabs", name: "Formlabs" }, priceDisplay: "18 900", priceAmount: 18900, priceFrom: true },
  { name: "miniFactory Ignite", manufacturer: { slug: "minifactory", name: "miniFactory" }, priceDisplay: "52 000", priceAmount: 52000, priceFrom: true },
  { name: "miniFactory Ultra 2", manufacturer: { slug: "minifactory", name: "miniFactory" }, priceDisplay: "78 000", priceAmount: 78000, priceFrom: true },
  { name: "Zestaw suszenia filamentu", manufacturer: { slug: "minifactory", name: "miniFactory" }, priceDisplay: "3 200", priceAmount: 3200 },
  { name: "Original Prusa MK4S", manufacturer: { slug: "prusa", name: "Prusa Research" }, priceDisplay: "4 299", priceAmount: 4299, priceFrom: true },
  { name: "Original Prusa CORE One+", manufacturer: { slug: "prusa", name: "Prusa Research" }, priceDisplay: "7 999", priceAmount: 7999, priceFrom: true },
  { name: "Original Prusa XL", manufacturer: { slug: "prusa", name: "Prusa Research" }, priceDisplay: "12 490", priceAmount: 12490, priceFrom: true },
  { name: "Raise3D Pro3", manufacturer: { slug: "raise3d", name: "Raise3D" }, priceDisplay: "18 900", priceAmount: 18900, priceFrom: true },
  { name: "Raise3D Pro3 HS", manufacturer: { slug: "raise3d", name: "Raise3D" }, priceDisplay: "24 500", priceAmount: 24500, priceFrom: true },
  { name: "Raise3D E3", manufacturer: { slug: "raise3d", name: "Raise3D" }, priceDisplay: "11 900", priceAmount: 11900, priceFrom: true },
  { name: "Sinterit Lisa X", manufacturer: { slug: "sinterit", name: "Sinterit" }, priceDisplay: "34 900", priceAmount: 34900, priceFrom: true },
  { name: "Sinterit Suzy", manufacturer: { slug: "sinterit", name: "Sinterit" }, priceDisplay: "8 900", priceAmount: 8900 },
  { name: "Zestaw startowy proszków", manufacturer: { slug: "sinterit", name: "Sinterit" }, priceDisplay: "1 490", priceAmount: 1490 },
  { name: "UltiMaker S5", manufacturer: { slug: "ultimaker", name: "UltiMaker" }, priceDisplay: "22 900", priceAmount: 22900, priceFrom: true },
  { name: "UltiMaker Factor 4", manufacturer: { slug: "ultimaker", name: "UltiMaker" }, priceDisplay: "49 900", priceAmount: 49900, priceFrom: true },
  { name: "UltiMaker S3", manufacturer: { slug: "ultimaker", name: "UltiMaker" }, priceDisplay: "14 500", priceAmount: 14500, priceFrom: true },
];

const makersProducts = makersStubs.map((item) =>
  stubProduct({
    slug: toSlug(item.name),
    name: item.name,
    sku: `MK-${toSlug(item.name).slice(0, 12).toUpperCase()}`,
    type: item.priceFrom ? "variable" : "simple",
    manufacturer: item.manufacturer,
    category: catDrukarki,
    shortDescription: `${item.name} — rozwiązanie od ${item.manufacturer.name}, dostępne w ofercie get3D z doradztwem i wsparciem serwisowym.`,
    img: makerPhoto(item.manufacturer.slug),
    gallery: makerPrinterGallery(item.manufacturer.slug),
    alt: item.name,
    badges: ["Doradztwo get3D", "Serwis", "Wysyłka PL"],
    priceDisplay: item.priceDisplay,
    priceAmount: item.priceAmount,
    priceFrom: item.priceFrom,
    inStock: true,
  }),
);

const merged = [...catalog, ...makersProducts];

const bySlug = new Map<string, ProductRecord>();
for (const product of merged) {
  if (!bySlug.has(product.slug)) bySlug.set(product.slug, product);
}

export const products: ProductRecord[] = [...bySlug.values()];

export const productsBySlug: Record<string, ProductRecord> = Object.fromEntries(
  products.map((p) => [p.slug, p]),
);

export function getProduct(slug: string): ProductRecord | undefined {
  return productsBySlug[slug];
}

export function getProductsByManufacturer(manufacturerSlug: string): ProductRecord[] {
  return products.filter((p) => p.manufacturer.slug === manufacturerSlug);
}

export const manufacturers = [...new Map(products.map((p) => [p.manufacturer.slug, p.manufacturer])).values()];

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
  };
}

export const bestselleryDrukarki = products
  .filter((p) =>
    [
      "bambu-lab-a1-combo",
      "bambu-lab-a1",
      "bambu-lab-a1-mini",
      "bambu-lab-x2d-combo",
      "bambu-lab-ams-2-pro",
      "bambu-lab-p1s-combo",
    ].includes(p.slug),
  )
  .map(toCardProduct);

export const bestselleryFilamenty = products
  .filter((p) =>
    [
      "pla-basic-1-kg",
      "petg-natural-1-kg",
      "abs-black-1-kg",
      "tpu-95a-1-kg",
      "zywica-tough-grey-1-kg",
      "pla-silk-1-kg",
    ].includes(p.slug),
  )
  .map(toCardProduct);

export const bestselleryAkcesoria = products
  .filter((p) =>
    [
      "bambu-lab-ams-2-pro",
      "stol-pei-dwustronny",
      "zestaw-dysz-hardened-04",
      "suszarka-filamentow",
      "obudowa-filamentu-z-waga",
      "zestaw-narzedzi-modeli",
    ].includes(p.slug),
  )
  .map(toCardProduct);