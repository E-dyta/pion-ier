/**
 * Central image manifest.
 *
 * Every image used on the site is declared here. The files currently in
 * /public/assets/images are temporary crops taken from the PDF mockup —
 * when the final PNG/SVG assets arrive, drop them in the same folder and
 * update `src` (and the extension) here. Nothing else needs to change.
 *
 * width/height are the intrinsic layout size in CSS px at the 1440 design.
 */

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

const dir = "/assets/images";

export const images = {
  logo: { src: `${dir}/logo-pionier.png`, width: 103, height: 63, alt: "PION.ier" },
  logoLight: { src: `${dir}/logo-pionier-light.png`, width: 92, height: 57, alt: "PION.ier" },
  fundingLogos: {
    src: `${dir}/logos-funding.png`,
    width: 488,
    height: 44,
    alt: "Fundusze Europejskie dla Rozwoju Społecznego, Dofinansowane przez Unię Europejską, SENSE, Greenowacje",
  },

  heroTower: {
    src: `${dir}/hero-tower-illustration.png`,
    width: 284,
    height: 520,
    alt: "Rysunek wieży hydroponicznej z roślinami",
  },
  heroLabTent: {
    src: `${dir}/hero-lab-tent.png`,
    width: 353,
    height: 520,
    alt: "Namiot uprawowy z dwiema wieżami hydroponicznymi, oświetleniem LED i wentylatorami",
  },
  heroClassroom: {
    src: `${dir}/hero-classroom.png`,
    width: 355,
    height: 520,
    alt: "Stanowisko PION.ier ustawione w sali lekcyjnej obok ławek",
  },

  aboutWorkshop: {
    src: `${dir}/about-workshop-illustration.png`,
    width: 497,
    height: 453,
    alt: "Rysunek uczniów pracujących wspólnie przy stole nad sprzętem",
  },

  audienceSchools: { src: `${dir}/audience-schools.png`, width: 229, height: 169, alt: "" },
  audienceJst: { src: `${dir}/audience-jst.png`, width: 229, height: 169, alt: "" },
  audienceBusiness: { src: `${dir}/audience-business.png`, width: 229, height: 169, alt: "" },
  audienceInstitutions: { src: `${dir}/audience-institutions.png`, width: 229, height: 169, alt: "" },

  cooperationDecor: { src: `${dir}/cooperation-towers-decor.png`, width: 241, height: 240, alt: "" },
  processTower: { src: `${dir}/process-tower-illustration.png`, width: 180, height: 329, alt: "" },

  solutionTwoTowers: {
    src: `${dir}/solution-two-towers.png`,
    width: 475,
    height: 700,
    alt: "Dwie wieże hydroponiczne PION.ier z roślinami w namiocie uprawowym pod lampą LED",
  },
  solutionDiagram: {
    src: `${dir}/solution-diagram-tower.png`,
    width: 355,
    height: 260,
    alt: "Schemat wieży hydroponicznej: woda z pożywką płynie w górę i spływa do zbiornika",
  },
  solutionPlants: {
    src: `${dir}/solution-plants-closeup.png`,
    width: 353,
    height: 260,
    alt: "Zbliżenie na rośliny rosnące w wieży hydroponicznej",
  },
  solutionCorridor: {
    src: `${dir}/solution-corridor.png`,
    width: 355,
    height: 260,
    alt: "Namiot uprawowy PION.ier ustawiony na szkolnym korytarzu",
  },

  galleryCuttings: {
    src: `${dir}/gallery-seedlings.png`,
    width: 300,
    height: 300,
    alt: "Dłonie w rękawiczkach przygotowujące sadzonki",
  },
  galleryBaskets: {
    src: `${dir}/gallery-baskets.png`,
    width: 232,
    height: 300,
    alt: "Rośliny umieszczane w koszyczkach hydroponicznych",
  },
  galleryMeasurements: {
    src: `${dir}/gallery-measurements.png`,
    width: 232,
    height: 300,
    alt: "Pomiar parametrów pożywki miernikiem",
  },
  galleryRoots: {
    src: `${dir}/gallery-roots.png`,
    width: 300,
    height: 300,
    alt: "Rośliny z widocznym systemem korzeniowym rozłożone na stole",
  },

  contactGroup: {
    src: `${dir}/contact-group-illustration.png`,
    width: 471,
    height: 249,
    alt: "Rysunek grupy osób zgromadzonych przy namiocie uprawowym",
  },
} satisfies Record<string, SiteImage>;

export const covers: (SiteImage & { audience: string; desc: string })[] = [
  { src: `${dir}/cover-przewodnik.png`, width: 144, height: 204, alt: "Okładka: Przewodnik, seria PION.ier", audience: "Na start", desc: "mapa całego ekosystemu" },
  { src: `${dir}/cover-modul-1-wiedzy.png`, width: 144, height: 204, alt: "Okładka: Moduł wiedzy, moduł 1 z 6", audience: "Dla uczniów", desc: "hydroponika, bioróżnorodność, zielone zawody" },
  { src: `${dir}/cover-modul-2-operacyjny.png`, width: 144, height: 204, alt: "Okładka: Moduł operacyjny, moduł 2 z 6", audience: "Dla nauczycieli", desc: "role, organizacja, nasadzenia" },
  { src: `${dir}/cover-modul-3-techniczny.png`, width: 144, height: 204, alt: "Okładka: Moduł techniczny, moduł 3 z 6", audience: "Dla montujących", desc: "4 instrukcje montażu" },
  { src: `${dir}/cover-modul-4-edukacyjny.png`, width: 144, height: 204, alt: "Okładka: Moduł edukacyjny, moduł 4 z 6", audience: "Dla nauczycieli", desc: "10 scenariuszy lekcji" },
  { src: `${dir}/cover-modul-5-badawczy.png`, width: 144, height: 204, alt: "Okładka: Moduł badawczy, moduł 5 z 6", audience: "Dla badaczy", desc: "3 scenariusze eksperymentów" },
  { src: `${dir}/cover-modul-6-jst.png`, width: 144, height: 204, alt: "Okładka: Moduł JST, moduł 6 z 6 — w przygotowaniu", audience: "Dla JST i biznesu", desc: "modele wdrożeń, koszty" },
];
