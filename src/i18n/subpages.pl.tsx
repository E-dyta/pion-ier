import type { SubpagesContent } from "./blocks";
import { homeAnchor, routes, subpagePath } from "./config";

/** Polish subpage copy. Cross-links use the Polish (root) URLs. */
const A = {
  contact: homeAnchor("pl", "kontakt"),
  materials: homeAnchor("pl", "materialy"),
  companies: subpagePath("pl", routes.companies),
  institutions: subpagePath("pl", routes.institutions),
  offer: subpagePath("pl", routes.offer),
};

/** Back-link targets (labelled by the homepage section the subpage opens from). */
const BACK = {
  audience: { label: "Zastosowania", section: "audience" },
  process: { label: "Jak współpracujemy", section: "process" },
  about: { label: "O projekcie", section: "about" },
  solution: { label: "Rozwiązanie", section: "solution" },
};

const PHONE = "+48 512 971 958 (pon.–pt., 10:00–16:00)";

const plSubpages: SubpagesContent = {
  /* ===================================================================== DOC 05 */
  schools: {
    meta: {
      title: "Hydroponika w szkole - zajęcia i eksperymenty | PION.ier",
      description:
        "Uczniowie montują stanowisko, prowadzą uprawę i eksperymenty. Nauczyciel dostaje gotowe scenariusze i instrukcje. Sprawdź, jak zacząć.",
    },
    back: BACK.audience,
    hero: {
      eyebrow: "PION.ier w szkole",
      title: "PION.ier w szkole",
      lead: "Zajęcia, na których uczniowie sami budują i prowadzą uprawę, mierzą parametry i sprawdzają własne hipotezy. Nauczyciel ma do tego gotowy program - nie musi znać się na hydroponice.",
      actions: [
        { label: "Umów bezpłatną konsultację dla szkoły", href: A.contact, variant: "primary" },
        { label: "Powiadom mnie o materiałach", href: A.materials, variant: "link" },
      ],
      facts: [
        { value: "10", label: "gotowych scenariuszy lekcji" },
        { value: "3", label: "protokoły eksperymentów" },
        { value: "≈1×1 m", label: "potrzebnego miejsca" },
        { value: "cały rok", label: "uprawa i zajęcia" },
      ],
    },
    blocks: [
      {
        type: "prose",
        heading: "Zajęcia praktyczne bez budowania wszystkiego od zera",
        body: [
          "Wiele szkół chce prowadzić zajęcia przyrodnicze, w których uczniowie coś robią, a nie tylko słuchają. Przeszkody są zwykle te same: brak czasu na przygotowanie, brak sprzętu, brak miejsca i obawa, że projekt nie przetrwa pierwszej przerwy.",
          "W rozmowach z nauczycielami i uczniami, od których zaczął się projekt, wracały te same wątki:",
        ],
      },
      {
        type: "callout",
        tone: "cream",
        body: [
          "„Czas, czas… nas nauczycieli ogranicza za każdym razem - i procedury, przestrzeń.” - nauczyciel/ka",
          "„To fajne, bo inaczej się zapamiętuje - jak się dotyka, wącha, widzi.” - uczeń/uczennica",
        ],
      },
      {
        type: "list",
        heading: "Co robią uczniowie",
        variant: "bullet",
        items: [
          "Składają stanowisko w czterech zespołach. Każdy zespół ma swoją instrukcję i swoje pytanie, na przykład: „Jak zastąpić funkcję gleby w hydroponice?”.",
          "Przesadzają rośliny z ziemi do koszyczków: oczyszczają korzenie, oceniają stan sadzonek, oznaczają je i dokumentują.",
          "Mierzą pH, EC i temperaturę pożywki, wysokość roślin, liczbę liści, a na koniec masę zbiorów.",
          "Prowadzą eksperyment z wieżą badawczą i kontrolną: zmieniają jeden warunek i porównują wyniki.",
          "Analizują dane - rysują wykresy, sprawdzają hipotezę i zastanawiają się, co zrobić inaczej.",
          "Poznają zawody i kierunki studiów, w których te umiejętności się przydają.",
        ],
        footnote: "Uczniowie pracują w zespołach po 4–6 osób. Każdy ma swoje zadanie: montaż, organizację stanowiska, dokumentację, pomiary.",
      },
      {
        type: "list",
        heading: "Co dostaje nauczyciel",
        variant: "check",
        items: [
          "10 scenariuszy lekcji z celami, przebiegiem i wskazówkami do oceny,",
          "3 protokoły eksperymentów z kartami pracy i tabelami danych, przygotowane z udziałem naukowczyni Uniwersytetu Rolniczego w Krakowie,",
          "instrukcje montażu krok po kroku, z podziałem na zespoły i zasadami bezpieczeństwa,",
          "organizację pracy - role, czasy etapów, listę materiałów, checklisty,",
          "wiedzę do lekcji - e-book o hydroponice, roślinach rodzimych, bioróżnorodności i zielonych zawodach,",
          "wsparcie zespołu PION.ier przy starcie, a w razie potrzeby także szkolenie prowadzącego, pomoc w doborze i zakupie sprzętu, dostosowanie projektu do poziomu i profilu klasy oraz warsztaty tematyczne - zakres wsparcia ustalamy indywidualnie.",
        ],
      },
      {
        type: "toggle",
        heading: "W liceum i w technikum",
        intro: "Te same materiały sprawdzają się w różnych typach szkół - wybierz swój profil.",
        items: [
          {
            label: "Liceum",
            title: "Liceum",
            text: "Najwięcej korzyści dla klas o profilu biologiczno-chemicznym i matematyczno-przyrodniczym. Eksperymenty uczą pracy z hipotezą, zmiennymi i danymi, a lekcje o zawodach i kierunkach studiów pomagają w wyborze dalszej drogi.",
          },
          {
            label: "Technikum i szkoła branżowa",
            title: "Technikum i szkoła branżowa",
            text: "Dla profili związanych z żywieniem, gastronomią, technologią żywności, rolnictwem i ochroną środowiska. Zioła i warzywa liściowe z własnej uprawy można wykorzystać w pracowni. Uczniowie poznają technologię, której branża zaczyna używać.",
          },
        ],
      },
      {
        type: "timeline",
        heading: "Jak może wyglądać semestr z PION.ier",
        intro: "To propozycja - scenariusze można dobierać i przestawiać.",
        items: [
          { marker: "Tydzień 1–2", title: "Scenariusze 1–3", text: "Skąd bierze się żywność, bioróżnorodność, jak działa hydroponika." },
          { marker: "Tydzień 3", title: "Montaż stanowiska i nasadzenia", text: "Najlepiej jako blok dwóch lekcji." },
          { marker: "Tydzień 4", title: "Projektowanie eksperymentu", text: "Scenariusz 5 albo protokół z Modułu Badawczego." },
          { marker: "Tydzień 5–8", title: "Obserwacje", text: "5–10 minut tygodniowo, plus wybrane scenariusze (uprawy współrzędne, smart farming)." },
          { marker: "Tydzień 9", title: "Analiza wyników eksperymentu" },
          { marker: "Tydzień 10", title: "Kompetencje i zielone zawody", text: "Scenariusze 6 i 9." },
        ],
      },
      {
        type: "list",
        heading: "Ile to wymaga pracy",
        variant: "bullet",
        items: [
          "Na start: przeczytanie Przewodnika i Modułu Operacyjnego, wybór miejsca, lekcja wprowadzająca, montaż (1-2 godziny lekcyjne, w zależności od grupy) i nasadzenia.",
          "Co tydzień: krótki serwis - pomiar pH i EC, uzupełnienie wody, notatki. Część zadań mogą przejąć uczniowie.",
          "Podczas eksperymentu: 5–10 minut obserwacji tygodniowo i jedna lekcja podsumowująca.",
          "Światło i wentylację włącza timer, więc stanowisko nie wymaga codziennej obsługi.",
        ],
      },
      {
        type: "prose",
        heading: "Bezpieczeństwo",
        body: [
          "Instrukcje opisują zasady pracy przy urządzeniach elektrycznych i wodzie: gdzie stawiać urządzenia, jak prowadzić przewody, czego nie robić. Płyny do przygotowania i korygowania pożywki należy dodawać za pomocą miarek, powoli i stopniowo, pod nadzorem osoby dorosłej i zgodnie z instrukcją producenta. Przed montażem grupa omawia zasady bezpieczeństwa, a nauczyciel na końcu sprawdza i odbiera stanowisko.",
        ],
      },
      {
        type: "faq",
        heading: "Pytania dyrektorów",
        items: [
          { q: "Ile to kosztuje?", a: "Koszt zależy od konfiguracji i zakresu wsparcia. Pierwsza konsultacja jest bezpłatna - po niej przygotujemy wycenę." },
          { q: "Skąd wziąć środki?", a: "Jeśli szkoła jest publiczna i ma pomysł na projekt, możemy wspólnie poszukać programów i sponsorów oraz przygotować wniosek. Nie gwarantujemy pozyskania środków, ale wnosimy doświadczenie w pisaniu wniosków i planowaniu projektów." },
          { q: "Ile miejsca potrzeba?", a: "Ok. 1 × 1 m podłogi, ok. 2 m wysokości i gniazdko elektryczne. Wystarczy sala lekcyjna, pracownia albo korytarz." },
          { q: "Kto zajmuje się stanowiskiem?", a: "Nauczyciel prowadzący z uczniami. Role są opisane w Module Operacyjnym." },
          { q: "Czy to działa z młodszymi uczniami?", a: "Testowaliśmy PION.ier w szkołach ponadpodstawowych. Jesteśmy otwarci na pracę z młodszymi uczniami - porozmawiajmy, jak dopasować materiały." },
        ],
      },
      {
        type: "callout",
        tone: "lime",
        title: "Z pilotażu",
        body: [
          "Od czerwca 2026 roku uczniowie pięciu szkół ponadpodstawowych testują mikrolaboratorium PION.ier. Zebrane doświadczenia pomagają nam dopracowywać instrukcje i konfigurację stanowiska.",
        ],
      },
      {
        type: "cta",
        heading: "Porozmawiajmy o PION.ier w Waszej szkole",
        text: `Pierwsza konsultacja jest bezpłatna. Telefon: ${PHONE}.`,
        actions: [
          { label: "Umów bezpłatną konsultację dla szkoły", href: A.contact, variant: "primary" },
          { label: "Inne placówki", href: A.institutions, variant: "link" },
        ],
      },
    ],
  },

  /* ===================================================================== DOC 06 */
  governments: {
    meta: {
      title: "Program edukacji przyrodniczej dla gmin | PION.ier",
      description:
        "Jeden model dla szkół, domów kultury i placówek społecznych. Etapy wdrożenia, wskaźniki, pełna obsługa i pomoc w pozyskaniu finansowania.",
    },
    back: BACK.audience,
    hero: {
      eyebrow: "PION.ier dla samorządów",
      title: "PION.ier dla samorządów",
      lead: "Powtarzalny model praktycznej edukacji przyrodniczej dla szkół, domów kultury i placówek społecznych. Proponujemy etapy wdrożenia i wskaźniki do monitorowania efektów, a nasz zespół przeprowadzi projekt i pomoże w pozyskaniu finansowania.",
      actions: [{ label: "Umów bezpłatną konsultację dla gminy", href: A.contact, variant: "primary" }],
      facts: [
        { value: "3", label: "modele wdrożenia w gminie" },
        { value: "4", label: "etapy - od pilotażu do programu" },
        { value: "cały rok", label: "działa w każdym budynku" },
        { value: "≈79 kWh", label: "szacowane zużycie na miesiąc" },
      ],
    },
    blocks: [
      {
        type: "prose",
        heading: "Zamiast jednorazowych akcji - program, który trwa",
        body: [
          "Projekty edukacyjno-środowiskowe w gminach często są punktowe: szkolny ogródek, który działa jeden sezon, sprzęt, który po roku nie jest używany, akcja, której efektu nie da się zmierzyć.",
          "PION.ier działa w każdym budynku przez cały rok, ma opisany program zajęć i może być wdrażany w kolejnych placówkach według tego samego modelu.",
        ],
      },
      {
        type: "cards",
        heading: "Trzy modele wdrożenia w gminie",
        columns: 3,
        items: [
          { title: "Szkoły", text: "Licea, technika i szkoły branżowe - szczególnie profile związane z żywieniem, gastronomią, rolnictwem i ochroną środowiska. Uczniowie prowadzą eksperymenty i pracują z danymi. Ten model testowaliśmy w praktyce." },
          { title: "Instytucje kultury i edukacji nieformalnej", text: "Domy kultury, biblioteki, świetlice, miejsca aktywności lokalnej. Stanowisko może być miejscem otwartych warsztatów, a zbiory - okazją do spotkań kulinarnych dla mieszkańców. Możliwe zastosowanie, jeszcze nietestowane." },
          { title: "Placówki społeczne i opiekuńcze", text: "Domy pomocy społecznej, warsztaty terapii zajęciowej, dzienne domy seniora. Zajęcia z roślinami i projekty łączące pokolenia, np. uczniowie pomagający seniorom w prowadzeniu uprawy. Możliwe zastosowanie, jeszcze nietestowane." },
        ],
      },
      {
        type: "timeline",
        heading: "Wdrażanie etapami",
        intro: "Proponujemy zacząć od małej skali i rozszerzać program na podstawie danych.",
        items: [
          { marker: "Etap 1 · miesiące 1–6", title: "Pilotaż", text: "2–3 stanowiska w wybranych placówkach, np. w liceum i domu kultury. Kadra poznaje rozwiązanie, a gmina zbiera pierwsze obserwacje." },
          { marker: "Etap 2 · miesiące 7–12", title: "Ewaluacja", text: "Zakończenie pierwszego cyklu, raport z realizacji. Zbiory mogą trafić na lokalne wydarzenia lub warsztaty międzyszkolne." },
          { marker: "Etap 3 · rok 2", title: "Rozszerzenie", text: "Kolejne placówki. Liderzy z pilotażu wspierają nowe zespoły. Możliwy jest międzyszkolny konkurs, np. na najlepsze wyniki przy najmniejszym zużyciu wody i energii (w przygotowaniu)." },
          { marker: "Etap 4 · rok 3 i dalej", title: "Program gminny", text: "Na podstawie zebranych danych gmina może włączyć program do lokalnych strategii i ubiegać się o dofinansowanie zewnętrzne." },
        ],
      },
      {
        type: "list",
        heading: "Co robi nasz zespół",
        variant: "check",
        items: [
          "konsultuje projekt i dobiera konfigurację do placówek,",
          "zamawia i dostarcza sprzęt,",
          "wspiera montaż i start w placówkach,",
          "prowadzi warsztaty dla kadry i uczestników,",
          "przygotowuje raporty z realizacji,",
          "pomaga szukać i pozyskiwać finansowanie.",
        ],
        footnote: "Materiały metodyczne (e-booki i wideo) są bezpłatne. Udostępnimy je na początku II kwartału 2027 r.",
      },
      {
        type: "prose",
        heading: "Pomoc w pozyskaniu finansowania",
        body: [
          "W zespole mamy doświadczenie w pisaniu wniosków grantowych, planowaniu projektów oraz szukaniu programów i sponsorów. Jeśli gmina lub podległa jej placówka ma dobry pomysł na projekt, możemy przygotować wniosek wspólnie. Rozliczamy się w formie opłaty wstępnej i wynagrodzenia zależnego od efektu. Nie gwarantujemy pozyskania środków.",
          "Możliwe kierunki finansowania to m.in. programy wojewódzkich funduszy ochrony środowiska, programy unijne i budżety obywatelskie. Aktualne nabory sprawdzamy indywidualnie.",
        ],
      },
      {
        type: "split",
        heading: "Jak mierzyć efekty",
        intro: "Proponujemy wskaźniki, które gmina może uzgodnić z placówkami. To cele ewaluacji, a nie wyniki.",
        seekLabel: "Ilościowe",
        offerLabel: "Jakościowe",
        items: [
          {
            title: "Wskaźniki programu",
            seek: "Liczba placówek i uczestników, liczba i rodzaj przeprowadzonych eksperymentów, zużycie wody i energii mierzone na stanowiskach.",
            offer: "Czy uczniowie potrafią samodzielnie zebrać i zinterpretować dane z uprawy, czy rozumieją zależności między sposobem uprawy a zasobami, czy materiały skróciły nauczycielom czas przygotowania zajęć.",
          },
        ],
      },
      {
        type: "callout",
        tone: "lime",
        title: "Ile to kosztuje",
        body: [
          "Koszt zależy od liczby placówek i wież, zakresu wsparcia, warsztatów i aktualnych cen sprzętu. Na bezpłatnej konsultacji ustalimy zakres i przygotujemy wycenę.",
          "Uczciwie o kosztach eksploatacji: szacowane zużycie prądu to ok. 79 kWh miesięcznie dla stanowiska z dwiema wieżami i jedną lampą 150 W (wartość oszacowana na podstawie pomiarów godzinowych i przyjętych harmonogramów pracy, a nie pełnego pomiaru miesięcznego). Do tego dochodzą nawozy, płyny pH i nasiona na kolejne cykle.",
        ],
      },
      {
        type: "prose",
        heading: "Stan pilotażu",
        body: [
          "PION.ier powstał w programie Greenowacje. Od czerwca 2026 roku uczniowie pięciu szkół ponadpodstawowych testują mikrolaboratorium PION.ier. Wyniki testów opublikujemy po ich opracowaniu.",
        ],
      },
      {
        type: "cta",
        heading: "Porozmawiajmy o programie dla Państwa gminy",
        text: `Pierwsza konsultacja jest bezpłatna. Telefon: ${PHONE}.`,
        actions: [{ label: "Umów bezpłatną konsultację dla gminy", href: A.contact, variant: "primary" }],
      },
    ],
  },

  /* ===================================================================== DOC 07 */
  companies: {
    meta: {
      title: "Partnerstwo CSR: edukacja przyrodnicza w szkołach | PION.ier",
      description:
        "Program w szkołach Twojego regionu albo farma hydroponiczna w firmie - zaprojektowane, dostarczone i opisane w raporcie. Porozmawiajmy.",
    },
    back: BACK.audience,
    hero: {
      eyebrow: "Partnerstwo dla firm",
      title: "Partnerstwo z PION.ier dla firm",
      lead: "Dwa sposoby zaangażowania: program praktycznej edukacji przyrodniczej w szkołach Państwa regionu albo farma hydroponiczna w firmie. Projektujemy, dostarczamy, prowadzimy warsztaty i przygotowujemy raport z realizacji.",
      actions: [{ label: "Porozmawiajmy o partnerstwie", href: A.contact, variant: "primary" }],
      facts: [
        { value: "2", label: "kierunki współpracy" },
        { value: "≈79 kWh", label: "szacowane zużycie na miesiąc" },
        { value: "raport", label: "z realizacji do komunikacji" },
      ],
    },
    blocks: [
      {
        type: "toggle",
        heading: "Dwa kierunki współpracy",
        intro: "Wybierz model, który pasuje do celów firmy.",
        items: [
          {
            label: "Program w szkołach regionu",
            title: "Program w szkołach regionu",
            text: "Firma finansuje stanowiska PION.ier w wybranych szkołach, a my wdrażamy je razem z placówkami. Uczniowie przez cały rok prowadzą uprawy i eksperymenty. Pracownicy mogą dołączyć przy montażu albo poprowadzić zajęcia o swoim zawodzie.",
          },
          {
            label: "Farma hydroponiczna w firmie",
            title: "Farma hydroponiczna w firmie",
            text: "Projektujemy i zakładamy większą uprawę hydroponiczną w siedzibie lub zakładzie firmy, na przykład jako element działań środowiskowych, miejsce warsztatów dla pracowników albo źródło ziół do firmowej kuchni. Zalecamy projektowanie farmy razem z instalacją fotowoltaiczną i bilansem energii.",
          },
        ],
      },
      {
        type: "list",
        heading: "Co robi nasz zespół",
        variant: "check",
        items: [
          "konsultacja i projekt dopasowany do celów firmy,",
          "dobór, zamówienie i dostawa sprzętu,",
          "montaż i uruchomienie,",
          "warsztaty: hydroponika, rośliny rodzime, bioróżnorodność, zero waste, rośliny zielarskie,",
          "raport z realizacji, np. do komunikacji lub raportu społecznego.",
        ],
      },
      {
        type: "callout",
        tone: "lime",
        title: "Bez greenwashingu",
        body: [
          "PION.ier to edukacyjne, eksperymentalne mikrolaboratorium, a nie komercyjna farma. Nie twierdzimy, że uprawa hydroponiczna jest wolna od kosztów środowiskowych ani że jest automatycznie bardziej ekologiczna od rolnictwa w gruncie.",
          "Pokazujemy, jak działają nowoczesne technologie uprawy, jakich zasobów wymagają, jakie mają ograniczenia i jak można je optymalizować. Systemy hydroponiczne mogą pracować w obiegu zamkniętym, co bywa sposobem na ograniczenie strat wody wobec upraw bez recyrkulacji - wynik zależy jednak od konstrukcji, gatunku rośliny i sposobu prowadzenia uprawy, więc nie dotyczy każdej sytuacji.",
          "Największą wartością PION.ier jest to, że uczniowie sami badają te pytania - prowadzą pomiary, eksperymenty i obserwacje, łącząc wiedzę z biologii, chemii, fizyki i analizy danych.",
        ],
      },
      {
        type: "callout",
        tone: "cream",
        title: "Szacunkowe zużycie energii: od około 79 kWh miesięcznie",
        body: [
          "Szacunek dla stanowiska obejmującego dwie wieże oświetlane jedną lampą 150 W, uwzględniający wentylację i pompy. Wartość obliczona na podstawie pomiarów godzinowych i przyjętych harmonogramów pracy, a nie pełnego pomiaru miesięcznego.",
        ],
      },
      {
        type: "faq",
        heading: "Dowiedz się więcej o zużyciu energii",
        items: [
          {
            q: "Trzy konfiguracje lampy i szacunkowe zużycie",
            a: "Wszystkie wartości dotyczą kompletnego stanowiska: dwie wieże, jedna lampa LED, wentylacja i pompy. Dla lampy 150 W to ok. 79 kWh miesięcznie (ok. 44 kg CO2), dla 200 W ok. 97 kWh (ok. 54 kg CO2), a dla 300 W ok. 133 kWh (ok. 74 kg CO2). To szacunki, a nie pomiary pełnego miesiąca.",
          },
          {
            q: "Jak liczymy te wartości",
            a: "Przyjmujemy: lampa 12 godzin dziennie, wentylacja 12 godzin dziennie, pompy 24 godziny dziennie, miesiąc 30 dni. Odczyty godzinowe: lampa LED 300 W to 0,30 kWh/h, wentylacja 0,03 kWh/h, pompy 0,02 kWh/h. Emisje CO2 szacujemy wskaźnikiem KOBiZE 553 kg CO2/MWh (2024).",
          },
          {
            q: "Dlaczego mniejsza lampa nie oznacza o połowę mniejszego zużycia",
            a: "Lampa 150 W zużywa o połowę mniej energii niż lampa 300 W na poziomie samej lampy, ale całkowite zużycie systemu spada o ok. 40%, ponieważ wentylacja i pompy pracują tak samo niezależnie od mocy lampy.",
          },
          {
            q: "Co można zoptymalizować",
            a: "Dobór oświetlenia to nie tylko waty - liczą się też PPE (µmol/J), PPF, PPFD i DLI, a światło dobiera się do gatunku, fazy wzrostu i dostępu do światła naturalnego. Zużycie można ograniczać, wybierając energooszczędne LED-y o wysokim PPE, dopasowując intensywność i czas oświetlenia do roślin, stosując ściemnianie i światło naturalne tam, gdzie to możliwe, oraz mierząc realne zużycie poszczególnych elementów. Przy większych instalacjach warto rozważyć fotowoltaikę już na etapie projektu. Nie obiecujemy konkretnego poziomu oszczędności bez pomiarów.",
          },
        ],
      },
      {
        type: "steps",
        heading: "Jak zaczynamy",
        items: [
          { title: "Bezpłatna konsultacja", text: "Poznajemy cele firmy i region." },
          { title: "Propozycja projektu", text: "Liczba szkół lub skala farmy, harmonogram, zakres warsztatów i raportowania." },
          { title: "Wycena", text: "Przygotowana indywidualnie." },
          { title: "Realizacja i raport", text: "Wdrażamy projekt i dokumentujemy efekty." },
        ],
      },
      {
        type: "cta",
        heading: "Porozmawiajmy",
        text: `Telefon: ${PHONE}.`,
        actions: [
          { label: "Porozmawiajmy o partnerstwie", href: A.contact, variant: "primary" },
          { label: "Oferta i wdrożenie", href: A.offer, variant: "link" },
        ],
      },
    ],
  },

  /* ===================================================================== DOC 08 */
  institutions: {
    meta: {
      title: "PION.ier w innych placówkach - porozmawiajmy",
      description:
        "Testowaliśmy PION.ier w szkołach ponadpodstawowych. Pracujesz z młodszymi dziećmi, seniorami lub w innej placówce? Dopasujemy projekt.",
    },
    back: BACK.audience,
    hero: {
      eyebrow: "Inne placówki",
      title: "PION.ier w innych placówkach",
      lead: "Testowaliśmy PION.ier w szkołach ponadpodstawowych, ale stanowisko działa w każdym budynku i przez cały rok. Jesteśmy otwarci na pracę z innymi grupami. Nie mamy jeszcze gotowych rezultatów z takich miejsc, ale chętnie przygotujemy projekt dopasowany do Waszych uczestników.",
      actions: [{ label: "Porozmawiajmy o projekcie w Waszej placówce", href: A.contact, variant: "primary" }],
      facts: [
        { value: "5", label: "typów placówek, w których może działać" },
        { value: "cały rok", label: "niezależnie od sezonu" },
        { value: "na miarę", label: "projekt dopasowany do grupy" },
      ],
    },
    blocks: [
      {
        type: "cards",
        heading: "Gdzie może działać",
        columns: 3,
        items: [
          { title: "Szkoły podstawowe", text: "Prostsze obserwacje i pomiary, wspólne prowadzenie uprawy, pierwsze pytania badawcze. Materiały dopasujemy do wieku uczniów." },
          { title: "Domy kultury, biblioteki, świetlice", text: "Otwarte warsztaty dla dzieci, młodzieży i dorosłych. Zbiory mogą być okazją do spotkań kulinarnych." },
          { title: "Placówki dla seniorów", text: "Spokojne, regularne zajęcia z roślinami. Projekty łączące pokolenia, w których uczniowie i seniorzy prowadzą uprawę razem." },
          { title: "Placówki dla osób z niepełnosprawnościami", text: "Warsztaty terapii zajęciowej, szkoły i ośrodki specjalne. Praca z roślinami w rytmie dopasowanym do grupy. Dostępność stanowiska oceniamy z placówką przed startem." },
          { title: "Placówki resocjalizacyjne", text: "Zajęcia oparte na systematycznej opiece nad uprawą i pracy w zespole. Projekt przygotowujemy indywidualnie, z uwzględnieniem zasad bezpieczeństwa placówki." },
          {
            title: "Masz inny pomysł na wdrożenie?",
            text: "Skontaktuj się z nami i porozmawiajmy o możliwościach dostosowania PION.ier do Twojej placówki lub pomysłu.",
            action: { label: "Skontaktuj się", href: A.contact, variant: "link" },
          },
        ],
      },
      {
        type: "steps",
        heading: "Jak zaczynamy",
        items: [
          { title: "Rozmowa", text: "Bezpłatna konsultacja: kim są uczestnicy, ile macie miejsca i czasu, czego oczekujecie." },
          { title: "Propozycja projektu", text: "Konfiguracja stanowiska, plan zajęć, ewentualne warsztaty." },
          { title: "Wycena", text: "Przygotowana indywidualnie." },
          { title: "Start", text: "Dostawa, montaż i pierwsze zajęcia z naszym wsparciem." },
        ],
      },
      {
        type: "list",
        heading: "Warsztaty, które możemy poprowadzić",
        variant: "tag",
        items: [
          "Hydroponika - jak to działa",
          "Jak zacząć i utrzymać uprawę",
          "Roślinność rodzima",
          "Bioróżnorodność",
          "Zero waste",
          "Rośliny zielarskie (fitoterapia)",
        ],
        footnote: "Rośliny zielarskie: wiedza o roślinach, bez porad medycznych.",
      },
      {
        type: "cta",
        heading: "Porozmawiajmy",
        text: `Pierwsza konsultacja jest bezpłatna. Telefon: ${PHONE}.`,
        actions: [{ label: "Porozmawiajmy o projekcie w Waszej placówce", href: A.contact, variant: "primary" }],
      },
    ],
  },

  /* ===================================================================== DOC 11 */
  offer: {
    meta: {
      title: "Oferta PION.ier - wdrożenie, warsztaty i finansowanie",
      description:
        "Prowadzimy cały projekt: od doboru i dostawy sprzętu po warsztaty i raporty. Pomagamy szukać finansowania. Pierwsza konsultacja bezpłatna.",
    },
    back: BACK.process,
    hero: {
      eyebrow: "Oferta i wdrożenie",
      title: "Oferta i wdrożenie",
      lead: "Przeprowadzimy cały projekt - od doboru sprzętu po zajęcia z uczestnikami. Materiały są bezpłatne, a usługi wyceniamy po konsultacji, bo koszt zależy od konfiguracji i zakresu. Pierwsza rozmowa jest bezpłatna.",
      actions: [{ label: "Umów bezpłatną konsultację", href: A.contact, variant: "primary" }],
      facts: [
        { value: "gratis", label: "pierwsza konsultacja" },
        { value: "CC BY 4.0", label: "bezpłatne materiały Edu-Kit" },
        { value: "pod klucz", label: "cały projekt z jednej ręki" },
      ],
    },
    blocks: [
      {
        type: "timeline",
        heading: "Jak wygląda współpraca",
        items: [
          { marker: "Krok 1", title: "Bezpłatna konsultacja", text: "Rozmawiamy o placówce, uczestnikach, miejscu i celach." },
          { marker: "Krok 2", title: "Propozycja projektu i wycena", text: "Konfiguracja stanowiska, plan zajęć, zakres wsparcia." },
          { marker: "Krok 3", title: "Dobór, zamówienie i dostawa sprzętu", text: "Kompletujemy i dostarczamy wszystko, co potrzebne." },
          { marker: "Krok 4", title: "Montaż i start", text: "Stanowisko składają uczestnicy według instrukcji, z naszą pomocą." },
          { marker: "Krok 5", title: "Warsztaty i wsparcie", text: "W zakresie, który ustalimy." },
          { marker: "Krok 6", title: "Raport z realizacji", text: "Jeśli jest potrzebny, np. dla organu prowadzącego, partnera albo grantodawcy." },
        ],
      },
      {
        type: "list",
        heading: "Co jest bezpłatne",
        variant: "check",
        items: [
          "Pierwsza konsultacja.",
          "Materiały Edu-Kit - przewodnik i moduły w PDF oraz filmy, udostępnione na licencji CC BY 4.0 na początku II kwartału 2027 r.",
        ],
      },
      {
        type: "cards",
        heading: "Usługi",
        intro: "Każdą usługę wyceniamy indywidualnie.",
        columns: 3,
        items: [
          { title: "Konsultacje i projektowanie", text: "Dobór konfiguracji do miejsca i grupy. Projektowanie nowych projektów na potrzeby placówki - także poza szkołą." },
          { title: "Sprzęt", text: "Dobór produktów, zamówienie i dostawa. Rozbudowa wież dla placówek, które potrzebują większej uprawy." },
          { title: "Warsztaty tematyczne", text: "Hydroponika, jak zacząć i utrzymać uprawę, roślinność rodzima, bioróżnorodność, zero waste, rośliny zielarskie (fitoterapia) - wiedza o roślinach, bez porad medycznych." },
          { title: "Programy dla grup szczególnych", text: "Projekty dla placówek resocjalizacyjnych, seniorów oraz młodzieży z niepełnosprawnościami - przygotowywane indywidualnie razem z placówką." },
          { title: "Farmy hydroponiczne dla firm", text: "Projekt i założenie większej uprawy w firmie, z rekomendacją łączenia jej z fotowoltaiką.", action: { label: "Partnerstwa dla firm", href: A.companies, variant: "link" } },
          { title: "Raporty", text: "Raport z realizacji projektu: przebieg, uczestnicy, dane z pomiarów, w tym zużycie wody i prądu." },
        ],
      },
      {
        type: "prose",
        heading: "Pomoc w pozyskaniu finansowania",
        body: [
          "W zespole mamy doświadczenie w pisaniu wniosków grantowych, planowaniu i rozpisywaniu projektów oraz szukaniu programów i sponsorów. Jeśli placówka - zwłaszcza publiczna - ma dobry pomysł na projekt, a brakuje jej środków, możemy przygotować wniosek razem z nią.",
          "Jak się rozliczamy: opłata wstępna i wynagrodzenie zależne od efektu, czyli od naszego udziału w projekcie i wysokości pozyskanych środków. Szczegóły ustalamy indywidualnie.",
          "Czego nie obiecujemy: nie gwarantujemy pozyskania środków. Gwarantujemy rzetelną pracę nad wnioskiem.",
        ],
      },
      {
        type: "callout",
        tone: "lime",
        title: "Ile to kosztuje?",
        body: [
          "Pierwsza konsultacja jest bezpłatna. Koszt projektu zależy od liczby wież, zakresu konsultacji, warsztatów i materiałów tworzonych na zamówienie oraz od aktualnych cen sprzętu. Po rozmowie przygotujemy wycenę.",
          "Koszty utrzymania - uczciwie: szacowane zużycie prądu to ok. 79 kWh miesięcznie dla stanowiska z dwiema wieżami i jedną lampą 150 W (szacunek z pomiarów godzinowych i przyjętych harmonogramów pracy, a nie pełny pomiar miesięczny); nawozy, płyny do korekty pH, nasiona lub sadzonki na kolejne cykle; woda uzupełniana raz w tygodniu.",
        ],
      },
      {
        type: "list",
        heading: "Czego potrzeba w placówce",
        variant: "check",
        items: [
          "ok. 1 × 1 m podłogi i ok. 2 m wysokości,",
          "gniazdko elektryczne w pobliżu,",
          "temperatura pomieszczenia 18–28°C,",
          "osoba prowadząca (nauczyciel, animator, terapeuta) i grupa uczestników.",
        ],
      },
      {
        type: "faq",
        heading: "Najczęstsze pytania",
        items: [
          { q: "Czy trzeba znać się na hydroponice?", a: "Nie. Instrukcje i scenariusze prowadzą krok po kroku, a na starcie pomagamy." },
          { q: "Ile czasu zajmuje uruchomienie?", a: "Montaż trwa zwykle 30–60 minut, nasadzenia ok. 20–30 minut. Najwygodniej zrobić to w bloku dwóch lekcji albo dzień po dniu." },
          { q: "Jak często trzeba zajmować się uprawą?", a: "Raz w tygodniu: pomiar pH i EC, uzupełnienie wody. Światło i wentylację włącza timer." },
          { q: "Czy stanowisko jest bezpieczne?", a: "Instrukcje opisują zasady pracy z prądem i wodą: urządzenia elektryczne poza zasięgiem wody, przewody prowadzone po stelażu, a płyny do przygotowania i korygowania pożywki dodaje się miarkami, powoli i pod nadzorem osoby dorosłej." },
          { q: "Czy można rozbudować stanowisko?", a: "Tak. Wieże są modułowe - można dołożyć poziomy i miejsca na rośliny. Konfigurację dobieramy podczas konsultacji." },
          { q: "Ile prądu zużywa stanowisko?", a: "Szacunkowo ok. 79 kWh miesięcznie dla stanowiska z dwiema wieżami i jedną lampą 150 W (z wentylacją i pompami). To wartość oszacowana z pomiarów godzinowych i przyjętych harmonogramów pracy, a nie pomiar pełnego miesiąca." },
          { q: "Czy pracujecie poza szkołami?", a: "Tak, jesteśmy otwarci na inne placówki." },
        ],
      },
      {
        type: "cta",
        heading: "Umów bezpłatną konsultację",
        text: `Wypełnij formularz kontaktowy albo zadzwoń: ${PHONE}.`,
        actions: [
          { label: "Przejdź do formularza", href: A.contact, variant: "primary" },
          { label: "Inne placówki", href: A.institutions, variant: "link" },
        ],
      },
    ],
  },

  /* ===================================================================== DOC 13 */
  cooperation: {
    meta: {
      title: "Współpraca - uczelnie, organizacje, partnerzy | PION.ier",
      description:
        "Rozwijamy PION.ier ze szkołami, nauką, samorządami, organizacjami i biznesem. Sprawdź, w czym możemy współpracować.",
    },
    back: BACK.process,
    hero: {
      eyebrow: "Współpraca",
      title: "Współpraca",
      lead: "PION.ier rozwijamy jako projekt otwarty. Materiały są na wolnej licencji, a kolejne eksperymenty, scenariusze i wdrożenia chcemy tworzyć razem z osobami, które znają się na swojej dziedzinie lepiej niż my.",
      actions: [{ label: "Zaproponuj współpracę", href: A.contact, variant: "primary" }],
      facts: [
        { value: "CC BY 4.0", label: "materiały na wolnej licencji" },
        { value: "otwarty", label: "projekt rozwijany wspólnie" },
        { value: "4", label: "typy partnerów + firmy" },
      ],
    },
    blocks: [
      {
        type: "split",
        heading: "Typy partnerów",
        intro: "Z każdym typem partnera szukamy czegoś innego i co innego możemy zaoferować.",
        seekLabel: "Czego szukamy",
        offerLabel: "Co możemy dać",
        items: [
          {
            title: "Uczelnie i naukowcy",
            seek: "Propozycji nowych eksperymentów, recenzji protokołów, współpracy przy popularyzacji nauki wśród uczniów.",
            offer: "Kontakt z uczniami w momencie, gdy wybierają kierunek studiów, i stanowiska, na których eksperymenty prowadzi się w tych samych warunkach. Moduł Badawczy powstał z udziałem dr inż. Małgorzaty Czernickiej, prof. Uniwersytetu Rolniczego w Krakowie.",
          },
          {
            title: "Organizacje pozarządowe",
            seek: "Organizacji, które chcą prowadzić zajęcia z PION.ier w swoich placówkach albo włączyć go do własnych projektów.",
            offer: "Otwarte materiały (CC BY 4.0), wsparcie przy wdrożeniu i warsztaty.",
          },
          {
            title: "Partnerzy technologiczni",
            seek: "Dostawców sprzętu do hydroponiki, oświetlenia i pomiarów, firm zajmujących się czujnikami i rejestracją danych, instalatorów fotowoltaiki.",
            offer: "Testy w warunkach szkolnych i informację zwrotną od nauczycieli i uczniów.",
          },
          {
            title: "Instytucje finansujące i sponsorzy",
            seek: "Wsparcia dla placówek, które chcą wdrożyć PION.ier, a nie mają na to środków.",
            offer: "Opisany program, raporty z realizacji i dane z pomiarów.",
          },
        ],
      },
      {
        type: "cards",
        heading: "A także firmy",
        columns: 2,
        items: [
          {
            title: "Firmy",
            text: "Program w szkołach regionu albo farma hydroponiczna w firmie.",
            action: { label: "Partnerstwa dla firm", href: A.companies, variant: "link" },
          },
        ],
      },
      {
        type: "cta",
        heading: "Masz pomysł na współpracę?",
        text: "Napisz, kogo reprezentujesz i co proponujesz. Odpowiemy i umówimy rozmowę.",
        actions: [{ label: "Zaproponuj współpracę", href: A.contact, variant: "primary" }],
      },
    ],
  },

  /* ===================================================================== DOC 14 */
  about: {
    meta: {
      title: "O projekcie PION.ier - zespół i historia",
      description: "Kto tworzy PION.ier, jak powstał w programie Greenowacje i kto wspiera rozwój mikrolaboratorium.",
    },
    back: BACK.about,
    hero: {
      eyebrow: "O projekcie",
      title: "O projekcie",
      lead: "PION.ier to połączenie „pionu” - uprawy wertykalnej - i „pioniera”. Uczniowie w projekcie są PION.ierami: obserwują, mierzą, porównują i szukają odpowiedzi.",
      actions: [{ label: "Skontaktuj się z zespołem", href: A.contact, variant: "primary" }],
      facts: [
        { value: "3", label: "osoby tworzące projekt" },
        { value: "Greenowacje", label: "program, w którym powstał" },
        { value: "2026", label: "pierwsze testy z uczniami" },
        { value: "CC BY 4.0", label: "licencja materiałów" },
      ],
    },
    blocks: [
      {
        type: "timeline",
        heading: "Jak powstał PION.ier",
        items: [
          { marker: "Początek", title: "Rozmowy z nauczycielami i uczniami", text: "Nauczyciele mówili o braku czasu, miejsca i gotowych narzędzi. Uczniowie - że najlepiej uczą się wtedy, gdy mogą coś zrobić i zobaczyć efekt." },
          { marker: "Pierwsza wersja", title: "Samowystarczalny ogród wertykalny", text: "Projekt przygotowany w programie Greenowacje. Z czasem uznałyśmy, że najważniejsze jest nie samo uprawianie, ale to, czego uczniowie mogą się nauczyć, badając rośliny. Tak powstało mikrolaboratorium z programem zajęć i eksperymentów." },
          { marker: "2026", title: "Testy i materiały", text: "Przetestowałyśmy stanowisko z uczniami, poprawiłyśmy konfigurację i opracowałyśmy materiały." },
        ],
      },
      {
        type: "cards",
        heading: "Zespół",
        columns: 3,
        items: [
          { title: "Edyta Mebratu", text: "Socjolożka. Pracowała jako rekruterka i researcherka w międzynarodowych firmach technologicznych. Zna rynek rozwiązań ogrodniczych i dostawców w Polsce i Europie. W projekcie odpowiada za projektowanie rozwiązań, research i materiały cyfrowe." },
          { title: "Aleksandra Traczuk", text: "Prawniczka. Członkini zarządu Fundacji Pracownia Zmiany - koordynuje projekty, pisze i rozlicza wnioski grantowe. Współpracuje z administracją publiczną. W projekcie odpowiada za analizy prawne, koordynację i kontakt z instytucjami." },
          { title: "Katarzyna Cichecka", text: "Magister inżynier technologii żywności i żywienia człowieka (SGGW). Od 2003 r. uczy przedmiotów zawodowych w technikum: żywienia, gastronomii, hotelarstwa i technologii żywności. Prowadzi firmę ogrodniczo-budowlaną. Uczy się zielarstwa. W projekcie wnosi praktykę nauczycielską i wiedzę o żywności." },
        ],
      },
      {
        type: "list",
        heading: "Współpraca",
        variant: "bullet",
        items: [
          "**Współpraca merytoryczna:** dr inż. Małgorzata Czernicka, prof. Uniwersytetu Rolniczego w Krakowie - autorka Modułu Badawczego.",
          "**Oprawa graficzna materiałów:** Adrianna Nowosad.",
        ],
      },
      {
        type: "prose",
        heading: "Program Greenowacje",
        body: [
          "PION.ier powstał w programie GREENOWACJE! Generator pomysłów dla „zielonych” innowacji, który wspiera tworzenie i testowanie innowacji społecznych w obszarze zielonej transformacji.",
        ],
      },
      {
        type: "callout",
        tone: "cream",
        title: "Licencja materiałów",
        body: [
          "Materiały PION.ier są udostępnione na licencji CC BY 4.0. Można je kopiować, drukować i przerabiać, podając autorki i informację o programie Greenowacje.",
        ],
      },
      {
        type: "cta",
        heading: "Porozmawiajmy o PION.ier",
        text: "Napisz do zespołu - odpowiemy z propozycją pierwszego kroku.",
        actions: [{ label: "Skontaktuj się z zespołem", href: A.contact, variant: "primary" }],
      },
    ],
  },

  /* ============================================= SOLUTION subpage (moved table) */
  solution: {
    meta: {
      title: "Rozwiązanie PION.ier - mikrolaboratorium hydroponiczne",
      description:
        "Modułowe, mobilne stanowisko edukacyjno-badawcze do całorocznych upraw hydroponicznych i eksperymentów w kontrolowanych warunkach.",
    },
    back: BACK.solution,
    hero: {
      eyebrow: "Rozwiązanie",
      title: "Mikrolaboratorium, które mieści się w jednej sali",
      lead: "Modułowe, mobilne stanowisko edukacyjno-badawcze do całorocznych upraw hydroponicznych i eksperymentów w kontrolowanych warunkach. Zestaw obejmuje dwie wieże hydroponiczne.",
      actions: [{ label: "Umów bezpłatną konsultację", href: A.contact, variant: "primary" }],
      facts: [
        { value: "2", label: "wieże hydroponiczne w zestawie" },
        { value: "25", label: "miejsc na rośliny w wieży" },
        { value: "1 sala", label: "mieści się w jednym pomieszczeniu" },
        { value: "cały rok", label: "uprawa niezależna od sezonu" },
      ],
    },
    blocks: [
      {
        type: "cards",
        heading: "Z czego składa się stanowisko",
        columns: 3,
        items: [
          { title: "Wieża hydroponiczna", text: "25 miejsc na rośliny, uprawa bez gleby dzięki obiegowi wody z pożywką." },
          { title: "Oświetlenie LED full spectrum", text: "Światło do fotosyntezy niezależnie od warunków zewnętrznych." },
          { title: "Namiot uprawowy", text: "Kontrolowana przestrzeń: światło, temperatura, wilgotność." },
          { title: "Wentylacja", text: "Wymiana powietrza i stabilne warunki." },
          { title: "Napowietrzanie", text: "Więcej tlenu dla systemu korzeniowego." },
          { title: "Elementy bezpieczeństwa", text: "Przedłużacze, mocowania, prowadzenie przewodów." },
        ],
      },
      {
        type: "steps",
        heading: "Jak to działa",
        items: [
          { title: "Obieg wody", text: "Pompa tłoczy wodę z pożywką na górę wieży, a ta spływa z powrotem do zbiornika." },
          { title: "Uprawa bez gleby", text: "Rośliny rosną bez gleby, a korzenie mają stały dostęp do wody i składników mineralnych." },
          { title: "Mobilność", text: "Stanowisko jest mobilne - może stanąć w sali lub na korytarzu." },
        ],
      },
      {
        type: "cta",
        heading: "Zobacz, jak wdrożyć PION.ier",
        text: "Pełną dokumentację i materiały przygotowujemy. Na start wystarczy rozmowa.",
        actions: [
          { label: "Umów bezpłatną konsultację", href: A.contact, variant: "primary" },
          { label: "Oferta i wdrożenie", href: A.offer, variant: "link" },
        ],
      },
    ],
  },
};

export default plSubpages;
