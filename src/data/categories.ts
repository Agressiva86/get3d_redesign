export type ShopCategory = {
  slug: string;
  name: string;
  /** Nagłówek H1 */
  heading: string;
  metaTitle: string;
  metaDescription: string;
  /** Krótki lead pod H1 (jak Botland) */
  intro: string;
  /** Treść SEO pod listą (HTML) */
  seoHtml: string;
};

export const shopCategories: ShopCategory[] = [
  {
    slug: "drukarki-3d",
    name: "Drukarki 3D",
    heading: "Drukarki 3D / UV",
    metaTitle: "Drukarki 3D — duży wybór technologii | get3D",
    metaDescription:
      "Drukarki 3D FDM, żywiczne i przemysłowe od autoryzowanych producentów. Doradztwo, serwis i showroom w Łodzi.",
    intro: `<p>W naszej ofercie znajdziesz szeroki wybór drukarek 3D. Od prostych i niedrogich urządzeń dla stawiających swoje pierwsze kroki w druku 3D, przez bardziej zaawansowane maszyny aż po przemysłowe systemy druku 3D. Jeśli nie wiesz która drukarka będzie dla Ciebie najlepszym rozwiązaniem, skontaktuj się z nami i skorzystaj z naszego doświadczenia.</p>
<p>Przygotowaliśmy również pełne kompendium wiedzy z zakresu istniejących obecnie technologii druku 3D dostępnych w naszym sklepie:</p>`,
    seoHtml: `
<h2>Co to jest drukarka 3D?</h2>
<p>Drukarka 3D to nowoczesne urządzenie, które umożliwia tworzenie trójwymiarowych, skomplikowanych, gotowych do użytku przedmiotów, części i prototypów na podstawie projektu z pliku np. STL, OBJ. Do tego celu drukarka 3D wykorzystuje filamenty. Podgrzewa je w ekstruderze i poprzez dysze nakłada warstwa po warstwie na stole roboczym. W porównaniu do metody ubytkowej, w której materiał usuwa się na przykład przez skrawanie, szlifowanie albo wiercenie, wytwarzanie przyrostowe ma wiele zalet. Drukarki 3D dla amatorów druku 3D oraz dla profesjonalistów i przemysłu znajdziesz w sklepie internetowym get3D.pl.</p>
<p>Wydruk w technologii 3D pojedynczej części, prototypu, czy przedmiotu użytkowego może trwać od kilku do nawet kilkunastu godzin. To właśnie dlatego w dużych firmach przemysłowych i produkcyjnych powstają całe farmy drukarek 3D. Do takiego rozwiązania idealnie pasują np. drukarki i oprogramowanie Ultimaker.</p>
<h2>Jaką wybrać drukarkę 3D najnowszej generacji?</h2>
<p>Pierwsze pytanie, jakie powinieneś sobie zadać podczas poszukiwania informacji o drukarkach 3D, jest to, co zamierzasz drukować i z jakiego materiału? W naszym sklepie znajdziesz drukarki 3D, na których możliwe jest:</p>
<ul>
<li>drukowanie 3D z tworzyw sztucznych (np. PLA) w technologii FDM / FFF</li>
<li>drukowanie 3D z materiałów kompozytowych (z filamentu z włóknem szklanym lub włóknem węglowym)</li>
<li>drukowanie 3D z metalu (w technologii BMD / FFF / Binder jetting)</li>
<li>drukowanie 3D z proszków (w technologii SLS)</li>
<li>drukowanie 3D z żywicy (tzw. drukarki żywiczne, drukujące w technologii SLA - stereolitografia)</li>
</ul>
<p>Przed wyborem i zakupem drukarki 3D sprawdź, jaki stół roboczy w drukarce będzie dla Ciebie najlepszy. Dowiedz się, jaką dyszę do drukarki 3D FDM wybrać. Porównaj szybkość drukowania w 3D wybieranych przez Ciebie modeli drukarek - wydruk jednego przedmiotu może trwać od kilku do kilkunastu godzin.</p>
<h2>Dodatki i akcesoria do drukarek 3D</h2>
<p>Przy zamawianiu drukarki 3D nie zapomnij o zapasie filamentów - specjalnych tworzyw, niezbędnych podczas drukowania. W naszym sklepie zamówisz filamenty. do każdego rodzaju drukarek 3D. Znajdziesz tutaj także urządzenia do wygładzania wydruków 3D, suszarki do filamentów, zapasowe, wymienne dysze, kleje do druku 3D i komory UV.</p>
<h2>Jak działa drukarka 3D?</h2>
<p>Możliwości druku 3D i potencjał, jaki tkwi w tych urządzeniach i dopasowanych do nich filamentach, są ogromne. Technologie addytywne i urządzenia do druku 3D rozwijają się bardzo szybko. Dziś łatwa w obsłudze i intuicyjna drukarka 3D może stworzyć dla nas gotowe elementy do wykorzystania w przemyśle, medycynie, transporcie, czy pracach badawczych i prototypowaniu o wysokiej rozdzielczości, solidnej konstrukcji, wysokiej wytrzymałości i precyzji. Jak działa drukarka 3D?</p>
<p>Włókno z materiału termoplastycznego, nawinięte na szpuli - filament - poprzez podgrzewaną, ruchomą w pionie i poziomie głowicę na podstawie danych z pliku STL trafia warstwowo na kolejne warstwy materiału w polu roboczym. I tak aż do końca wydruku i uzyskania oczekiwanego przedmiotu.</p>
<h2>Drukarki 3D - zastosowanie</h2>
<p>Prosta i szybka obsługa wydruków 3D na własnej drukarce 3D w biurze lub zakładzie produkcyjnym w wielu polskich firmach przestała już być ciekawostką. Przemysłowe i produkcyjne systemy druku 3D na dobre zagościły w polskim biznesie. Drukarki 3D dla przemysłu dostępne online w get3D charakteryzuje wysoka precyzja i powtarzalność wydruków. Gdzie najlepiej sprawdzą się drukarki 3D? Kluczowe branże, w których wykorzystuje się druk 3D to:</p>
<ul>
<li>produkcja i przemysł</li>
<li>transport i logistyka</li>
<li>motoryzacja, kolejnictwo, lotnictwo</li>
<li>medycyna i stomatologia</li>
<li>FMCG</li>
<li>projektowanie i architektura</li>
<li>edukacja</li>
</ul>
<p>Wielkoformatowe drukarki 3D o dużym polu roboczym, takie jak 3D Builder Extreme, to idealny sprzęt do drukowania dużych prototypów, form, części zamiennych i gotowych narzędzi.</p>
<p>Dwugłowicowe drukarki 3D, takie jak Raise3D lub Ultimaker S5 i S3, służą do druku z dwóch różnych materiałów - filamentów. Dzięki temu możesz łączyć ze sobą różne kolory filamentów lub rodzaje materiałów, np. PLA + PVA.</p>
<h2>Ile kosztuje drukarka 3D?</h2>
<p>Ile wynosi cena drukarki 3D? Na to pytanie trudno jednoznacznie odpowiedzieć. Ceny drukarek 3D do użytku domowego wahają się od 1000 do 5 000 złotych. Te jednak zupełnie nie sprawdzą się w przemyśle i regularnej, wielogodzinnej, precyzyjnej produkcji i prototypowaniu. Najtańsze przemysłowe drukarki 3D to koszt minimum kilkunastu tysięcy złotych. Jeśli chodzi o wysokiej jakości drukarki 3D z metalu, to inwestycja nawet kilkuset tysięcy złotych. Więc jeśli chodzi o ceny drukarek 3D, cóż… to zależy od tego na jakie efekty liczysz.</p>
<p>Napisz do nas - naprawdę obiektywnie i chętnie doradzimy Ci, która drukarka 3D będzie najlepsza dla Twojego biznesu! Bez żadnych zobowiązań otrzymasz wskazówki i porady ekspertów druku 3D z get3D i zdecydujesz, czy druk 3D się opłaca! Otrzymasz wydruk próbny i przekonasz się na własne oczy, jak drukują nasze urządzenia.</p>
<h2>Drukarki 3D - ranking</h2>
<p>Jako sklep i serwis drukarek 3D stale obserwujemy aktualne trendy, osiągnięcia technologiczne, standardy i nowości na rynku druku 3D. Cały czas uzupełniamy asortyment o najlepsze rozwiązania w druku 3D. Uczestniczymy w targach, szkoleniach i konferencjach, rzetelnie testujemy każdy sprzęt przed dodaniem go do oferty i stale rozwijamy się w technologii druku 3D. Wszystko po to, aby polecać naszym Klientom tylko sprawdzone urządzenia i materiały do druku 3D. Zatem, które drukarki 3D i filamenty warto wziąć pod uwagę?</p>
<p>Jeśli chodzi o druk3D z metalu, rekomendujemy systemy druku 3D amerykańskiej firmy Desktop Metal. A może szukasz takiego rozwiązania jak druk 3D z żywicy? W takim przypadku sprawdzi się sprzęt i żywice Formlabs. Druk 3D z proszku to specjalność drukarek marki Prodways. Chcesz wdrożyć druk 3D w technologii FDM / FFF w Twojej firmie? Polecamy takich producentów jak Ultimaker, Raise3D, a jeśli dodatkowo interesuje Cię druk 3D z utrapolimarów typu PEEK, ULTEM koniecznie sprawdź drukarkę Minifactory.</p>
`,
  },
  {
    slug: "formierki-3d",
    name: "Formierki 3D",
    heading: "Formierki 3D",
    metaTitle: "Formierki 3D — termoformowanie | get3D",
    metaDescription: "Formierki i stanowiska do termoformowania 3D w get3D. Doradztwo i wdrożenie.",
    intro:
      "Formierki 3D i kompletne stanowiska do termoformowania — od małych pracowni po zastosowania w stomatologii. Zobacz dostępne modele w jednej liście.",
    seoHtml: `
<h2>Formierki 3D w get3D</h2>
<p>Termoformowanie pozwala szybko tworzyć opakowania, modele i elementy z folii termoplastycznej. W get3D dobierzemy stanowisko pod Twój warsztat lub gabinet — skontaktuj się z nami w sprawie konfiguracji i szkolenia operatorów.</p>
`,
  },
  {
    slug: "filamenty",
    name: "Filamenty",
    heading: "Filamenty do druku 3D",
    metaTitle: "Filamenty 3D — PLA, PETG, ABS i więcej | get3D",
    metaDescription: "Filamenty 1,75 mm i specjalistyczne tworzywa do drukarek 3D. Szybka wysyłka z Polski.",
    intro:
      "Filamenty do druku FDM/FFF: PLA, PETG, ABS, TPU i materiały specjalistyczne od sprawdzonych producentów. Wszystkie szpule w jednym miejscu — bez względu na markę drukarki.",
    seoHtml: `
<h2>Filamenty do druku 3D</h2>
<p>Filament to materiał eksploatacyjny nawinięty na szpulę, podawany do ekstrudera drukarki FDM. W get3D znajdziesz tworzywa uniwersalne i techniczne — dobierz średnicę 1,75 mm i typ pod swój model oraz temperatury w ekstruderze i na stole.</p>
`,
  },
  {
    slug: "zywice",
    name: "Żywice",
    heading: "Żywice UV do druku 3D",
    metaTitle: "Żywice UV / SLA — druk żywiczny | get3D",
    metaDescription: "Żywice fotopolimerowe do drukarek SLA i MSLA. Standard, Tough, biokompatybilne.",
    intro:
      "Żywice UV do drukarek żywicznych: standardowe, wytrzymałe i specjalistyczne formuły pod Formlabs, Prusa SL1 i inne systemy SLA / MSLA.",
    seoHtml: `
<h2>Żywice do druku 3D</h2>
<p>Druk żywiczny opiera się na utwardzaniu fotopolimeru światłem UV. Dobierz żywicę do rodzaju wydruków — prototypy, modele dentystyczne lub elementy funkcjonalne — i przestrzegaj zaleceń producenta drukarki oraz kart charakterystyki.</p>
`,
  },
  {
    slug: "akcesoria",
    name: "Akcesoria",
    heading: "Akcesoria do druku 3D",
    metaTitle: "Akcesoria i części do drukarek 3D | get3D",
    metaDescription: "Dysze, stoły, AMS, suszarki i chemia do druku 3D. Części zamienne z magazynu w Polsce.",
    intro:
      "Akcesoria, części zamienne i urządzenia wspierające druk 3D — od dysz i stołów po systemy AMS i suszarki filamentu.",
    seoHtml: `
<h2>Akcesoria do druku 3D</h2>
<p>Uzupełnij stanowisko o stoły drukowe, zapasowe dysze, obudowy filamentu i chemię do konserwacji. W razie wątpliwości przy kompatybilności z Twoją drukarką skorzystaj z pomocy serwisu get3D.</p>
`,
  },
  {
    slug: "szkolenia",
    name: "Szkolenia",
    heading: "Szkolenia z druku 3D",
    metaTitle: "Szkolenia operatorów druku 3D | get3D",
    metaDescription: "Szkolenia z obsługi drukarek 3D dla firm, szkół i pracowni. get3D Łódź.",
    intro:
      "Szkolenia z druku 3D dla operatorów, nauczycieli i zespołów technicznych — obsługa maszyn, materiałów i bezpieczeństwo pracy.",
    seoHtml: `
<h2>Szkolenia get3D</h2>
<p>Prowadzimy zajęcia stacjonarne i dopasowane programy dla szkół oraz firm. Po szkoleniu uczestnicy potrafią samodzielnie przygotować drukarkę, dobrać profil materiału i rozwiązać typowe problemy wydruku.</p>
`,
  },
];

export const shopCategoriesBySlug = Object.fromEntries(
  shopCategories.map((c) => [c.slug, c]),
) as Record<string, ShopCategory>;

export function getShopCategory(slug: string): ShopCategory | undefined {
  return shopCategoriesBySlug[slug];
}