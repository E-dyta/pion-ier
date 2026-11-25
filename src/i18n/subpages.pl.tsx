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

const PHONE = "+48 512 971 958 (pon.–pt., 10:00–16:00)";

const plSubpages: SubpagesContent = {
  /* ===================================================================== DOC 05 */
  schools: {
    meta: {
      title: "Hydroponika w szkole — zajęcia i eksperymenty | PION.ier",
      description:
        "Uczniowie montują stanowisko, prowadzą uprawę i eksperymenty. Nauczyciel dostaje gotowe scenariusze i instrukcje. Sprawdź, jak zacząć.",
    },
    hero: {
      eyebrow: "PION.ier w szkole",
      title: "PION.ier w szkole",
      lead: "Zajęcia, na których uczniowie sami budują i prowadzą uprawę, mierzą parametry i sprawdzają własne hipotezy. Nauczyciel ma do tego gotowy program — nie musi znać się na hydroponice.",
      actions: [
        { label: "Umów bezpłatną konsultację dla szkoły", href: A.contact, variant: "primary" },
        { label: "Powiadom mnie o materiałach", href: A.materials, variant: "link" },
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
          "„Czas, czas… nas nauczycieli ogranicza za każdym razem — i procedury, przestrzeń.” — nauczyciel/ka",
          "„To fajne, bo inaczej się zapamiętuje — jak się dotyka, wącha, widzi.” — uczeń/uczennica",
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
          "Analizują dane — rysują wykresy, sprawdzają hipotezę i zastanawiają się, co zrobić inaczej.",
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
          "organizację pracy — role, czasy etapów, listę materiałów, checklisty,",
          "wiedzę do lekcji — e-book o hydroponice, roślinach rodzimych, bioróżnorodności i zielonych zawodach,",
          "wsparcie zespołu PION.ier przy starcie i warsztaty tematyczne, jeśli są potrzebne.",
        ],
      },
      {
        type: "table",
        heading: "Jak może wyglądać semestr z PION.ier",
        columns: ["Etap", "Zajęcia"],
        rows: [
          ["Tydzień 1–2", "Scenariusze 1–3: skąd bierze się żywność, bioróżnorodność, jak działa hydroponika"],
          ["Tydzień 3", "Montaż stanowiska i nasadzenia (najlepiej blok dwóch lekcji)"],
          ["Tydzień 4", "Scenariusz 5 albo protokół z Modułu Badawczego: projektowanie eksperymentu"],
          ["Tydzień 5–8", "Obserwacje: 5–10 minut tygodniowo, plus wybrane scenariusze (uprawy współrzędne, smart farming)"],
          ["Tydzień 9", "Analiza wyników eksperymentu"],
          ["Tydzień 10", "Scenariusze 6 i 9: kompetencje i zielone zawody"],
        ],
        note: "To propozycja. Scenariusze można dobierać i przestawiać.",
      },
      {
        type: "cards",
        heading: "W liceum i w technikum",
        columns: 2,
        items: [
          {
            title: "Liceum",
            text: "Najwięcej korzyści dla klas o profilu biologiczno-chemicznym i matematyczno-przyrodniczym. Eksperymenty uczą pracy z hipotezą, zmiennymi i danymi, a lekcje o zawodach i kierunkach studiów pomagają w wyborze dalszej drogi.",
          },
          {
            title: "Technikum i szkoła branżowa",
            text: "Dla profili związanych z żywieniem, gastronomią, technologią żywności, rolnictwem i ochroną środowiska. Zioła i warzywa liściowe z własnej uprawy można wykorzystać w pracowni. Uczniowie poznają technologię, której branża zaczyna używać.",
          },
        ],
      },
      {
        type: "list",
        heading: "Ile to wymaga pracy",
        variant: "bullet",
        items: [
          "Na start: przeczytanie Przewodnika i Modułu Operacyjnego, wybór miejsca, lekcja wprowadzająca, montaż (30–60 minut) i nasadzenia.",
          "Co tydzień: krótki serwis — pomiar pH i EC, uzupełnienie wody, notatki. Część zadań mogą przejąć uczniowie.",
          "Podczas eksperymentu: 5–10 minut obserwacji tygodniowo i jedna lekcja podsumowująca.",
          "Światło i wentylację włącza timer, więc stanowisko nie wymaga codziennej obsługi.",
        ],
      },
      {
        type: "prose",
        heading: "Bezpieczeństwo",
        body: [
          "Instrukcje opisują zasady pracy przy urządzeniach elektrycznych i wodzie: gdzie stawiać urządzenia, jak prowadzić przewody, czego nie robić. Płyny do korekty pH dozuje nauczyciel. Przed montażem grupa omawia zasady bezpieczeństwa, a nauczyciel na końcu sprawdza i odbiera stanowisko.",
        ],
      },
      {
        type: "faq",
        heading: "Pytania dyrektorów",
        items: [
          { q: "Ile to kosztuje?", a: "Koszt zależy od konfiguracji i zakresu wsparcia. Pierwsza konsultacja jest bezpłatna — po niej przygotujemy wycenę." },
          { q: "Skąd wziąć środki?", a: "Jeśli szkoła jest publiczna i ma pomysł na projekt, możemy wspólnie poszukać programów i sponsorów oraz przygotować wniosek. Nie gwarantujemy pozyskania środków, ale wnosimy doświadczenie w pisaniu wniosków i planowaniu projektów." },
          { q: "Ile miejsca potrzeba?", a: "Ok. 1 × 1 m podłogi, ok. 2 m wysokości i gniazdko elektryczne. Wystarczy sala lekcyjna, pracownia albo korytarz." },
          { q: "Kto zajmuje się stanowiskiem?", a: "Nauczyciel prowadzący z uczniami. Role są opisane w Module Operacyjnym." },
          { q: "Czy to działa z młodszymi uczniami?", a: "Testowaliśmy PION.ier w szkole ponadpodstawowej. Jesteśmy otwarci na pracę z młodszymi uczniami — porozmawiajmy, jak dopasować materiały." },
        ],
      },
      {
        type: "prose",
        heading: "Z pilotażu",
        body: [
          "W czerwcu i lipcu 2026 r. uczniowie szkoły ponadpodstawowej zmontowali pierwsze stanowisko i przeprowadzili przesadzanie roślin. Ich doświadczenia pomogły nam poprawić instrukcje i zmienić konfigurację na dwie niskie wieże.",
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
    hero: {
      eyebrow: "PION.ier dla samorządów",
      title: "PION.ier dla samorządów",
      lead: "Powtarzalny model praktycznej edukacji przyrodniczej dla szkół, domów kultury i placówek społecznych. Proponujemy etapy wdrożenia i wskaźniki do monitorowania efektów, a nasz zespół przeprowadzi projekt i pomoże w pozyskaniu finansowania.",
      actions: [{ label: "Umów bezpłatną konsultację dla gminy", href: A.contact, variant: "primary" }],
    },
    blocks: [
      {
        type: "prose",
        heading: "Zamiast jednorazowych akcji — program, który trwa",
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
          { title: "Szkoły", text: "Licea, technika i szkoły branżowe — szczególnie profile związane z żywieniem, gastronomią, rolnictwem i ochroną środowiska. Uczniowie prowadzą eksperymenty i pracują z danymi. Ten model testowaliśmy w praktyce." },
          { title: "Instytucje kultury i edukacji nieformalnej", text: "Domy kultury, biblioteki, świetlice, miejsca aktywności lokalnej. Stanowisko może być miejscem otwartych warsztatów, a zbiory — okazją do spotkań kulinarnych dla mieszkańców. Możliwe zastosowanie, jeszcze nietestowane." },
          { title: "Placówki społeczne i opiekuńcze", text: "Domy pomocy społecznej, warsztaty terapii zajęciowej, dzienne domy seniora. Zajęcia z roślinami i projekty łączące pokolenia, np. uczniowie pomagający seniorom w prowadzeniu uprawy. Możliwe zastosowanie, jeszcze nietestowane." },
        ],
      },
      {
        type: "steps",
        heading: "Wdrażanie etapami",
        intro: "Proponujemy zacząć od małej skali i rozszerzać program na podstawie danych.",
        items: [
          { title: "Etap 1 — pilotaż (miesiące 1–6)", text: "2–3 stanowiska w wybranych placówkach, np. w liceum i domu kultury. Kadra poznaje rozwiązanie, a gmina zbiera pierwsze obserwacje." },
          { title: "Etap 2 — ewaluacja (miesiące 7–12)", text: "Zakończenie pierwszego cyklu, raport z realizacji. Zbiory mogą trafić na lokalne wydarzenia lub warsztaty międzyszkolne." },
          { title: "Etap 3 — rozszerzenie (rok 2)", text: "Kolejne placówki. Liderzy z pilotażu wspierają nowe zespoły. Możliwy jest międzyszkolny konkurs, np. na najlepsze wyniki przy najmniejszym zużyciu wody i energii (w przygotowaniu)." },
          { title: "Etap 4 — program gminny (rok 3 i dalej)", text: "Na podstawie zebranych danych gmina może włączyć program do lokalnych strategii i ubiegać się o dofinansowanie zewnętrzne." },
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
        type: "list",
        heading: "Jak mierzyć efekty — ilościowe",
        variant: "bullet",
        intro: "Proponujemy wskaźniki, które gmina może uzgodnić z placówkami.",
        items: [
          "liczba placówek i uczestników,",
          "liczba i rodzaj przeprowadzonych eksperymentów,",
          "zużycie wody i energii mierzone na stanowiskach.",
        ],
      },
      {
        type: "list",
        heading: "Jak mierzyć efekty — jakościowe",
        variant: "bullet",
        intro: "Ankiety i karty obserwacji:",
        items: [
          "czy uczniowie potrafią samodzielnie zebrać i zinterpretować dane z uprawy,",
          "czy rozumieją zależności między sposobem uprawy a zasobami,",
          "czy materiały skróciły nauczycielom czas przygotowania zajęć.",
        ],
        footnote: "To propozycje celów ewaluacji, a nie wyniki. Karty obserwacji są częścią materiałów.",
      },
      {
        type: "callout",
        tone: "lime",
        title: "Ile to kosztuje",
        body: [
          "Koszt zależy od liczby placówek i wież, zakresu wsparcia, warsztatów i aktualnych cen sprzętu. Na bezpłatnej konsultacji ustalimy zakres i przygotujemy wycenę.",
          "Uczciwie o kosztach eksploatacji: stanowisko zużywa ok. 4,8 kWh prądu na dobę (nasz pomiar przy 12 godzinach oświetlenia). Do tego dochodzą nawozy, płyny pH i nasiona na kolejne cykle.",
        ],
      },
      {
        type: "prose",
        heading: "Stan pilotażu",
        body: [
          "PION.ier powstał w programie Greenowacje. Pierwsze stanowisko uruchomili uczniowie szkoły ponadpodstawowej w czerwcu 2026 r. Wyniki testów opublikujemy po ich opracowaniu.",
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
        "Program w szkołach Twojego regionu albo farma hydroponiczna w firmie — zaprojektowane, dostarczone i opisane w raporcie. Porozmawiajmy.",
    },
    hero: {
      eyebrow: "Partnerstwo dla firm",
      title: "Partnerstwo z PION.ier dla firm",
      lead: "Dwa sposoby zaangażowania: program praktycznej edukacji przyrodniczej w szkołach Państwa regionu albo farma hydroponiczna w firmie. Projektujemy, dostarczamy, prowadzimy warsztaty i przygotowujemy raport z realizacji.",
      actions: [{ label: "Porozmawiajmy o partnerstwie", href: A.contact, variant: "primary" }],
    },
    blocks: [
      {
        type: "cards",
        heading: "Dwa kierunki współpracy",
        columns: 2,
        items: [
          { title: "Program w szkołach regionu", text: "Firma finansuje stanowiska PION.ier w wybranych szkołach, a my wdrażamy je razem z placówkami. Uczniowie przez cały rok prowadzą uprawy i eksperymenty. Pracownicy mogą dołączyć przy montażu albo poprowadzić zajęcia o swoim zawodzie." },
          { title: "Farma hydroponiczna w firmie", text: "Projektujemy i zakładamy większą uprawę hydroponiczną w siedzibie lub zakładzie firmy, na przykład jako element działań środowiskowych, miejsce warsztatów dla pracowników albo źródło ziół do firmowej kuchni. Zalecamy projektowanie farmy razem z instalacją fotowoltaiczną i bilansem energii." },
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
          "Mówimy wprost, co uprawa hydroponiczna daje, a czego nie. Zużywa zwykle znacznie mniej wody niż uprawa w gruncie, ale pod lampami potrzebuje prądu. Jedno szkolne stanowisko zużywa ok. 4,8 kWh na dobę. W raportach z realizacji proponujemy podawać oba zużycia — zmierzone na stanowisku, a nie szacowane.",
          "Dzięki temu firma może opisać swoje zaangażowanie rzetelnie i bez obietnic, których nie da się obronić.",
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
      title: "PION.ier w innych placówkach — porozmawiajmy",
      description:
        "Testowaliśmy PION.ier w szkole ponadpodstawowej. Pracujesz z młodszymi dziećmi, seniorami lub w innej placówce? Dopasujemy projekt.",
    },
    hero: {
      eyebrow: "Inne placówki",
      title: "PION.ier w innych placówkach",
      lead: "Testowaliśmy PION.ier w szkole ponadpodstawowej, ale stanowisko działa w każdym budynku i przez cały rok. Jesteśmy otwarci na pracę z innymi grupami. Nie mamy jeszcze gotowych rezultatów z takich miejsc, ale chętnie przygotujemy projekt dopasowany do Waszych uczestników.",
      actions: [{ label: "Porozmawiajmy o projekcie w Waszej placówce", href: A.contact, variant: "primary" }],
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
        variant: "bullet",
        items: [
          "hydroponika — jak to działa,",
          "jak zacząć i utrzymać uprawę,",
          "roślinność rodzima,",
          "bioróżnorodność,",
          "zero waste,",
          "rośliny zielarskie (fitoterapia) — wiedza o roślinach, bez porad medycznych.",
        ],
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
      title: "Oferta PION.ier — wdrożenie, warsztaty i finansowanie",
      description:
        "Prowadzimy cały projekt: od doboru i dostawy sprzętu po warsztaty i raporty. Pomagamy szukać finansowania. Pierwsza konsultacja bezpłatna.",
    },
    hero: {
      eyebrow: "Oferta i wdrożenie",
      title: "Oferta i wdrożenie",
      lead: "Przeprowadzimy cały projekt — od doboru sprzętu po zajęcia z uczestnikami. Materiały są bezpłatne, a usługi wyceniamy po konsultacji, bo koszt zależy od konfiguracji i zakresu. Pierwsza rozmowa jest bezpłatna.",
      actions: [{ label: "Umów bezpłatną konsultację", href: A.contact, variant: "primary" }],
    },
    blocks: [
      {
        type: "steps",
        heading: "Jak wygląda współpraca",
        items: [
          { title: "Bezpłatna konsultacja", text: "Rozmawiamy o placówce, uczestnikach, miejscu i celach." },
          { title: "Propozycja projektu i wycena", text: "Konfiguracja stanowiska, plan zajęć, zakres wsparcia." },
          { title: "Dobór, zamówienie i dostawa sprzętu", text: "Kompletujemy i dostarczamy wszystko, co potrzebne." },
          { title: "Montaż i start", text: "Stanowisko składają uczestnicy według instrukcji, z naszą pomocą." },
          { title: "Warsztaty i wsparcie", text: "W zakresie, który ustalimy." },
          { title: "Raport z realizacji", text: "Jeśli jest potrzebny, np. dla organu prowadzącego, partnera albo grantodawcy." },
        ],
      },
      {
        type: "list",
        heading: "Co jest bezpłatne",
        variant: "check",
        items: [
          "Pierwsza konsultacja.",
          "Materiały Edu-Kit — przewodnik i moduły w PDF oraz filmy, udostępnione na licencji CC BY 4.0 na początku II kwartału 2027 r.",
        ],
      },
      {
        type: "cards",
        heading: "Usługi",
        intro: "Każdą usługę wyceniamy indywidualnie.",
        columns: 3,
        items: [
          { title: "Konsultacje i projektowanie", text: "Dobór konfiguracji do miejsca i grupy. Projektowanie nowych projektów na potrzeby placówki — także poza szkołą." },
          { title: "Sprzęt", text: "Dobór produktów, zamówienie i dostawa. Rozbudowa wież dla placówek, które potrzebują większej uprawy." },
          { title: "Warsztaty tematyczne", text: "Hydroponika, jak zacząć i utrzymać uprawę, roślinność rodzima, bioróżnorodność, zero waste, rośliny zielarskie (fitoterapia) — wiedza o roślinach, bez porad medycznych." },
          { title: "Programy dla grup szczególnych", text: "Projekty dla placówek resocjalizacyjnych, seniorów oraz młodzieży z niepełnosprawnościami — przygotowywane indywidualnie razem z placówką." },
          { title: "Farmy hydroponiczne dla firm", text: "Projekt i założenie większej uprawy w firmie, z rekomendacją łączenia jej z fotowoltaiką.", action: { label: "Partnerstwa dla firm", href: A.companies, variant: "link" } },
          { title: "Raporty", text: "Raport z realizacji projektu: przebieg, uczestnicy, dane z pomiarów, w tym zużycie wody i prądu." },
        ],
      },
      {
        type: "prose",
        heading: "Pomoc w pozyskaniu finansowania",
        body: [
          "W zespole mamy doświadczenie w pisaniu wniosków grantowych, planowaniu i rozpisywaniu projektów oraz szukaniu programów i sponsorów. Jeśli placówka — zwłaszcza publiczna — ma dobry pomysł na projekt, a brakuje jej środków, możemy przygotować wniosek razem z nią.",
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
          "Koszty utrzymania — uczciwie: prąd ok. 4,8 kWh na dobę przy 12 godzinach oświetlenia (nasz pomiar); nawozy, płyny do korekty pH, nasiona lub sadzonki na kolejne cykle; woda uzupełniana raz w tygodniu.",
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
          { q: "Czy stanowisko jest bezpieczne?", a: "Instrukcje opisują zasady pracy z prądem i wodą: urządzenia elektryczne poza zasięgiem wody, przewody prowadzone po stelażu, płyny do korekty pH dozuje dorosły." },
          { q: "Czy można rozbudować stanowisko?", a: "Tak. Wieże są modułowe — można dołożyć poziomy i miejsca na rośliny. Konfigurację dobieramy podczas konsultacji." },
          { q: "Ile prądu zużywa stanowisko?", a: "Ok. 4,8 kWh na dobę przy 12 godzinach oświetlenia. W roku szkolnym to trochę mniej, niż zużywa przeciętne gospodarstwo domowe." },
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
      title: "Współpraca — uczelnie, organizacje, partnerzy | PION.ier",
      description:
        "Rozwijamy PION.ier ze szkołami, nauką, samorządami, organizacjami i biznesem. Sprawdź, w czym możemy współpracować.",
    },
    hero: {
      eyebrow: "Współpraca",
      title: "Współpraca",
      lead: "PION.ier rozwijamy jako projekt otwarty. Materiały są na wolnej licencji, a kolejne eksperymenty, scenariusze i wdrożenia chcemy tworzyć razem z osobami, które znają się na swojej dziedzinie lepiej niż my.",
      actions: [{ label: "Zaproponuj współpracę", href: A.contact, variant: "primary" }],
    },
    blocks: [
      {
        type: "cards",
        heading: "Typy partnerów",
        columns: 2,
        items: [
          { title: "Uczelnie i naukowcy", text: "**Czego szukamy:** propozycji nowych eksperymentów, recenzji protokołów, współpracy przy popularyzacji nauki wśród uczniów. **Co możemy dać:** kontakt z uczniami w momencie, gdy wybierają kierunek studiów, i stanowiska, na których eksperymenty prowadzi się w tych samych warunkach. Moduł Badawczy powstał z udziałem dr inż. Małgorzaty Czernickiej, prof. Uniwersytetu Rolniczego w Krakowie." },
          { title: "Organizacje pozarządowe", text: "**Czego szukamy:** organizacji, które chcą prowadzić zajęcia z PION.ier w swoich placówkach albo włączyć go do własnych projektów. **Co możemy dać:** otwarte materiały (CC BY 4.0), wsparcie przy wdrożeniu i warsztaty." },
          { title: "Partnerzy technologiczni", text: "**Czego szukamy:** dostawców sprzętu do hydroponiki, oświetlenia i pomiarów, firm zajmujących się czujnikami i rejestracją danych, instalatorów fotowoltaiki. **Co możemy dać:** testy w warunkach szkolnych i informację zwrotną od nauczycieli i uczniów." },
          { title: "Instytucje finansujące i sponsorzy", text: "**Czego szukamy:** wsparcia dla placówek, które chcą wdrożyć PION.ier, a nie mają na to środków. **Co możemy dać:** opisany program, raporty z realizacji i dane z pomiarów." },
          { title: "Firmy", text: "Program w szkołach regionu albo farma hydroponiczna w firmie.", action: { label: "Partnerstwa dla firm", href: A.companies, variant: "link" } },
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
      title: "O projekcie PION.ier — zespół i historia",
      description: "Kto tworzy PION.ier, jak powstał w programie Greenowacje i kto wspiera rozwój mikrolaboratorium.",
    },
    hero: {
      eyebrow: "O projekcie",
      title: "O projekcie",
      lead: "PION.ier to połączenie „pionu” — uprawy wertykalnej — i „pioniera”. Uczniowie w projekcie są PION.ierami: obserwują, mierzą, porównują i szukają odpowiedzi.",
      actions: [{ label: "Skontaktuj się z zespołem", href: A.contact, variant: "primary" }],
    },
    blocks: [
      {
        type: "prose",
        heading: "Jak powstał PION.ier",
        body: [
          "Zaczęło się od rozmów z nauczycielami i uczniami. Nauczyciele mówili o braku czasu, miejsca i gotowych narzędzi. Uczniowie — że najlepiej uczą się wtedy, gdy mogą coś zrobić i zobaczyć efekt.",
          "Pierwsza wersja projektu, przygotowana w programie Greenowacje, zakładała samowystarczalny ogród wertykalny. Z czasem uznałyśmy, że najważniejsze jest nie samo uprawianie, ale to, czego uczniowie mogą się nauczyć, badając rośliny. Tak powstało mikrolaboratorium z programem zajęć i eksperymentów.",
          "W 2026 r. przetestowałyśmy stanowisko z uczniami, poprawiłyśmy konfigurację i opracowałyśmy materiały.",
        ],
      },
      {
        type: "cards",
        heading: "Zespół",
        columns: 3,
        items: [
          { title: "Edyta Mebratu", text: "Socjolożka. Pracowała jako rekruterka i researcherka w międzynarodowych firmach technologicznych. Zna rynek rozwiązań ogrodniczych i dostawców w Polsce i Europie. W projekcie odpowiada za projektowanie rozwiązań, research i materiały cyfrowe." },
          { title: "Aleksandra Traczuk", text: "Prawniczka. Członkini zarządu Fundacji Pracownia Zmiany — koordynuje projekty, pisze i rozlicza wnioski grantowe. Współpracuje z administracją publiczną. W projekcie odpowiada za analizy prawne, koordynację i kontakt z instytucjami." },
          { title: "Katarzyna Cichecka", text: "Magister inżynier technologii żywności i żywienia człowieka (SGGW). Od 2003 r. uczy przedmiotów zawodowych w technikum: żywienia, gastronomii, hotelarstwa i technologii żywności. Prowadzi firmę ogrodniczo-budowlaną. Uczy się zielarstwa. W projekcie wnosi praktykę nauczycielską i wiedzę o żywności." },
        ],
      },
      {
        type: "list",
        heading: "Współpraca",
        variant: "bullet",
        items: [
          "**Współpraca merytoryczna:** dr inż. Małgorzata Czernicka, prof. Uniwersytetu Rolniczego w Krakowie — autorka Modułu Badawczego.",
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
        type: "prose",
        heading: "Licencja materiałów",
        body: [
          "Materiały PION.ier są udostępnione na licencji CC BY 4.0. Można je kopiować, drukować i przerabiać, podając autorki i informację o programie Greenowacje.",
        ],
      },
      {
        type: "cta",
        heading: "Porozmawiajmy o PION.ier",
        text: "Napisz do zespołu — odpowiemy z propozycją pierwszego kroku.",
        actions: [{ label: "Skontaktuj się z zespołem", href: A.contact, variant: "primary" }],
      },
    ],
  },

  /* ============================================= SOLUTION subpage (moved table) */
  solution: {
    meta: {
      title: "Rozwiązanie PION.ier — mikrolaboratorium hydroponiczne",
      description:
        "Modułowe, mobilne stanowisko edukacyjno-badawcze do całorocznych upraw hydroponicznych i eksperymentów w kontrolowanych warunkach.",
    },
    hero: {
      eyebrow: "Rozwiązanie",
      title: "Mikrolaboratorium, które mieści się w jednej sali",
      lead: "Modułowe, mobilne stanowisko edukacyjno-badawcze do całorocznych upraw hydroponicznych i eksperymentów w kontrolowanych warunkach. Zestaw obejmuje dwie wieże hydroponiczne.",
      actions: [{ label: "Umów bezpłatną konsultację", href: A.contact, variant: "primary" }],
    },
    blocks: [
      {
        type: "table",
        heading: "Z czego składa się stanowisko",
        columns: ["Element", "Funkcja"],
        rows: [
          ["Wieża hydroponiczna", "25 miejsc na rośliny, uprawa bez gleby dzięki obiegowi wody z pożywką"],
          ["Oświetlenie LED full spectrum", "światło do fotosyntezy niezależnie od warunków zewnętrznych"],
          ["Namiot uprawowy", "kontrolowana przestrzeń: światło, temperatura, wilgotność"],
          ["Wentylacja", "wymiana powietrza i stabilne warunki"],
          ["Napowietrzanie", "więcej tlenu dla systemu korzeniowego"],
          ["Elementy bezpieczeństwa", "przedłużacze, mocowania, prowadzenie przewodów"],
        ],
        note: "Zestaw obejmuje dwie wieże hydroponiczne.",
      },
      {
        type: "list",
        heading: "Jak to działa",
        variant: "bullet",
        items: [
          "Pompa tłoczy wodę z pożywką na górę wieży, a ta spływa z powrotem do zbiornika.",
          "Rośliny rosną bez gleby, a korzenie mają stały dostęp do wody i składników mineralnych.",
          "Stanowisko jest mobilne — może stanąć w sali lub na korytarzu.",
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
