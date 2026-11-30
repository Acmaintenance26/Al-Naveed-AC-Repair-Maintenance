import type { Faq } from "./services";
import { alNahda } from "./area-pages/al-nahda";
import { alQuoz } from "./area-pages/al-quoz";
import { arabianRanches } from "./area-pages/arabian-ranches";
import { barshaHeights } from "./area-pages/barsha-heights";
import { burDubai } from "./area-pages/bur-dubai";
import { dubaiHillsEstate } from "./area-pages/dubai-hills-estate";
import { internationalCity } from "./area-pages/international-city";
import { karama } from "./area-pages/karama";
import { mirdif } from "./area-pages/mirdif";
import { satwa } from "./area-pages/satwa";
import { alBarsha } from "./area-pages/al-barsha";
import { businessBay } from "./area-pages/business-bay";
import { deira } from "./area-pages/deira";
import { downtownDubai } from "./area-pages/downtown-dubai";
import { dubaiMarina } from "./area-pages/dubai-marina";
import { jlt } from "./area-pages/jlt";
import { jumeirah } from "./area-pages/jumeirah";
import { jvc } from "./area-pages/jvc";
import { naif } from "./area-pages/naif";
import { palmJumeirah } from "./area-pages/palm-jumeirah";
import { alQusais } from "./area-pages/al-qusais";
import { dubaiSiliconOasis } from "./area-pages/dubai-silicon-oasis";
import { discoveryGardens } from "./area-pages/discovery-gardens";
import { alFurjan } from "./area-pages/al-furjan";
import { dubaiSportsCity } from "./area-pages/dubai-sports-city";
import { motorCity } from "./area-pages/motor-city";
import { theSprings } from "./area-pages/the-springs";
import { theGreens } from "./area-pages/the-greens";
import { dubaiInvestmentsPark } from "./area-pages/dubai-investments-park";
import { alWarqa } from "./area-pages/al-warqa";
import { jumeirahPark } from "./area-pages/jumeirah-park";
import { emiratesHills } from "./area-pages/emirates-hills";
import { damacHills } from "./area-pages/damac-hills";
import { townSquare } from "./area-pages/town-square";
import { alGarhoud } from "./area-pages/al-garhoud";
import { oudMetha } from "./area-pages/oud-metha";
import { dubaiProductionCity } from "./area-pages/dubai-production-city";
import { dubaiCreekHarbour } from "./area-pages/dubai-creek-harbour";
import { alRashidiya } from "./area-pages/al-rashidiya";
import { alSufouh } from "./area-pages/al-sufouh";
import { jumeirahIslands } from "./area-pages/jumeirah-islands";
import { dubaiFestivalCity } from "./area-pages/dubai-festival-city";
import { meydan } from "./area-pages/meydan";
import { alMizhar } from "./area-pages/al-mizhar";
import { alMamzar } from "./area-pages/al-mamzar";
import { alBarari } from "./area-pages/al-barari";
import { arjan } from "./area-pages/arjan";
import { jebelAli } from "./area-pages/jebel-ali";
import { portSaeed } from "./area-pages/port-saeed";
import { alJaddaf } from "./area-pages/al-jaddaf";

/**
 * Drawn landmark scenes available for area pages (see AreaScenes.tsx).
 * Add a name here and a matching scene when a new area needs its own picture.
 */
export type AreaScene =
  | "souq"
  | "creek"
  | "burj"
  | "canal"
  | "burj-al-arab"
  | "ski-mall"
  | "circle"
  | "lakes"
  | "marina"
  | "atlantis"
  | "warehouses"
  | "villas"
  | "heights"
  | "market"
  | "street"
  | "windtowers"
  | "pond"
  | "hills"
  | "ranches"
  | "clusters";

/** One H2 block of an area page. Items render as H3 + paragraph. */
export type AreaSection = {
  /** Anchor id, used by the "On this page" list. */
  id: string;
  title: string;
  paragraphs?: string[];
  items?: { title: string; text: string }[];
  points?: string[];
  /** Paragraphs shown after the items or points. */
  closing?: string[];
};

export type Area = {
  slug: string;
  name: string;
  /** Short label for menus and chips when `name` is long, e.g. "JVC". */
  shortName?: string;
  /** One line used in lists and cards. */
  blurb: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  /** Direct answer shown at the top of the page; written to be quoted by search and AI answers. */
  quickAnswer: string;
  /** The well-known place the illustration shows. Used as the page image, thumbnail and caption. */
  landmark: { name: string; scene: AreaScene; alt: string; caption: string };
  sections: AreaSection[];
  /** Service slugs most relevant here, in order. */
  services: string[];
  faqs: Faq[];
  nearby: string[];
};

export const areas: Area[] = [
  naif,
  deira,
  downtownDubai,
  businessBay,
  jumeirah,
  alBarsha,
  jvc,
  jlt,
  dubaiMarina,
  palmJumeirah,
  alQuoz,
  mirdif,
  barshaHeights,
  karama,
  satwa,
  burDubai,
  alNahda,
  dubaiHillsEstate,
  arabianRanches,
  internationalCity,
  alQusais,
  dubaiSiliconOasis,
  discoveryGardens,
  alFurjan,
  dubaiSportsCity,
  motorCity,
  theSprings,
  theGreens,
  dubaiInvestmentsPark,
  alWarqa,
  jumeirahPark,
  emiratesHills,
  damacHills,
  townSquare,
  alGarhoud,
  oudMetha,
  dubaiProductionCity,
  dubaiCreekHarbour,
  alRashidiya,
  alSufouh,
  jumeirahIslands,
  dubaiFestivalCity,
  meydan,
  alMizhar,
  alMamzar,
  alBarari,
  arjan,
  jebelAli,
  portSaeed,
  alJaddaf,
];

/** Shown first on the homepage and in the menu. */
const featuredSlugs = [
  "downtown-dubai",
  "dubai-marina",
  "business-bay",
  "jumeirah",
  "palm-jumeirah",
  "jlt",
  "al-barsha",
  "jvc",
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);

export const areaPath = (slug: string) => `/areas/${slug}`;

export const areaShortName = (area: Area) => area.shortName ?? area.name;

export const featuredAreas: Area[] = featuredSlugs
  .map(getArea)
  .filter((a): a is Area => a !== undefined);

/** Areas listed in the menu and footer: featured first, then the rest, capped so the lists stay short. */
export const menuAreas: Area[] = [
  ...featuredAreas,
  ...areas.filter((a) => !featuredSlugs.includes(a.slug)),
].slice(0, 12);

/**
 * Areas grouped by part of Dubai, for the footer. Every area belongs to exactly one group
 * (tests/area-content.spec.ts checks this), so adding an area means adding it here too.
 */
export const areaGroups: { title: string; slugs: string[] }[] = [
  {
    title: "Deira & north-east",
    slugs: [
      "naif",
      "deira",
      "port-saeed",
      "al-mamzar",
      "al-qusais",
      "al-nahda",
      "al-rashidiya",
      "al-mizhar",
      "al-warqa",
      "mirdif",
    ],
  },
  {
    title: "Bur Dubai & the creek",
    slugs: [
      "bur-dubai",
      "karama",
      "satwa",
      "oud-metha",
      "al-garhoud",
      "al-jaddaf",
      "dubai-festival-city",
      "dubai-creek-harbour",
    ],
  },
  {
    title: "Downtown & central",
    slugs: [
      "downtown-dubai",
      "business-bay",
      "jumeirah",
      "al-quoz",
      "meydan",
      "dubai-hills-estate",
      "al-barari",
    ],
  },
  {
    title: "Marina, lakes & coast",
    slugs: [
      "dubai-marina",
      "jlt",
      "palm-jumeirah",
      "al-sufouh",
      "jumeirah-islands",
      "emirates-hills",
      "the-greens",
      "the-springs",
      "jumeirah-park",
    ],
  },
  {
    title: "Al Barsha, JVC & Sports City",
    slugs: [
      "al-barsha",
      "barsha-heights",
      "jvc",
      "arjan",
      "dubai-sports-city",
      "motor-city",
      "dubai-production-city",
    ],
  },
  {
    title: "South & east Dubai",
    slugs: [
      "arabian-ranches",
      "damac-hills",
      "town-square",
      "al-furjan",
      "discovery-gardens",
      "dubai-investments-park",
      "jebel-ali",
      "international-city",
      "dubai-silicon-oasis",
    ],
  },
];
