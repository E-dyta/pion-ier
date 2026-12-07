/**
 * Central image manifest.
 *
 * Every image used on the site is declared here. The files currently in
 * /public/assets/images are temporary crops taken from the PDF mockup —
 * when the final PNG/SVG assets arrive, drop them in the same folder and
 * update `src` (and the extension) here. Nothing else needs to change.
 *
 * width/height are the intrinsic layout size in CSS px at the 1440 design.
 * Alt texts are language-dependent and live in src/i18n/{pl,en}.tsx (`alt`).
 */

export type SiteImage = {
  src: string;
  width: number;
  height: number;
};

const dir = "/assets/images";

export const images = {
  logo: { src: `${dir}/logo-pionier.png`, width: 102, height: 64 },
  logoLight: { src: `${dir}/logo-pionier-light.svg`, width: 96, height: 60 },
  fundingLogos: { src: `${dir}/logos-funding.png`, width: 488, height: 44 },

  heroTower: { src: `${dir}/hero-tower-illustration.png`, width: 284, height: 520 },
  heroLabTent: { src: `${dir}/hero-lab-tent.png`, width: 353, height: 520 },
  heroClassroom: { src: `${dir}/hero-classroom.png`, width: 355, height: 520 },

  aboutWorkshop: { src: `${dir}/about-workshop-illustration.png`, width: 497, height: 453 },

  audienceSchools: { src: `${dir}/audience-schools.png`, width: 229, height: 169 },
  audienceJst: { src: `${dir}/audience-jst.png`, width: 229, height: 169 },
  audienceBusiness: { src: `${dir}/audience-business.png`, width: 229, height: 169 },
  audienceInstitutions: { src: `${dir}/audience-institutions.png`, width: 229, height: 169 },
  /** JST module e-book cover, used as the governments-row visual in the Audience section. */
  audienceJstCover: { src: `${dir}/cover-modul-4-jst.png`, width: 144, height: 204 },

  cooperationDecor: { src: `${dir}/cooperation-towers-decor.png`, width: 241, height: 240 },
  processTower: { src: `${dir}/process-tower-illustration.png`, width: 180, height: 329 },

  solutionTwoTowers: { src: `${dir}/solution-two-towers.png`, width: 475, height: 700 },
  solutionDiagram: { src: `${dir}/solution-diagram-tower.png`, width: 355, height: 260 },
  solutionPlants: { src: `${dir}/solution-plants-closeup.png`, width: 353, height: 260 },
  solutionCorridor: { src: `${dir}/solution-corridor.png`, width: 355, height: 260 },

  galleryCuttings: { src: `${dir}/gallery-seedlings.png`, width: 300, height: 300 },
  galleryBaskets: { src: `${dir}/gallery-baskets.png`, width: 232, height: 300 },
  galleryMeasurements: { src: `${dir}/gallery-measurements.png`, width: 232, height: 300 },
  galleryRoots: { src: `${dir}/gallery-roots.png`, width: 300, height: 300 },

  contactGroup: { src: `${dir}/contact-group-illustration.png`, width: 471, height: 249 },
} satisfies Record<string, SiteImage>;

/** Module covers — texts (alt, audience, description) are in the dictionaries, in the same order. */
export const covers: SiteImage[] = [
  { src: `${dir}/cover-przewodnik.png`, width: 144, height: 204 },
  { src: `${dir}/cover-modul-1-wiedzy.png`, width: 144, height: 204 },
  { src: `${dir}/cover-modul-2-operacyjny.png`, width: 144, height: 204 },
  { src: `${dir}/cover-modul-3-techniczny.png`, width: 144, height: 204 },
  { src: `${dir}/cover-modul-4-jst.png`, width: 144, height: 204 },
  { src: `${dir}/cover-modul-5-badawczy.png`, width: 144, height: 204 },
  { src: `${dir}/cover-modul-6-edukacyjny.png`, width: 144, height: 204 },
];
