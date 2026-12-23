export const SITE_DOMAIN = "cardsleeveplanner.com";
export const SITE_NAME = "CardSleevePlanner";
export const SITE_URL = "https://cardsleeveplanner.com";
export const SITE_TAGLINE =
  "Precision Card Sleeve Size Calculator, Pack Math & Archival TCG Storage Guides";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const OWNER_NAME = "CARLOS EDEN LINGAN BORJA";
export const OWNER_LOCATION = "Lima, Peru";
export const OWNER_EMAIL = "info@charlielingan.com";
export const LAUNCH_DATE_ISO = "2026-12-16";
export const LAUNCH_DATE_LABEL = "December 16, 2026";

export interface ClusterMeta {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  specBadge: string;
  targetTransactional: number;
  targetInformational: number;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    slug: "tcg-card-sleeves",
    name: "TCG & Collectible Card Sleeves",
    shortName: "TCG Sleeves",
    eyebrow: "Cluster 01 · Standard & Japanese Fit",
    description:
      "Dragon Shield, Ultimate Guard Katana, Ultra PRO Eclipse, Gamegenic, KMC Perfect Fit, and TitanShield sleeves tested for micron thickness, mash-shuffle durability, double-sleeving clearance, and opacity.",
    specBadge: "63.5×88 mm · 59×86 mm · 40–120 μm",
    targetTransactional: 26,
    targetInformational: 24,
  },
  {
    slug: "board-game-sleeves",
    name: "Board Game Sleeves & Size Guides",
    shortName: "Board Game Sizes",
    eyebrow: "Cluster 02 · Millimeter & Expansion Math",
    description:
      "Exact card millimeter specs, edition and expansion card counts, Gamegenic/FFG color codes, and Sleeve Kings vs. Mayday pack math for Catan, Wingspan, Gloomhaven, Terraforming Mars, and 70+ tabletop games.",
    specBadge: "41×63 mm to 80×120 mm · 60–100 μm",
    targetTransactional: 18,
    targetInformational: 82,
  },
  {
    slug: "card-binders-portfolios",
    name: "Trading Card Binders & Archival Portfolios",
    shortName: "Binders & Folios",
    eyebrow: "Cluster 03 · Ringless PVC-Free Storage",
    description:
      "Vault X Exo-Tec, Ultra PRO Vivid, Dragon Shield Card Codex, Ultimate Guard Zipfolio, and TopDeck toploader binders compared for side-loading retention, spine width, and archival safety.",
    specBadge: "4 / 9 / 12 / 16-Pocket · 0% PVC",
    targetTransactional: 20,
    targetInformational: 18,
  },
  {
    slug: "deck-boxes-storage",
    name: "Deck Boxes, Cubes & Bulk Card Storage",
    shortName: "Deck Boxes & Bulk",
    eyebrow: "Cluster 04 · Commander XL & 5000ct Boxes",
    description:
      "Ultimate Guard Boulder & Sidewinder, Gamegenic Bastion XL, Squire XL, Watchtower & Dungeon 1100+, Ultra PRO Satin Tower, and BCW bulk card bins measured for real double-sleeved capacity.",
    specBadge: "80+ to 5,000ct · XL Double-Sleeve Fit",
    targetTransactional: 22,
    targetInformational: 20,
  },
  {
    slug: "toploaders-grading-protection",
    name: "Toploaders, One-Touch & Grading Prep",
    shortName: "Toploaders & Slabs",
    eyebrow: "Cluster 05 · 35pt–180pt Rigid Armor",
    description:
      "Ultra PRO Platinum Toploaders, UV Magnetic One-Touch holders, Pro-Mold sleeved magnetic cases, Cardboard Gold Card Saver 1 semi-rigids, and PSA/BGS/CGC slab armor benchmarks.",
    specBadge: "35pt–180pt · UV & Grading Safe",
    targetTransactional: 16,
    targetInformational: 18,
  },
  {
    slug: "playmats-displays-care",
    name: "Playmats, UV Displays & Card Preservation",
    shortName: "Playmats & Care",
    eyebrow: "Cluster 06 · Tabletop & Climate Archival",
    description:
      "Stitched-edge TCG playmats, XL neoprene table mats, mat tubes, lockable UV wall display cabinets, acrylic ETB/booster box cases, and 58%–62% RH foil de-curling workflows.",
    specBadge: "Neoprene · UV Acrylic · 58–62% RH",
    targetTransactional: 18,
    targetInformational: 18,
  },
];

export function getClusterBySlug(slug: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.slug === slug);
}
