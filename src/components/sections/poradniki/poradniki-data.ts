export type PoradnikEntry = {
  title: string;
  excerpt: string;
  href: string;
  image: string;
  imageAlt: string;
  category?: string;
  isNew?: boolean;
};

export const poradnikiAllHref = "https://get3d.pl/poradniki/";

export const poradnikiIntro =
  "Poznaj bazę materiałów pomocniczych, które ułatwią Ci wejście w świat druku 3D, projektowania przestrzennego i termoformowania. Znajdziesz tu poradniki, instrukcje krok po kroku, broszury oraz case studies przygotowane przez naszych ekspertów lub producentów naszych produktów.";

const poradnikiImg = (file: string) => `assets/images/poradniki/${file}`;

export const poradnikFeatured: PoradnikEntry = {
  title: "Jak podłączyć wybrany AMS do swojej drukarki Bambu Lab?",
  excerpt:
    "Zobacz, jakie części powinieneś posiadać, aby sprawnie podłączyć wybrany AMS do drukarki Bambu Lab. Rozpisaliśmy dla Ciebie wszystkie możliwe konfiguracje.",
  href: "https://get3d.pl/bambu-lab/bambu-lab-ams/",
  image: poradnikiImg("bambu-lab-ams-podlaczenie.png"),
  imageAlt: "Konfiguracja podłączenia AMS do drukarki Bambu Lab",
  category: "Bambu Lab",
  isNew: true,
};

export const poradnikiRelated: PoradnikEntry[] = [
  {
    title: "Jak rozpocząć druk 3D? – Poradnik krok po kroku",
    excerpt:
      "Nie wiesz, jak zacząć druk 3D, dobrać drukarkę, materiały i akcesoria? Przeczytaj poradnik krok po kroku i dowiedz się, na co zwrócić uwagę.",
    href: "https://get3d.pl/2024/10/10/jak-rozpoczac-druk-3d-poradnik-krok-po-kroku/",
    image: poradnikiImg("jak-rozpoczac-druk-3d.png"),
    imageAlt: "Ilustracja do poradnika o starcie z drukiem 3D",
  },
  {
    title: "Rodzaje drukarek, technologie druku 3D – co wybrać?",
    excerpt:
      "Zgubiłeś się przy wyborze metodologii druku? Przygotowaliśmy kompendium technologii druku 3D dostępnych w sklepie get3D.",
    href: "https://get3d.pl/2025/01/07/rodzaje-drukarek-technologie-druku-3d/",
    image: poradnikiImg("rodzaje-drukarek-technologie.png"),
    imageAlt: "Poradnik o technologiach i rodzajach drukarek 3D",
  },
  {
    title: "Jak wybrać skaner 3D? – praktyczny poradnik",
    excerpt:
      "Chcesz kupić skaner 3D, ale nie wiesz, od czego zacząć? Zobacz, na co zwrócić uwagę przy parametrach i budżecie.",
    href: "https://get3d.pl/2025/04/16/jak-wybrac-skaner-3d-praktyczny-poradnik/",
    image: poradnikiImg("jak-wybrac-skaner-3d.png"),
    imageAlt: "Poradnik o wyborze skanera 3D",
  },
];

export const poradnikiEntries: PoradnikEntry[] = [poradnikFeatured, ...poradnikiRelated];