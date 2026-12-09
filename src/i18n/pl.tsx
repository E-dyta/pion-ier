import type { ReactNode } from "react";
import plSubpages from "./subpages.pl";

/**
 * Polish copy (default language, served at "/").
 * This object defines the shape every other language must follow.
 */
const pl = {
  lang: "pl" as "pl" | "en",
  ogLocale: "pl_PL",

  meta: {
    title: "PION.ier - mobilne mikrolaboratorium hydroponiczne dla edukacji",
    description:
      "PION.ier to mobilne mikrolaboratorium hydroponiczne z kompletem materiałów edukacyjnych. Wdrażamy je w szkołach, instytucjach i społecznościach lokalnych - razem z samorządami i partnerami biznesowymi.",
  },

  /** Section anchors (used in the URL hash). */
  ids: {
    top: "top",
    about: "o-projekcie",
    audience: "zastosowania",
    cooperation: "wspolpraca",
    process: "jak-wspolpracujemy",
    solution: "rozwiazanie",
    materials: "materialy",
    results: "rezultaty",
    team: "zespol",
    contact: "kontakt",
  },

  skipLink: "Przejdź do treści",

  header: {
    home: "PION.ier - strona główna",
    openMenu: "Otwórz menu",
    closeMenu: "Zamknij menu",
    navLabel: "Główna nawigacja",
    nav: {
      about: "O projekcie",
      audience: "Zastosowania",
      cooperation: "Współpraca",
      solution: "Rozwiązanie",
      results: "Rezultaty",
    },
    cta: "Zostań partnerem",
    languageLabel: "Wybór języka",
  },

  alt: {
    fundingLogos:
      "Fundusze Europejskie dla Rozwoju Społecznego, Dofinansowane przez Unię Europejską, SENSE, Greenowacje",
    heroTower: "Rysunek wieży hydroponicznej z roślinami",
    heroLabTent: "Namiot uprawowy z dwiema wieżami hydroponicznymi, oświetleniem LED i wentylatorami",
    heroClassroom: "Stanowisko PION.ier ustawione w sali lekcyjnej obok ławek",
    aboutWorkshop: "Rysunek uczniów pracujących wspólnie przy stole nad sprzętem",
    solutionTwoTowers: "Dwie wieże hydroponiczne PION.ier z roślinami w namiocie uprawowym pod lampą LED",
    solutionDiagram: "Schemat wieży hydroponicznej: woda z pożywką płynie w górę i spływa do zbiornika",
    solutionPlants: "Zbliżenie na rośliny rosnące w wieży hydroponicznej",
    solutionCorridor: "Namiot uprawowy PION.ier ustawiony na szkolnym korytarzu",
    galleryCuttings: "Dłonie w rękawiczkach przygotowujące sadzonki",
    galleryBaskets: "Rośliny umieszczane w koszyczkach hydroponicznych",
    galleryMeasurements: "Pomiar parametrów pożywki miernikiem",
    galleryRoots: "Rośliny z widocznym systemem korzeniowym rozłożone na stole",
    contactGroup: "Rysunek grupy osób zgromadzonych przy namiocie uprawowym",
  },

  hero: {
    eyebrow: "Seria PION.ier · Innowacja społeczno-edukacyjna",
    title: "Edukacja ekologiczna, którą można zobaczyć, zmierzyć i wyhodować",
    lead: "PION.ier to mobilne mikrolaboratorium hydroponiczne z kompletem materiałów edukacyjnych. Wdrażamy je w szkołach, instytucjach i społecznościach lokalnych - razem z samorządami i partnerami biznesowymi.",
    primary: "Nawiąż współpracę",
    secondary: "Poznaj rozwiązanie",
    asideTitle: "Sprzęt i materiały w jednym",
    asideText:
      "Wieża hydroponiczna, oświetlenie, namiot uprawowy oraz 6 modułów: od wiedzy i scenariuszy lekcji po instrukcje montażu.",
    captionLab: "Mikrolaboratorium PION.ier w szkole",
    captionClassroom: "Stanowisko mieści się w zwykłej sali lekcyjnej",
  },

  about: {
    eyebrow: "O projekcie",
    title: "Dlaczego powstał PION.ier?",
    paragraphs: [
      "Uczniowie poznają definicje dotyczące środowiska, klimatu i bioróżnorodności, ale rzadko mają możliwość samodzielnego prowadzenia obserwacji, analizowania danych i wyciągania własnych wniosków.",
      "Edukatorzy pracują przy dużym obciążeniu organizacyjnym. Brakuje czasu na przygotowanie materiałów i zajęć praktycznych wymagających specjalistycznego zaplecza.",
      "PION.ier łączy mikrolaboratorium hydroponiczne z gotowymi scenariuszami, instrukcjami i narzędziami - w modelu, który można wdrażać w różnych typach placówek, według potrzeb i budżetu.",
    ],
    quote: "„Wiedza przestaje być zbiorem definicji, a staje się efektem własnych doświadczeń.”",
    cta: "Poznaj zespół i historię",
    meta: [
      {
        label: "Autorki",
        value: <strong>Edyta Mebratu, Aleksandra Traczuk, Katarzyna Cichecka</strong>,
      },
      {
        label: "Inkubator",
        value: (
          <>
            <strong>Greenowacje</strong> - generator pomysłów dla „zielonych” innowacji
          </>
        ),
      },
      {
        label: "Moduł badawczy",
        value: (
          <>
            przygotowany z <strong>Uniwersytetem Rolniczym w Krakowie</strong>
          </>
        ),
      },
    ] as { label: string; value: ReactNode }[],
  },

  audience: {
    eyebrow: "Zastosowania",
    title: "Dla kogo jest PION.ier?",
    intro:
      "Elementy systemu i materiały można wykorzystywać razem lub osobno, dopasowując zakres wdrożenia do instytucji.",
    /** Order: schools, local government, institutions, business. */
    rows: [
      {
        title: "Szkoły i placówki edukacyjne",
        text: "Praktyczna edukacja przyrodnicza bez przygotowywania wszystkiego od zera. Dostarczamy też dokumentację wspierającą wdrożenie innowacji pedagogicznej w szkole (Prawo oświatowe, art. 1 pkt 18).",
        points: [
          "10 scenariuszy lekcji i karty pracy",
          "eksperymenty badawcze dla uczniów",
          "materiały ułatwiające realizację podstawy programowej",
        ],
        cta: "Porozmawiajmy o wdrożeniu",
      },
      {
        title: "JST i jednostki publiczne",
        text: "Narzędzie do realizacji lokalnych strategii edukacyjnych, środowiskowych i społecznych.",
        points: [
          "wdrożenia w jednostkach podległych samorządom",
          "projekty finansowane ze środków publicznych i grantów",
          "możliwość monitorowania efektów",
        ],
        cta: "Zrealizujmy wspólnie projekt",
      },
      {
        kicker: "Kierunek, który chcemy rozwijać",
        title: "Instytucje resocjalizacyjne i wychowawcze",
        text: "Uprawa roślin jako przestrzeń praktycznej nauki, aktywizacji i odpowiedzialności.",
        points: [
          "zajęcia praktyczne z ekologii i uprawy",
          "praca zespołowa i wspólna opieka nad uprawą",
          "pilotaż projektowany razem z instytucją",
        ],
        cta: "Zaproponuj pilotaż",
      },
      {
        title: "Biznes - CSR i ESG",
        text: (
          <>
            <strong>Firma nie musi korzystać z systemu, żeby zostać partnerem.</strong> Finansuje wdrożenie w placówce
            wybranej wspólnie z nami.
          </>
        ),
        points: [
          "sponsoring wyposażenia placówek",
          "wolontariat pracowniczy przy montażu i uprawach",
          "udokumentowane działania edukacyjne",
        ],
        cta: "Zostań partnerem",
      },
    ] as { kicker?: string; title: string; text: ReactNode; points: string[]; cta: string }[],
  },

  cooperation: {
    eyebrow: "Współpraca",
    title: "Zrealizujmy wspólnie projekt",
    intro: [
      "Zakres współpracy dopasowujemy do potrzeb instytucji, jej możliwości organizacyjnych i budżetu - od jednego stanowiska po program w wielu placówkach.",
      "Wybierz ścieżkę, która pasuje do Twojej organizacji. Każdą zaczynamy od rozmowy.",
    ],
    caption: "Ścieżki współpracy z PION.ier",
    rowTogether: "Co możemy zrobić razem",
    rowFunding: "Finansowanie",
    rowSupport: "Wsparcie",
    paths: [
      {
        name: "A. JST i instytucje publiczne",
        sub: "wdrożenia w jednostkach",
        together: "Wdrożenia w jednostkach, projekty edukacyjne i ekologiczne, partnerstwa lokalne",
        funding: "Środki publiczne i granty",
        support: "Koncepcja i budżet projektu",
        cta: "Porozmawiajmy o wdrożeniu",
      },
      {
        name: "B. Biznes",
        sub: "finansowanie wdrożeń",
        together: "Finansowanie wdrożeń w placówkach, projekty CSR i inicjatywy ESG, partnerstwa społeczne",
        funding: "Budżet CSR, sponsoring wyposażenia",
        support: "Wolontariat pracowniczy, dokumentacja działań",
        cta: "Zostań partnerem PION.ier",
      },
      {
        name: "C. Placówki i organizacje",
        sub: "korzystanie z PION.ier",
        together: "Zakup lub wdrożenie systemu, dopasowanie rozwiązania, materiały edukacyjne",
        funding: "Budżet własny lub partner finansujący",
        support: "Wsparcie wdrożeniowe, szkolenia i warsztaty w uzgodnionym zakresie",
        cta: "Zrealizujmy wspólnie projekt",
      },
    ],
    recommendEyebrow: "Rekomendujemy",
    recommendText: "Elementy systemu można wdrażać razem lub niezależnie - zaczynając od jednego stanowiska.",
    costsEyebrow: "Inne placówki i podmioty",
    costsNote: "Pracujesz w instytucji spoza listy? Zobacz, jak możemy wdrożyć PION.ier u Ciebie.",
  },

  process: {
    eyebrow: "Jak wygląda współpraca",
    title: "Od pierwszej rozmowy do pierwszych zbiorów",
    intro: "Każdy etap dopasowujemy do instytucji lub partnera - od jednego stanowiska po program w wielu placówkach.",
    steps: [
      { title: "Rozmowa i rozpoznanie potrzeb", text: "Poznajemy instytucję, odbiorców i warunki na miejscu." },
      { title: "Dobór rozwiązania", text: "Wybieramy wersję sprzętu i moduły, które mają sens w danym miejscu." },
      {
        title: "Koncepcja i budżet",
        text: "Zakres, harmonogram i budżet - także jako podstawa rozmów z partnerem finansującym.",
      },
      { title: "Wdrożenie", text: "Montaż z zespołem placówki, pierwsze nasadzenia i uruchomienie systemu." },
      { title: "Edukacja i ewaluacja", text: "Zajęcia, eksperymenty i dokumentowanie efektów." },
    ],
    bannersTitle: "Chcesz wejść głębiej?",
    banners: [
      {
        eyebrow: "Oferta i wdrożenie",
        title: "Prowadzimy cały projekt",
        text: "Od doboru sprzętu po warsztaty i raporty - i pomagamy znaleźć finansowanie.",
        cta: "Zobacz ofertę",
      },
      {
        eyebrow: "Współpraca",
        title: "Rozwijajmy PION.ier razem",
        text: "Uczelnie, organizacje, partnerzy technologiczni i finansujący - sprawdź, w czym możemy współpracować.",
        cta: "Nawiąż współpracę",
      },
    ],
  },

  solution: {
    eyebrow: "Rozwiązanie",
    title: "Mikrolaboratorium, które mieści się w jednej sali",
    lead: "Modułowe, mobilne stanowisko edukacyjno-badawcze do całorocznych upraw hydroponicznych i eksperymentów w kontrolowanych warunkach.",
    cta: "Poznaj zestaw gotowy do pracy",
    photoCaption: "Dwie wieże PION.ier z oświetleniem LED i wentylacją.",
    colElement: "Element",
    colFunction: "Funkcja",
    elements: [
      ["Wieża hydroponiczna", "25 miejsc na rośliny, uprawa bez gleby dzięki obiegowi wody z pożywką"],
      ["Oświetlenie LED full spectrum", "światło do fotosyntezy niezależnie od warunków zewnętrznych"],
      ["Namiot uprawowy", "kontrolowana przestrzeń: światło, temperatura, wilgotność"],
      ["Wentylacja", "wymiana powietrza i stabilne warunki"],
      ["Napowietrzanie", "więcej tlenu dla systemu korzeniowego"],
      ["Elementy bezpieczeństwa", "przedłużacze, mocowania, prowadzenie przewodów"],
    ],
    note: "Zestaw obejmuje dwie wieże hydroponiczne.",
    /** Order: diagram, plants close-up, corridor. */
    detailCaptions: [
      "Pompa tłoczy wodę z pożywką na górę wieży, a ta spływa z powrotem do zbiornika.",
      "Rośliny rosną bez gleby, a korzenie mają stały dostęp do wody i składników mineralnych.",
      "Stanowisko jest mobilne - może stanąć w sali lub na korytarzu.",
    ],
  },

  materials: {
    eyebrow: "Edukacja i materiały",
    title: "Sprzęt to dopiero początek",
    intro:
      "Kluczowym elementem PION.ier jest komplet podręczników, scenariuszy, instrukcji i narzędzi. Uczniowie zaczynają od Modułu wiedzy, nauczyciele od Modułu operacyjnego i edukacyjnego.",
    requestCta: "Poproś o e-book",
    comingSoon: "Wkrótce",
    carouselLabel: "E-booki z serii PION.ier",
    carouselPrev: "Poprzedni e-book",
    carouselNext: "Następny e-book",
    carouselGoTo: "Przejdź do e-booka",
    carouselSwipeHint: "Przesuń, aby zobaczyć więcej",
    /** Request-page slug for each cover, in the same order as `covers`. */
    coverSlugs: [
      "przewodnik",
      "modul-wiedzy",
      "modul-operacyjny",
      "modul-techniczny",
      "modul-jst",
      "modul-badawczy",
      "modul-edukacyjny",
    ],
    /** Same order as `covers` in src/lib/images.ts. `num` is shown in the caption (the number is small on the artwork). */
    covers: [
      { num: "Przewodnik", alt: "Okładka: Przewodnik, seria PION.ier", audience: "Na start", desc: "mapa całego ekosystemu" },
      {
        num: "Moduł 1",
        alt: "Okładka: Moduł wiedzy, moduł 1 z 6",
        audience: "Dla uczniów",
        desc: "hydroponika, bioróżnorodność, zielone zawody",
      },
      {
        num: "Moduł 2",
        alt: "Okładka: Moduł operacyjny, moduł 2 z 6",
        audience: "Dla nauczycieli",
        desc: "role, organizacja, nasadzenia",
      },
      { num: "Moduł 3", alt: "Okładka: Moduł techniczny, moduł 3 z 6", audience: "Dla montujących", desc: "4 instrukcje montażu" },
      {
        num: "Moduł 4",
        alt: "Okładka: Moduł JST, moduł 4 z 6",
        audience: "Dla JST i biznesu",
        desc: "modele wdrożeń, koszty",
      },
      { num: "Moduł 5", alt: "Okładka: Moduł badawczy, moduł 5 z 6", audience: "Dla badaczy", desc: "3 scenariusze eksperymentów" },
      { num: "Moduł 6", alt: "Okładka: Moduł edukacyjny, moduł 6 z 6", audience: "Dla nauczycieli", desc: "10 scenariuszy lekcji" },
    ],
    lessonsTitle: "Przykładowe scenariusze lekcji",
    lessons: [
      "Przyszłość produkcji żywności - czy tradycyjne rolnictwo wystarczy?",
      "Hydroponika - jak działa uprawa roślin bez gleby?",
      "Uprawy współrzędne w systemach hydroponicznych",
      "Smart farming i IoT - jak dane pomagają zarządzać uprawą?",
    ],
    lessonsMore: "oraz 6 kolejnych scenariuszy w Module edukacyjnym",
    packTitle: "W pakiecie",
    pack: [
      { value: "3", text: "scenariusze eksperymentów: pożywka, światło, napowietrzanie" },
      { value: "7", text: "animowanych instrukcji montażu i uprawy" },
      { value: "QR", text: "materiały połączone i dostępne online" },
      { value: "CC BY 4.0", text: "otwarta licencja - materiały można udostępniać" },
    ],
    /** Order: cuttings, baskets, measurements, roots. */
    galleryCaptions: [
      "Przygotowanie sadzonek",
      "Rośliny w koszyczkach",
      "Pomiary pożywki",
      "Obserwacja systemu korzeniowego",
    ],
  },

  results: {
    eyebrow: "Badania i rezultaty",
    title: "PION.ier w liczbach",
    intro:
      "Liczby pochodzą z dokumentacji projektu. Wyniki badania rynku i testów uzupełnimy po zakończeniu pilotażu.",
    stats: [
      { value: "25", text: "miejsc na rośliny w każdej wieży" },
      { value: "6", text: "modułów merytorycznych" },
      { value: "10", text: "scenariuszy lekcji z kartami pracy" },
      { value: "3", text: "scenariusze eksperymentów" },
    ],
    statsPilot: [
      { value: "5", text: "szkół w pilotażu" },
      { value: "5", text: "edukatorów w pilotażu" },
      { value: "150", text: "uczniów objętych projektem" },
      { value: "6", text: "miesięcy trwających testów" },
    ],
  },

  team: {
    eyebrow: "Zespół i partnerzy",
    title: "Ludzie i instytucje za PION.ier",
    photoNote: "[Zdjęcie lub obrys]",
    role: "współautorka modułów PION.ier",
    partners: [
      {
        label: "Inkubator",
        value: (
          <>
            <strong>Greenowacje</strong> - generator pomysłów dla „zielonych” innowacji
          </>
        ),
      },
      {
        label: "Wsparcie merytoryczne",
        value: (
          <>
            <strong>Uniwersytet Rolniczy w Krakowie</strong> - Moduł badawczy
          </>
        ),
      },
    ] as { label: string; value: ReactNode }[],
  },

  contact: {
    eyebrow: "Kontakt",
    title: "Porozmawiajmy o PION.ier w Twojej instytucji",
    lead: "Napisz, kim jesteś i co chcesz zrealizować. Odpowiemy z propozycją pierwszego kroku.",
    details: [
      ["E-mail", "info@pion-ier.eu"],
      ["Telefon", "+48 512 971 958"],
    ],
  },

  /** Contact form - plain strings only (passed to a client component and used by the server action). */
  form: {
    whoLegend: "Kogo reprezentujesz? *",
    who: {
      szkola: "Szkoła lub placówka",
      jst: "JST lub instytucja publiczna",
      biznes: "Biznes i sponsoring",
      inna: "Inna organizacja",
    },
    name: "Imię i nazwisko *",
    namePlaceholder: "Anna Kowalska",
    institution: "Instytucja *",
    institutionPlaceholder: "Nazwa instytucji",
    email: "E-mail *",
    emailPlaceholder: "adres@instytucja.pl",
    message: "Wiadomość",
    messagePlaceholder: "Opisz krótko, co chcesz zrealizować…",
    honeypot: "Strona www",
    consent: "Wyrażam zgodę na przetwarzanie danych w celu odpowiedzi na wiadomość.",
    submit: "Wyślij wiadomość",
    sending: "Wysyłanie…",
    doneTitle: "Wiadomość wysłana",
    server: {
      errWho: "Wybierz, kogo reprezentujesz.",
      errName: "Podaj imię i nazwisko.",
      errInstitution: "Podaj nazwę instytucji.",
      errEmail: "Podaj poprawny adres e-mail.",
      errConsent: "Zgoda jest wymagana, abyśmy mogli odpowiedzieć.",
      invalid: "Sprawdź zaznaczone pola i spróbuj ponownie.",
      notConfigured: "Formularz nie jest jeszcze skonfigurowany. Spróbuj ponownie później.",
      failed: "Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę.",
      sent: "Dziękujemy! Wiadomość została wysłana.",
      success: "Dziękujemy! Odpowiemy z propozycją pierwszego kroku.",
    },
  },

  footer: {
    tagline: "Innowacja społeczno-edukacyjna oparta na hydroponice pionowej. Materiały na licencji CC BY 4.0.",
    project: "Projekt",
    about: "O projekcie",
    solution: "Rozwiązanie",
    materials: "Edukacja i materiały",
    results: "Rezultaty",
    cooperation: "Współpraca",
    forSchools: "Dla szkół i placówek",
    forGovernment: "Dla JST",
    forBusiness: "Dla biznesu",
    contact: "Kontakt",
    info: "Informacje",
    privacy: "Polityka prywatności",
    accessibility: "Deklaracja dostępności",
    funding: [
      {
        label: "Projekt dofinansowany ze środków UE",
        value: "Innowacja powstała w inkubatorze zielonych innowacji Greenowacje. #FunduszeUE",
        note: false,
      },
    ],
  },

  /** E-book request page (/materialy/[slug]) - the form collects an e-mail; the
   *  automated delivery is wired up later. */
  ebook: {
    eyebrow: "Materiały PION.ier",
    titlePrefix: "Zamów e-book:",
    /** Readable module names, in the same order as materials.coverSlugs. */
    names: [
      "Przewodnik",
      "Moduł wiedzy",
      "Moduł operacyjny",
      "Moduł techniczny",
      "Moduł dla JST i biznesu",
      "Moduł badawczy",
      "Moduł edukacyjny",
    ],
    lead: "Zostaw adres e-mail, a wyślemy Ci wybrany materiał, gdy tylko będzie dostępny. Materiały udostępniamy na licencji CC BY 4.0 na początku II kwartału 2027 r.",
    emailLabel: "E-mail *",
    emailPlaceholder: "adres@instytucja.pl",
    consent: "Wyrażam zgodę na otrzymanie wybranego materiału i kontakt w tej sprawie.",
    submit: "Wyślij prośbę",
    sending: "Wysyłanie…",
    doneTitle: "Dziękujemy!",
    doneText: "Zapisaliśmy Twoją prośbę. Wyślemy materiał na podany adres, gdy będzie gotowy.",
    back: "Wróć do materiałów",
    notFoundTitle: "Nie znaleźliśmy tego materiału",
    notFoundText: "Sprawdź listę materiałów i wybierz ponownie.",
    server: {
      errEmail: "Podaj poprawny adres e-mail.",
      errConsent: "Zgoda jest wymagana, abyśmy mogli wysłać materiał.",
      invalid: "Sprawdź zaznaczone pola i spróbuj ponownie.",
      notConfigured: "Zapisywanie próśb nie jest jeszcze skonfigurowane. Spróbuj ponownie później.",
      failed: "Nie udało się wysłać prośby. Spróbuj ponownie za chwilę.",
      success: "Dziękujemy! Wyślemy materiał, gdy będzie dostępny.",
    },
  },

  subpages: plSubpages,
};

export default pl;
