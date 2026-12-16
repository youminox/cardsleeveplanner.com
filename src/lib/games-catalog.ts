/**
 * Verified Card Sleeve Size, Edition & Expansion Catalog for CardSleevePlanner.com
 * Lightweight client-safe dataset (75+ popular TCGs, LCGs, and Board Games).
 */

export type SleeveSizeCode =
  | "standard-tcg"
  | "japanese-tcg"
  | "catan-us"
  | "standard-american"
  | "standard-euro"
  | "mini-euro"
  | "mini-american"
  | "magnum-7wonders"
  | "magnum-dixit"
  | "tarot"
  | "square-70";

export interface SleeveSizeSpec {
  code: SleeveSizeCode;
  label: string;
  mm: string;
  inches: string;
  gamegenicCode: string;
  gamegenicHex: string;
  sleeveKingsSku: string;
  defaultDeckHeightPer100mm: {
    penny: number;
    boardgame60: number;
    premium100: number;
    doubleSleeve: number;
  };
  tierBrands: {
    penny: { brandModel: string; packCount: number; estUsd: number; queryUS: string; queryES: string };
    boardgame60: { brandModel: string; packCount: number; estUsd: number; queryUS: string; queryES: string };
    premium100: { brandModel: string; packCount: number; estUsd: number; queryUS: string; queryES: string };
    doubleSleeve?: {
      innerModel: string;
      innerPack: number;
      innerUsd: number;
      outerModel: string;
      outerPack: number;
      outerUsd: number;
      queryUS: string;
      queryES: string;
    };
  };
}

export const SLEEVE_SIZE_SPECS: Record<SleeveSizeCode, SleeveSizeSpec> = {
  "standard-tcg": {
    code: "standard-tcg",
    label: "Standard TCG / Card Game",
    mm: "63.5 × 88 mm",
    inches: "2.5 × 3.5 in",
    gamegenicCode: "Gray Code (66×91 mm)",
    gamegenicHex: "#64748B",
    sleeveKingsSku: "SKS-8810 (63.5×88 mm)",
    defaultDeckHeightPer100mm: { penny: 39, boardgame60: 44, premium100: 54, doubleSleeve: 68 },
    tierBrands: {
      penny: {
        brandModel: "Ultra PRO Soft Penny Sleeves",
        packCount: 100,
        estUsd: 2.25,
        queryUS: "Ultra PRO Soft Trading Card Penny Sleeves 100",
        queryES: "Ultra PRO Soft Penny Sleeves fundas 100",
      },
      boardgame60: {
        brandModel: "Sleeve Kings Standard 60μm (110ct)",
        packCount: 110,
        estUsd: 3.99,
        queryUS: "Sleeve Kings Standard Card Game Sleeves 63.5x88mm 110",
        queryES: "Sleeve Kings Standard 63.5x88mm fundas 110",
      },
      premium100: {
        brandModel: "Dragon Shield Matte Standard 120μm (100ct)",
        packCount: 100,
        estUsd: 11.99,
        queryUS: "Dragon Shield Matte Standard Card Sleeves 100 count",
        queryES: "Dragon Shield Matte Standard fundas 100",
      },
      doubleSleeve: {
        innerModel: "KMC Perfect Size Inner (100ct)",
        innerPack: 100,
        innerUsd: 5.49,
        outerModel: "Dragon Shield Dual Matte (100ct)",
        outerPack: 100,
        outerUsd: 13.49,
        queryUS: "KMC Perfect Size Inner Sleeves and Dragon Shield Dual Matte",
        queryES: "KMC Perfect Size fundas interiores Dragon Shield Matte",
      },
    },
  },
  "japanese-tcg": {
    code: "japanese-tcg",
    label: "Japanese / Small TCG",
    mm: "59 × 86 mm",
    inches: "2.32 × 3.38 in",
    gamegenicCode: "Japanese Size (62×89 mm)",
    gamegenicHex: "#0D33F2",
    sleeveKingsSku: "SKS-8808 (59×86 mm)",
    defaultDeckHeightPer100mm: { penny: 38, boardgame60: 43, premium100: 53, doubleSleeve: 66 },
    tierBrands: {
      penny: {
        brandModel: "Ultra PRO Small Soft Sleeves",
        packCount: 100,
        estUsd: 2.49,
        queryUS: "Ultra PRO Small Size Soft Card Sleeves Yu-Gi-Oh",
        queryES: "Ultra PRO Small Soft Sleeves Yu-Gi-Oh",
      },
      boardgame60: {
        brandModel: "Gamegenic Prime Japanese Size (60ct)",
        packCount: 60,
        estUsd: 4.99,
        queryUS: "Gamegenic Prime Japanese Size Card Sleeves 60",
        queryES: "Gamegenic Prime Japanese Size fundas 60",
      },
      premium100: {
        brandModel: "Dragon Shield Japanese Matte (60ct)",
        packCount: 60,
        estUsd: 8.99,
        queryUS: "Dragon Shield Japanese Size Matte Sleeves 60",
        queryES: "Dragon Shield Japanese Matte fundas 60",
      },
      doubleSleeve: {
        innerModel: "Dragon Shield Perfect Fit Japanese (100ct)",
        innerPack: 100,
        innerUsd: 5.99,
        outerModel: "Ultimate Guard Katana Japanese (60ct)",
        outerPack: 60,
        outerUsd: 9.49,
        queryUS: "Dragon Shield Perfect Fit Japanese and Katana Japanese Sleeves",
        queryES: "Dragon Shield Perfect Fit Japanese Katana fundas",
      },
    },
  },
  "catan-us": {
    code: "catan-us",
    label: "Catan English / US Edition",
    mm: "54 × 80 mm",
    inches: "2.13 × 3.15 in",
    gamegenicCode: "Red Code (56×82 mm)",
    gamegenicHex: "#DC2626",
    sleeveKingsSku: "SKS-8806 (54×80 mm)",
    defaultDeckHeightPer100mm: { penny: 38, boardgame60: 44, premium100: 54, doubleSleeve: 66 },
    tierBrands: {
      penny: {
        brandModel: "Mayday Standard Catan 54×80mm (100ct)",
        packCount: 100,
        estUsd: 2.99,
        queryUS: "Mayday Games 54x80mm Standard Card Sleeves Catan 100",
        queryES: "Mayday Games 54x80mm fundas Catan 100",
      },
      boardgame60: {
        brandModel: "Sleeve Kings Catan 54×80mm 60μm (110ct)",
        packCount: 110,
        estUsd: 3.99,
        queryUS: "Sleeve Kings Catan Compatible Card Sleeves 54x80mm 110",
        queryES: "Sleeve Kings Catan 54x80mm fundas 110",
      },
      premium100: {
        brandModel: "Gamegenic Matte Red Code 56×82mm (50ct)",
        packCount: 50,
        estUsd: 4.49,
        queryUS: "Gamegenic Matte Red Code Board Game Sleeves 56x82mm Catan",
        queryES: "Gamegenic Matte Red Code 56x82mm fundas Catan",
      },
    },
  },
  "standard-american": {
    code: "standard-american",
    label: "Standard American Board Game",
    mm: "57.5 × 89 mm",
    inches: "2.25 × 3.5 in",
    gamegenicCode: "Green Code (59×91 mm)",
    gamegenicHex: "#16A34A",
    sleeveKingsSku: "SKS-8807 (57.5×89 mm)",
    defaultDeckHeightPer100mm: { penny: 39, boardgame60: 44, premium100: 54, doubleSleeve: 66 },
    tierBrands: {
      penny: {
        brandModel: "Mayday Standard USA 56×87mm (100ct)",
        packCount: 100,
        estUsd: 2.99,
        queryUS: "Mayday Games Standard USA 56x87mm Card Sleeves 100",
        queryES: "Mayday Games Standard USA fundas 100",
      },
      boardgame60: {
        brandModel: "Sleeve Kings Standard USA 57.5×89mm (110ct)",
        packCount: 110,
        estUsd: 3.99,
        queryUS: "Sleeve Kings Standard USA Card Sleeves 57.5x89mm 110",
        queryES: "Sleeve Kings Standard USA 57.5x89mm fundas 110",
      },
      premium100: {
        brandModel: "Gamegenic Matte Green Code 59×91mm (50ct)",
        packCount: 50,
        estUsd: 4.49,
        queryUS: "Gamegenic Matte Standard American Green Code 59x91mm Sleeves",
        queryES: "Gamegenic Matte Green Code 59x91mm fundas",
      },
    },
  },
  "standard-euro": {
    code: "standard-euro",
    label: "Standard European (Dominion)",
    mm: "59 × 92 mm",
    inches: "2.32 × 3.62 in",
    gamegenicCode: "Purple Code (62×94 mm)",
    gamegenicHex: "#7C3AED",
    sleeveKingsSku: "SKS-8809 (59×92 mm)",
    defaultDeckHeightPer100mm: { penny: 39, boardgame60: 44, premium100: 54, doubleSleeve: 66 },
    tierBrands: {
      penny: {
        brandModel: "Mayday Euro Standard 59×92mm (100ct)",
        packCount: 100,
        estUsd: 2.99,
        queryUS: "Mayday Games Euro 59x92mm Standard Card Sleeves 100",
        queryES: "Mayday Games Euro 59x92mm fundas 100",
      },
      boardgame60: {
        brandModel: "Sleeve Kings Euro 59×92mm 60μm (110ct)",
        packCount: 110,
        estUsd: 3.99,
        queryUS: "Sleeve Kings Euro Card Sleeves 59x92mm 110 pack",
        queryES: "Sleeve Kings Euro 59x92mm fundas 110",
      },
      premium100: {
        brandModel: "Gamegenic Matte Purple Code 62×94mm (50ct)",
        packCount: 50,
        estUsd: 4.49,
        queryUS: "Gamegenic Matte Standard European Purple Code 62x94mm Sleeves",
        queryES: "Gamegenic Matte Purple Code 62x94mm fundas",
      },
    },
  },
  "mini-euro": {
    code: "mini-euro",
    label: "Mini European",
    mm: "44 × 68 mm",
    inches: "1.73 × 2.68 in",
    gamegenicCode: "Ruby Code (46×71 mm)",
    gamegenicHex: "#E11D48",
    sleeveKingsSku: "SKS-8803 (45×68 mm)",
    defaultDeckHeightPer100mm: { penny: 37, boardgame60: 42, premium100: 52, doubleSleeve: 64 },
    tierBrands: {
      penny: {
        brandModel: "Mayday Mini Euro 45×68mm (100ct)",
        packCount: 100,
        estUsd: 2.49,
        queryUS: "Mayday Games Mini Euro 45x68mm Card Sleeves 100",
        queryES: "Mayday Games Mini Euro 45x68mm fundas 100",
      },
      boardgame60: {
        brandModel: "Sleeve Kings Mini Euro 45×68mm (110ct)",
        packCount: 110,
        estUsd: 3.49,
        queryUS: "Sleeve Kings Mini Euro Card Sleeves 45x68mm 110",
        queryES: "Sleeve Kings Mini Euro 45x68mm fundas 110",
      },
      premium100: {
        brandModel: "Gamegenic Matte Ruby Code 46×71mm (50ct)",
        packCount: 50,
        estUsd: 3.99,
        queryUS: "Gamegenic Matte Mini European Ruby Code 46x71mm Sleeves",
        queryES: "Gamegenic Matte Ruby Code 46x71mm fundas",
      },
    },
  },
  "mini-american": {
    code: "mini-american",
    label: "Mini American",
    mm: "41 × 63 mm",
    inches: "1.61 × 2.48 in",
    gamegenicCode: "Yellow Code (44×67 mm)",
    gamegenicHex: "#CA8A04",
    sleeveKingsSku: "SKS-8801 (41×63 mm)",
    defaultDeckHeightPer100mm: { penny: 37, boardgame60: 42, premium100: 52, doubleSleeve: 64 },
    tierBrands: {
      penny: {
        brandModel: "Mayday Mini USA 41×63mm (100ct)",
        packCount: 100,
        estUsd: 2.49,
        queryUS: "Mayday Games Mini USA 41x63mm Card Sleeves 100",
        queryES: "Mayday Games Mini USA 41x63mm fundas 100",
      },
      boardgame60: {
        brandModel: "Sleeve Kings Mini USA 41×63mm (110ct)",
        packCount: 110,
        estUsd: 3.49,
        queryUS: "Sleeve Kings Mini USA Card Sleeves 41x63mm 110",
        queryES: "Sleeve Kings Mini USA 41x63mm fundas 110",
      },
      premium100: {
        brandModel: "Gamegenic Matte Yellow Code 44×67mm (50ct)",
        packCount: 50,
        estUsd: 3.99,
        queryUS: "Gamegenic Matte Mini American Yellow Code 44x67mm Sleeves",
        queryES: "Gamegenic Matte Yellow Code 44x67mm fundas",
      },
    },
  },
  "magnum-7wonders": {
    code: "magnum-7wonders",
    label: "7 Wonders Oversized",
    mm: "65 × 100 mm",
    inches: "2.56 × 3.94 in",
    gamegenicCode: "Brown Code (67×103 mm)",
    gamegenicHex: "#92400E",
    sleeveKingsSku: "SKS-8811 (65×100 mm)",
    defaultDeckHeightPer100mm: { penny: 39, boardgame60: 44, premium100: 55, doubleSleeve: 66 },
    tierBrands: {
      penny: {
        brandModel: "Mayday Magnum Copper 65×100mm (100ct)",
        packCount: 100,
        estUsd: 3.49,
        queryUS: "Mayday Games 65x100mm 7 Wonders Card Sleeves",
        queryES: "Mayday Games 65x100mm fundas 7 Wonders",
      },
      boardgame60: {
        brandModel: "Sleeve Kings 7 Wonders 65×100mm (110ct)",
        packCount: 110,
        estUsd: 4.49,
        queryUS: "Sleeve Kings 65x100mm 7 Wonders Sleeves 110",
        queryES: "Sleeve Kings 65x100mm fundas 7 Wonders 110",
      },
      premium100: {
        brandModel: "Gamegenic Matte Brown Code 67×103mm (50ct)",
        packCount: 50,
        estUsd: 4.99,
        queryUS: "Gamegenic Matte 7 Wonders Brown Code 67x103mm Sleeves",
        queryES: "Gamegenic Matte Brown Code 67x103mm fundas 7 Wonders",
      },
    },
  },
  "magnum-dixit": {
    code: "magnum-dixit",
    label: "Dixit / Mysterium Oversized",
    mm: "80 × 120 mm",
    inches: "3.15 × 4.72 in",
    gamegenicCode: "Sand Code (81×122 mm)",
    gamegenicHex: "#B45309",
    sleeveKingsSku: "SKS-8814 (80×120 mm)",
    defaultDeckHeightPer100mm: { penny: 40, boardgame60: 45, premium100: 56, doubleSleeve: 68 },
    tierBrands: {
      penny: {
        brandModel: "Mayday Magnum Silver 80×120mm (50ct)",
        packCount: 50,
        estUsd: 3.99,
        queryUS: "Mayday Games 80x120mm Dixit Card Sleeves",
        queryES: "Mayday Games 80x120mm fundas Dixit",
      },
      boardgame60: {
        brandModel: "Sleeve Kings Dixit 80×120mm (110ct)",
        packCount: 110,
        estUsd: 4.99,
        queryUS: "Sleeve Kings 80x120mm Dixit Card Sleeves 110",
        queryES: "Sleeve Kings 80x120mm fundas Dixit 110",
      },
      premium100: {
        brandModel: "Gamegenic Matte Sand Code 81×122mm (50ct)",
        packCount: 50,
        estUsd: 5.49,
        queryUS: "Gamegenic Matte Dixit Sand Code 81x122mm Sleeves",
        queryES: "Gamegenic Matte Sand Code 81x122mm fundas Dixit",
      },
    },
  },
  tarot: {
    code: "tarot",
    label: "Tarot / Large Narrative",
    mm: "70 × 120 mm",
    inches: "2.75 × 4.72 in",
    gamegenicCode: "Orange Code (73×122 mm)",
    gamegenicHex: "#EA580C",
    sleeveKingsSku: "SKS-8812 (70×120 mm)",
    defaultDeckHeightPer100mm: { penny: 40, boardgame60: 45, premium100: 56, doubleSleeve: 68 },
    tierBrands: {
      penny: {
        brandModel: "Mayday Tarot 70×120mm (50ct)",
        packCount: 50,
        estUsd: 3.49,
        queryUS: "Mayday Games 70x120mm Tarot Card Sleeves",
        queryES: "Mayday Games 70x120mm fundas Tarot",
      },
      boardgame60: {
        brandModel: "Sleeve Kings Tarot 70×120mm (110ct)",
        packCount: 110,
        estUsd: 4.99,
        queryUS: "Sleeve Kings 70x120mm Tarot Card Sleeves 110",
        queryES: "Sleeve Kings 70x120mm fundas Tarot 110",
      },
      premium100: {
        brandModel: "Gamegenic Matte Orange Code 73×122mm (50ct)",
        packCount: 50,
        estUsd: 5.49,
        queryUS: "Gamegenic Matte Tarot Orange Code 73x122mm Sleeves",
        queryES: "Gamegenic Matte Orange Code 73x122mm fundas Tarot",
      },
    },
  },
  "square-70": {
    code: "square-70",
    label: "Square Board Game (70×70 mm)",
    mm: "70 × 70 mm",
    inches: "2.75 × 2.75 in",
    gamegenicCode: "Teal Code (73×73 mm)",
    gamegenicHex: "#0D9488",
    sleeveKingsSku: "SKS-8813 (70×70 mm)",
    defaultDeckHeightPer100mm: { penny: 39, boardgame60: 44, premium100: 54, doubleSleeve: 66 },
    tierBrands: {
      penny: {
        brandModel: "Mayday Square 70×70mm (100ct)",
        packCount: 100,
        estUsd: 3.49,
        queryUS: "Mayday Games 70x70mm Square Card Sleeves",
        queryES: "Mayday Games 70x70mm fundas cuadradas",
      },
      boardgame60: {
        brandModel: "Sleeve Kings Square 70×70mm (110ct)",
        packCount: 110,
        estUsd: 4.49,
        queryUS: "Sleeve Kings 70x70mm Square Card Sleeves 110",
        queryES: "Sleeve Kings 70x70mm fundas cuadradas 110",
      },
      premium100: {
        brandModel: "Gamegenic Matte Square 73×73mm (50ct)",
        packCount: 50,
        estUsd: 4.49,
        queryUS: "Gamegenic Matte Square 73x73mm Board Game Sleeves",
        queryES: "Gamegenic Matte Square 73x73mm fundas",
      },
    },
  },
};

export interface CardGroup {
  size: SleeveSizeCode;
  count: number;
  label?: string;
}

export interface GameExpansion {
  id: string;
  name: string;
  cards: CardGroup[];
}

export interface GameEdition {
  id: string;
  name: string;
  note?: string;
  baseCards: CardGroup[];
  expansions: GameExpansion[];
}

export interface GameEntry {
  id: string;
  name: string;
  category: "TCG" | "LCG" | "Board Game" | "Party & Family";
  guideSlug?: string;
  insertNote: string;
  editions: GameEdition[];
}

export const GAMES_CATALOG: GameEntry[] = [
  // ================= MAJOR TCGs =================
  {
    id: "mtg",
    name: "Magic: The Gathering (MTG)",
    category: "TCG",
    guideSlug: "tcg-card-sleeves/mtg-card-sleeve-size-and-deck-count-guide",
    insertNote: "100 double-sleeved Commander cards with Sealable inners need an XL box (Gamegenic 100+ XL).",
    editions: [
      {
        id: "commander",
        name: "Commander / EDH (100-Card Deck)",
        baseCards: [{ size: "standard-tcg", count: 100, label: "Main 100-Card Deck" }],
        expansions: [
          { id: "tokens-15", name: "Token & Emblem Stack (+15 cards)", cards: [{ size: "standard-tcg", count: 15 }] },
          { id: "second-deck", name: "2nd Commander Deck (+100 cards)", cards: [{ size: "standard-tcg", count: 100 }] },
          { id: "four-pod", name: "4-Deck Precon Pod (+300 cards)", cards: [{ size: "standard-tcg", count: 300 }] },
        ],
      },
      {
        id: "standard-modern",
        name: "60-Card Constructed + 15-Card Sideboard",
        baseCards: [{ size: "standard-tcg", count: 75, label: "60 Main + 15 Sideboard" }],
        expansions: [
          { id: "tokens-10", name: "Tokens & Helper DFCs (+15 cards)", cards: [{ size: "standard-tcg", count: 15 }] },
          { id: "second-60", name: "Second 75-Card Deck (+75 cards)", cards: [{ size: "standard-tcg", count: 75 }] },
        ],
      },
      {
        id: "cube-360",
        name: "MTG Draft Cube (360 / 540 / 720 Cards)",
        baseCards: [{ size: "standard-tcg", count: 360, label: "360-Card Base Cube" }],
        expansions: [
          { id: "lands-180", name: "Basic Land Station (+180 lands)", cards: [{ size: "standard-tcg", count: 180 }] },
          { id: "upgrade-540", name: "Expand to 540-Card Cube (+180 cards)", cards: [{ size: "standard-tcg", count: 180 }] },
          { id: "upgrade-720", name: "Expand to 720-Card Cube (+360 cards)", cards: [{ size: "standard-tcg", count: 360 }] },
        ],
      },
    ],
  },
  {
    id: "pokemon-tcg",
    name: "Pokémon TCG",
    category: "TCG",
    guideSlug: "tcg-card-sleeves/pokemon-card-sleeve-size-and-jumbo-guide",
    insertNote: "Standard 63×88 mm Pokémon cards fit 9-pocket and 12-pocket Vault X binders seamlessly.",
    editions: [
      {
        id: "standard-deck",
        name: "Standard 60-Card Tournament Deck",
        baseCards: [{ size: "standard-tcg", count: 60, label: "60-Card Playable Deck" }],
        expansions: [
          { id: "etb-pulls", name: "Elite Trainer Box Pulls (+90 cards)", cards: [{ size: "standard-tcg", count: 90 }] },
          { id: "booster-box", name: "Full 36-Pack Booster Box (+360 cards)", cards: [{ size: "standard-tcg", count: 360 }] },
        ],
      },
      {
        id: "master-set",
        name: "Modern Expansion Master Set (Scarlet & Violet)",
        baseCards: [{ size: "standard-tcg", count: 420, label: "Base + Reverse Holos + Secret Rares" }],
        expansions: [
          { id: "promos-40", name: "Black Star Promos & Play! Stamps (+40)", cards: [{ size: "standard-tcg", count: 40 }] },
        ],
      },
    ],
  },
  {
    id: "yugioh",
    name: "Yu-Gi-Oh! TCG",
    category: "TCG",
    guideSlug: "tcg-card-sleeves/yugioh-card-sleeve-size-and-konami-rules",
    insertNote: "Yu-Gi-Oh! uses Japanese Small Size (59×86 mm). Standard MTG sleeves are too wide and illegal in events.",
    editions: [
      {
        id: "advanced-deck",
        name: "Advanced Format (40 Main + 15 Extra + 15 Side)",
        baseCards: [{ size: "japanese-tcg", count: 70, label: "40 Main + 15 Extra + 15 Side" }],
        expansions: [
          { id: "main-60", name: "60-Card Grass / Pile Deck (+20 Main)", cards: [{ size: "japanese-tcg", count: 20 }] },
          { id: "extra-alt", name: "Distinct Extra Deck Color Pack (+15)", cards: [{ size: "japanese-tcg", count: 15 }] },
        ],
      },
    ],
  },
  {
    id: "lorcana",
    name: "Disney Lorcana TCG",
    category: "TCG",
    guideSlug: "tcg-card-sleeves/disney-lorcana-card-sleeve-size-guide",
    insertNote: "Lorcana uses 63×88 mm standard TCG sizing; matte clear fronts preserve Enchanted foil depth.",
    editions: [
      {
        id: "constructed-60",
        name: "60-Card Constructed Deck",
        baseCards: [{ size: "standard-tcg", count: 60, label: "60-Card Ink Deck" }],
        expansions: [
          { id: "set-204", name: "Complete 204-Card Set (1x Each)", cards: [{ size: "standard-tcg", count: 204 }] },
          { id: "playset-816", name: "Full 4x Playset Archive (+816 cards)", cards: [{ size: "standard-tcg", count: 816 }] },
        ],
      },
    ],
  },
  {
    id: "one-piece-tcg",
    name: "One Piece Card Game",
    category: "TCG",
    guideSlug: "tcg-card-sleeves/one-piece-tcg-card-sleeve-thickness-guide",
    insertNote: "One Piece uses thicker cardstock than MTG—avoid ultra-tight side-load inners that bow edges.",
    editions: [
      {
        id: "constructed",
        name: "50-Card Deck + 1 Leader + 10 DON!!",
        baseCards: [{ size: "standard-tcg", count: 61, label: "50 Main + 1 Leader + 10 DON!!" }],
        expansions: [
          { id: "booster-box", name: "OP Booster Box Pulls (+288 cards)", cards: [{ size: "standard-tcg", count: 288 }] },
        ],
      },
    ],
  },
  {
    id: "star-wars-unlimited",
    name: "Star Wars: Unlimited",
    category: "TCG",
    guideSlug: "tcg-card-sleeves/star-wars-unlimited-sleeve-size-guide",
    insertNote: "Standard 63.5×88 mm deck plus clear snap case or clear matte sleeve for double-sided Leaders.",
    editions: [
      {
        id: "premier",
        name: "Premier Deck (50 Main + 10 Side + Leader + Base)",
        baseCards: [{ size: "standard-tcg", count: 62, label: "50 Main + 10 Side + Leader + Base" }],
        expansions: [
          { id: "twin-suns", name: "Twin Suns 80-Card Multiplayer (+30)", cards: [{ size: "standard-tcg", count: 30 }] },
        ],
      },
    ],
  },
  {
    id: "flesh-and-blood",
    name: "Flesh and Blood TCG",
    category: "TCG",
    guideSlug: "tcg-card-sleeves/flesh-and-blood-sleeve-size-guide",
    insertNote: "Classic Constructed runs 80 cards total; sleeve Equipment & Hero in clear or distinct oversleeves.",
    editions: [
      {
        id: "cc-80",
        name: "Classic Constructed (80 Cards)",
        baseCards: [{ size: "standard-tcg", count: 80, label: "Deck + Equipment + Hero" }],
        expansions: [{ id: "blitz", name: "Additional Blitz Deck (+52 cards)", cards: [{ size: "standard-tcg", count: 52 }] }],
      },
    ],
  },
  {
    id: "digimon-tcg",
    name: "Digimon Card Game",
    category: "TCG",
    guideSlug: "tcg-card-sleeves/digimon-and-dragon-ball-tcg-sleeve-guide",
    insertNote: "Use a separate sleeve color for your 5-card Digi-Egg deck as required by official Bandai rules.",
    editions: [
      {
        id: "standard-55",
        name: "50 Main Deck + 5 Digi-Eggs",
        baseCards: [{ size: "standard-tcg", count: 55, label: "50 Main + 5 Digi-Eggs" }],
        expansions: [{ id: "second-deck", name: "Second Competitive Deck (+55)", cards: [{ size: "standard-tcg", count: 55 }] }],
      },
    ],
  },
  {
    id: "cardfight-vanguard",
    name: "Cardfight!! Vanguard",
    category: "TCG",
    guideSlug: "tcg-card-sleeves/cardfight-vanguard-japanese-sleeve-guide",
    insertNote: "Uses 59×86 mm Japanese size sleeves; Ride Deck (4 cards) requires distinct sleeve color.",
    editions: [
      {
        id: "standard-d",
        name: "Standard D-Format (50 Main + 4 Ride Deck)",
        baseCards: [{ size: "japanese-tcg", count: 54, label: "50 Main + 4 Ride Deck" }],
        expansions: [{ id: "g-zone", name: "Premium G-Zone (+16 cards)", cards: [{ size: "japanese-tcg", count: 16 }] }],
      },
    ],
  },

  // ================= BOARD GAMES & LCGs (65+ VERIFIED GAMES) =================
  {
    id: "catan",
    name: "Catan (Settlers of Catan)",
    category: "Board Game",
    guideSlug: "board-game-sleeves/catan-card-sleeve-size-and-expansion-count",
    insertNote: "60μm Sleeve Kings keep US 54×80 mm resource cards fitting inside the stock Catan 5th Ed plastic tray.",
    editions: [
      {
        id: "english-5th",
        name: "English / US Edition (4th, 5th & 6th Ed — 54×80 mm)",
        note: "US Mayfair & Catan Studio printings use 54×80 mm cards (Gamegenic Red Code).",
        baseCards: [{ size: "catan-us", count: 120, label: "95 Resource + 25 Development" }],
        expansions: [
          { id: "base-5-6", name: "Base 5–6 Player Extension (+34 cards)", cards: [{ size: "catan-us", count: 34 }] },
          { id: "cities-knights", name: "Cities & Knights (+96 cards)", cards: [{ size: "catan-us", count: 96 }] },
          { id: "ck-5-6", name: "Cities & Knights 5–6 Player (+18 cards)", cards: [{ size: "catan-us", count: 18 }] },
          { id: "traders-barbarians", name: "Traders & Barbarians (+59 cards)", cards: [{ size: "catan-us", count: 59 }] },
        ],
      },
      {
        id: "international-kosmos",
        name: "International / Kosmos Edition (44×68 mm Mini Euro)",
        note: "European Kosmos editions use Mini European 44×68 mm cards.",
        baseCards: [{ size: "mini-euro", count: 120, label: "95 Resource + 25 Development" }],
        expansions: [
          { id: "eu-5-6", name: "5–6 Player Extension (+34 cards)", cards: [{ size: "mini-euro", count: 34 }] },
          { id: "eu-ck", name: "Cities & Knights (+96 cards)", cards: [{ size: "mini-euro", count: 96 }] },
        ],
      },
    ],
  },
  {
    id: "wingspan",
    name: "Wingspan",
    category: "Board Game",
    guideSlug: "board-game-sleeves/wingspan-card-sleeve-size-and-expansion-count",
    insertNote: "Wingspan uses Standard American 57×89 mm (Gamegenic Green). 60μm sleeves fit inside the Nesting Box and stock bird tray.",
    editions: [
      {
        id: "base",
        name: "Wingspan Base Game (Stonemaier)",
        baseCards: [{ size: "standard-american", count: 212, label: "170 Bird + 26 Bonus + 16 Automa" }],
        expansions: [
          { id: "european", name: "European Expansion (+91 cards)", cards: [{ size: "standard-american", count: 91 }] },
          { id: "oceania", name: "Oceania Expansion (+105 cards)", cards: [{ size: "standard-american", count: 105 }] },
          { id: "asia", name: "Wingspan Asia (+116 cards)", cards: [{ size: "standard-american", count: 116 }] },
        ],
      },
    ],
  },
  {
    id: "wyrmspan",
    name: "Wyrmspan",
    category: "Board Game",
    guideSlug: "board-game-sleeves/wyrmspan-card-sleeve-size-guide",
    insertNote: "Wyrmspan uses two distinct sizes: 57×89 mm for Dragons/Caves and 44×68 mm for Dragon Facts/Objective cards.",
    editions: [
      {
        id: "base",
        name: "Wyrmspan Base Game (2024)",
        baseCards: [
          { size: "standard-american", count: 258, label: "183 Dragon + 75 Cave Cards" },
          { size: "mini-euro", count: 20, label: "Automa / Mini Cards" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "ticket-to-ride",
    name: "Ticket to Ride",
    category: "Board Game",
    guideSlug: "board-game-sleeves/ticket-to-ride-card-sleeve-size-guide",
    insertNote: "Base USA (2004) uses tiny 44×68 mm cards, while Europe & USA 1910 upgrade to full 56×87 / 57.5×89 mm cards!",
    editions: [
      {
        id: "usa-base",
        name: "Ticket to Ride: USA Base Game (Mini 44×68 mm)",
        baseCards: [{ size: "mini-euro", count: 144, label: "110 Train + 30 Ticket + 4 Summary" }],
        expansions: [],
      },
      {
        id: "europe-or-1910",
        name: "Ticket to Ride: Europe / USA 1910 (Standard US 57×89 mm)",
        baseCards: [{ size: "standard-american", count: 158, label: "110 Large Train + 46 Tickets + 2 Bonus" }],
        expansions: [
          { id: "europa-1912", name: "Europa 1912 Expansion (+101 cards)", cards: [{ size: "standard-american", count: 101 }] },
          { id: "usa-1910", name: "USA 1910 Full Replacement Deck (+181 cards)", cards: [{ size: "standard-american", count: 181 }] },
        ],
      },
    ],
  },
  {
    id: "terraforming-mars",
    name: "Terraforming Mars",
    category: "Board Game",
    guideSlug: "board-game-sleeves/terraforming-mars-card-sleeve-size-guide",
    insertNote: "All Terraforming Mars cards are Standard TCG 63.5×88 mm. With all expansions, 60μm sleeves keep the main project stack manageable.",
    editions: [
      {
        id: "base",
        name: "Terraforming Mars Base Game",
        baseCards: [{ size: "standard-tcg", count: 233, label: "208 Project + 17 Corp + 8 Reference" }],
        expansions: [
          { id: "prelude", name: "Prelude (+47 cards)", cards: [{ size: "standard-tcg", count: 47 }] },
          { id: "prelude-2", name: "Prelude 2 (+54 cards)", cards: [{ size: "standard-tcg", count: 54 }] },
          { id: "venus-next", name: "Venus Next (+54 cards)", cards: [{ size: "standard-tcg", count: 54 }] },
          { id: "colonies", name: "Colonies (+54 cards)", cards: [{ size: "standard-tcg", count: 54 }] },
          { id: "turmoil", name: "Turmoil (+52 cards)", cards: [{ size: "standard-tcg", count: 52 }] },
        ],
      },
    ],
  },
  {
    id: "ark-nova",
    name: "Ark Nova",
    category: "Board Game",
    guideSlug: "board-game-sleeves/ark-nova-card-sleeve-size-and-count",
    insertNote: "Ark Nova's 255 base cards are Standard 63.5×88 mm; 60μm sleeves prevent the massive Zoo deck from toppling mid-game.",
    editions: [
      {
        id: "base",
        name: "Ark Nova Base Game",
        baseCards: [{ size: "standard-tcg", count: 255, label: "212 Zoo + 12 Base Cons + 11 Scoring + 20 Action" }],
        expansions: [
          { id: "marine-worlds", name: "Marine Worlds Expansion (+80 cards)", cards: [{ size: "standard-tcg", count: 80 }] },
        ],
      },
    ],
  },
  {
    id: "gloomhaven",
    name: "Gloomhaven",
    category: "Board Game",
    guideSlug: "board-game-sleeves/gloomhaven-card-sleeve-size-and-count",
    insertNote: "Gloomhaven uses ~1,700 cards split between Standard (63.5×88) and Mini Euro (44×68). Sleeve active campaign classes first to save budget.",
    editions: [
      {
        id: "full-box",
        name: "Gloomhaven Full Campaign Box (1st / 2nd Printing)",
        baseCards: [
          { size: "standard-tcg", count: 722, label: "Ability, Event & Battle Goal Cards" },
          { size: "mini-euro", count: 1005, label: "Attack Modifiers, Monster Abilities & Items" },
        ],
        expansions: [
          {
            id: "forgotten-circles",
            name: "Forgotten Circles Expansion (+118 Std / +84 Mini)",
            cards: [
              { size: "standard-tcg", count: 118 },
              { size: "mini-euro", count: 84 },
            ],
          },
        ],
      },
      {
        id: "jaws-of-the-lion",
        name: "Gloomhaven: Jaws of the Lion",
        baseCards: [
          { size: "standard-tcg", count: 185, label: "Character Ability & City Event Cards" },
          { size: "mini-euro", count: 363, label: "Attack Modifiers, Monsters & Items" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "frosthaven",
    name: "Frosthaven",
    category: "Board Game",
    guideSlug: "board-game-sleeves/frosthaven-card-sleeve-size-and-count",
    insertNote: "Frosthaven contains over 2,300 cards—Sleeve Kings 60μm 110-packs cut total sleeving cost by 60% vs. 100μm sleeves.",
    editions: [
      {
        id: "base",
        name: "Frosthaven Full Campaign Box",
        baseCards: [
          { size: "standard-tcg", count: 924, label: "Ability, Outpost & Road Events" },
          { size: "mini-euro", count: 1450, label: "Modifiers, Items, Loot & Monsters" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "arkham-horror-lcg",
    name: "Arkham Horror: The Card Game (LCG)",
    category: "LCG",
    guideSlug: "board-game-sleeves/arkham-horror-lcg-card-sleeve-guide",
    insertNote: "Use clear matte sleeves on double-sided Act, Agenda, Location, and Investigator cards.",
    editions: [
      {
        id: "revised-core",
        name: "Revised Core Set",
        baseCards: [{ size: "standard-tcg", count: 375, label: "Player + Encounter + Scenario Cards" }],
        expansions: [
          { id: "campaign-box", name: "Full Campaign Expansion (+330 cards)", cards: [{ size: "standard-tcg", count: 330 }] },
          { id: "investigator-box", name: "Investigator Expansion (+250 cards)", cards: [{ size: "standard-tcg", count: 250 }] },
        ],
      },
    ],
  },
  {
    id: "marvel-champions",
    name: "Marvel Champions: The Card Game",
    category: "LCG",
    guideSlug: "board-game-sleeves/marvel-champions-lcg-sleeve-size-guide",
    insertNote: "Many players color-code Hero decks in Matte Blue/Black and Villain/Encounter decks in Matte Orange or Clear.",
    editions: [
      {
        id: "core",
        name: "Core Set (5 Heroes + 3 Villains)",
        baseCards: [{ size: "standard-tcg", count: 343, label: "Player + Encounter + Villain Cards" }],
        expansions: [
          { id: "campaign-box", name: "Big Campaign Box (+265 cards)", cards: [{ size: "standard-tcg", count: 265 }] },
          { id: "hero-pack", name: "Hero Pack (+60 cards)", cards: [{ size: "standard-tcg", count: 60 }] },
        ],
      },
    ],
  },
  {
    id: "lotr-lcg",
    name: "The Lord of the Rings: The Card Game (LCG)",
    category: "LCG",
    guideSlug: "board-game-sleeves/lotr-lcg-card-sleeve-size-guide",
    insertNote: "Revised Core Set holds 313 standard 63.5×88 mm cards; use clear sleeves for double-sided Quest cards.",
    editions: [
      {
        id: "revised-core",
        name: "Revised Core Set",
        baseCards: [{ size: "standard-tcg", count: 313, label: "Player + Encounter + Quest Cards" }],
        expansions: [
          { id: "saga-box", name: "Fellowship / Two Towers Saga Box (+330)", cards: [{ size: "standard-tcg", count: 330 }] },
        ],
      },
    ],
  },
  {
    id: "dominion",
    name: "Dominion",
    category: "Board Game",
    guideSlug: "board-game-sleeves/dominion-card-sleeve-size-and-box-guide",
    insertNote: "Dominion uses Euro 59×92 mm (Gamegenic Purple). 60μm Sleeve Kings fit inside the stock vac-formed tray; 100μm sleeves require a custom insert.",
    editions: [
      {
        id: "base-2e",
        name: "Dominion 2nd Edition Base Set",
        baseCards: [{ size: "standard-euro", count: 500, label: "500 Base Kingdom, Treasure & Victory Cards" }],
        expansions: [
          { id: "intrigue", name: "Intrigue 2nd Edition (+300 cards)", cards: [{ size: "standard-euro", count: 300 }] },
          { id: "prosperity", name: "Prosperity 2nd Edition (+300 cards)", cards: [{ size: "standard-euro", count: 300 }] },
          { id: "seaside", name: "Seaside 2nd Edition (+300 cards)", cards: [{ size: "standard-euro", count: 300 }] },
          { id: "plunder", name: "Plunder Expansion (+500 cards)", cards: [{ size: "standard-euro", count: 500 }] },
        ],
      },
    ],
  },
  {
    id: "7-wonders",
    name: "7 Wonders (2nd Edition)",
    category: "Board Game",
    guideSlug: "board-game-sleeves/7-wonders-card-sleeve-size-guide",
    insertNote: "7 Wonders uses oversized 65×100 mm cards (Gamegenic Brown Code). Sleeved Age decks fit cleanly in the 2nd Edition tray.",
    editions: [
      {
        id: "second-ed",
        name: "7 Wonders 2nd Edition Base Game",
        baseCards: [{ size: "magnum-7wonders", count: 148, label: "Age I, II & III Cards" }],
        expansions: [
          { id: "leaders", name: "Leaders Expansion (+58 cards)", cards: [{ size: "magnum-7wonders", count: 58 }] },
          { id: "cities", name: "Cities Expansion (+42 cards)", cards: [{ size: "magnum-7wonders", count: 42 }] },
          { id: "armada", name: "Armada Expansion (+54 cards)", cards: [{ size: "magnum-7wonders", count: 54 }] },
        ],
      },
    ],
  },
  {
    id: "7-wonders-duel",
    name: "7 Wonders Duel",
    category: "Board Game",
    guideSlug: "board-game-sleeves/7-wonders-duel-card-sleeve-size-guide",
    insertNote: "Unlike big 7 Wonders, Duel uses Mini Euro 44×68 mm Age cards + 65×100 mm Wonder cards.",
    editions: [
      {
        id: "base",
        name: "7 Wonders Duel Base Game",
        baseCards: [
          { size: "mini-euro", count: 73, label: "Age I–III & Guild Cards" },
          { size: "magnum-7wonders", count: 12, label: "Oversized Wonder Cards" },
        ],
        expansions: [
          {
            id: "pantheon",
            name: "Pantheon (+15 Mini Euro + 2 Wonders)",
            cards: [
              { size: "mini-euro", count: 15 },
              { size: "magnum-7wonders", count: 2 },
            ],
          },
          {
            id: "agora",
            name: "Agora (+39 Mini Euro + 2 Wonders)",
            cards: [
              { size: "mini-euro", count: 39 },
              { size: "magnum-7wonders", count: 2 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "dixit",
    name: "Dixit / Dixit Odyssey",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/dixit-card-sleeve-size-guide",
    insertNote: "Dixit uses oversized 80×120 mm full-art cards (Gamegenic Sand Code).",
    editions: [
      {
        id: "base",
        name: "Dixit Base Game (84 Cards)",
        baseCards: [{ size: "magnum-dixit", count: 84, label: "84 Illustrated Story Cards" }],
        expansions: [
          { id: "exp-1", name: "Any Dixit Expansion Pack (+84 cards)", cards: [{ size: "magnum-dixit", count: 84 }] },
          { id: "exp-2", name: "Second Dixit Expansion (+84 cards)", cards: [{ size: "magnum-dixit", count: 84 }] },
        ],
      },
    ],
  },
  {
    id: "root",
    name: "Root",
    category: "Board Game",
    guideSlug: "board-game-sleeves/root-board-game-card-sleeve-size-guide",
    insertNote: "All Root faction, shared deck, and Exiles & Partisans cards are Standard 63.5×88 mm.",
    editions: [
      {
        id: "base",
        name: "Root Base Game",
        baseCards: [{ size: "standard-tcg", count: 98, label: "Shared Deck, Quests, Vagabond & Overview" }],
        expansions: [
          { id: "exiles", name: "Exiles & Partisans Deck (+58 cards)", cards: [{ size: "standard-tcg", count: 58 }] },
          { id: "riverfolk", name: "Riverfolk Expansion (+20 cards)", cards: [{ size: "standard-tcg", count: 20 }] },
          { id: "underworld", name: "Underworld Expansion (+18 cards)", cards: [{ size: "standard-tcg", count: 18 }] },
          { id: "marauder", name: "Marauder Expansion (+32 cards)", cards: [{ size: "standard-tcg", count: 32 }] },
        ],
      },
    ],
  },
  {
    id: "spirit-island",
    name: "Spirit Island",
    category: "Board Game",
    guideSlug: "board-game-sleeves/spirit-island-card-sleeve-size-guide",
    insertNote: "Uses Standard 63.5×88 mm power/fear/event cards plus Mini Euro 44×68 mm Invader cards.",
    editions: [
      {
        id: "base",
        name: "Spirit Island Base Game",
        baseCards: [
          { size: "standard-tcg", count: 111, label: "Power, Fear & Blight Cards" },
          { size: "mini-euro", count: 15, label: "Invader Cards" },
        ],
        expansions: [
          { id: "branch-claw", name: "Branch & Claw (+115 Std cards)", cards: [{ size: "standard-tcg", count: 115 }] },
          { id: "jagged-earth", name: "Jagged Earth (+157 Std cards)", cards: [{ size: "standard-tcg", count: 157 }] },
          { id: "nature-incarnate", name: "Nature Incarnate (+62 Std cards)", cards: [{ size: "standard-tcg", count: 62 }] },
        ],
      },
    ],
  },
  {
    id: "dune-imperium",
    name: "Dune: Imperium & Uprising",
    category: "Board Game",
    guideSlug: "board-game-sleeves/dune-imperium-uprising-sleeve-size-guide",
    insertNote: "Heavily shuffled deck-builder—premium 100μm matte sleeves dramatically upgrade Intrigue and Imperium row handling.",
    editions: [
      {
        id: "base",
        name: "Dune: Imperium Base Game",
        baseCards: [
          { size: "standard-tcg", count: 170, label: "Imperium, Starter & Reserve Decks" },
          { size: "mini-euro", count: 58, label: "Intrigue & Conflict Cards" },
        ],
        expansions: [
          {
            id: "rise-ix",
            name: "Rise of Ix (+55 Std / +22 Mini Euro)",
            cards: [
              { size: "standard-tcg", count: 55 },
              { size: "mini-euro", count: 22 },
            ],
          },
          {
            id: "immortality",
            name: "Immortality (+52 Std / +12 Mini Euro)",
            cards: [
              { size: "standard-tcg", count: 52 },
              { size: "mini-euro", count: 12 },
            ],
          },
        ],
      },
      {
        id: "uprising",
        name: "Dune: Imperium – Uprising",
        baseCards: [
          { size: "standard-tcg", count: 194, label: "Imperium, Starter & Reserve" },
          { size: "mini-euro", count: 60, label: "Intrigue & Conflict Cards" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "everdell",
    name: "Everdell",
    category: "Board Game",
    guideSlug: "board-game-sleeves/everdell-card-sleeve-size-and-expansions",
    insertNote: "Critter & Construction cards are Standard 63.5×88 mm; Forest/Event cards are Mini Euro 44×68 mm.",
    editions: [
      {
        id: "base",
        name: "Everdell Base Game",
        baseCards: [
          { size: "standard-tcg", count: 128, label: "Critter & Construction Deck" },
          { size: "mini-euro", count: 27, label: "Forest & Special Events" },
        ],
        expansions: [
          { id: "pearlbrook", name: "Pearlbrook (+24 Std / +16 Mini)", cards: [{ size: "standard-tcg", count: 24 }, { size: "mini-euro", count: 16 }] },
          { id: "spirecrest", name: "Spirecrest (+24 Std / +46 Mini)", cards: [{ size: "standard-tcg", count: 24 }, { size: "mini-euro", count: 46 }] },
          { id: "bellfaire", name: "Bellfaire (+15 Mini)", cards: [{ size: "mini-euro", count: 15 }] },
          { id: "newleaf", name: "Newleaf (+65 Std / +36 Mini)", cards: [{ size: "standard-tcg", count: 65 }, { size: "mini-euro", count: 36 }] },
        ],
      },
    ],
  },
  {
    id: "brass-birmingham",
    name: "Brass: Birmingham",
    category: "Board Game",
    guideSlug: "board-game-sleeves/brass-birmingham-card-sleeve-size-guide",
    insertNote: "Only 72 Standard 63.5×88 mm cards—1 single pack of Dragon Shield Matte or Gamegenic Prime covers the whole box.",
    editions: [
      {
        id: "base",
        name: "Brass: Birmingham (Retail & Deluxe)",
        baseCards: [{ size: "standard-tcg", count: 72, label: "64 Location/Industry + 8 Wild Cards" }],
        expansions: [],
      },
    ],
  },
  {
    id: "scythe",
    name: "Scythe",
    category: "Board Game",
    guideSlug: "board-game-sleeves/scythe-card-sleeve-size-guide",
    insertNote: "Scythe mixes three sleeve dimensions: Standard American (57×89), Mini Euro (44×68), and Tarot (70×120).",
    editions: [
      {
        id: "base",
        name: "Scythe Base Game",
        baseCards: [
          { size: "standard-american", count: 80, label: "Objective, Factory, Automa & Reference" },
          { size: "mini-euro", count: 42, label: "Combat Cards" },
          { size: "tarot", count: 28, label: "Encounter Cards" },
        ],
        expansions: [
          { id: "invaders", name: "Invaders from Afar (+6 Std US)", cards: [{ size: "standard-american", count: 6 }] },
          { id: "fenris", name: "Rise of Fenris (+16 Std US)", cards: [{ size: "standard-american", count: 16 }] },
        ],
      },
    ],
  },
  {
    id: "slay-the-spire",
    name: "Slay the Spire: The Board Game",
    category: "Board Game",
    guideSlug: "board-game-sleeves/slay-the-spire-board-game-sleeve-guide",
    insertNote: "Includes stock art sleeves for player cards, which must be opaque-backed for card flipping upgrades.",
    editions: [
      {
        id: "base",
        name: "Slay the Spire Base Box (All 4 Characters)",
        baseCards: [
          { size: "standard-tcg", count: 730, label: "Character, Relic, Potion & Status Cards" },
          { size: "mini-euro", count: 110, label: "Enemy & Summon Cards" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "nemesis",
    name: "Nemesis & Nemesis Lockdown",
    category: "Board Game",
    guideSlug: "board-game-sleeves/nemesis-board-game-sleeve-size-guide",
    insertNote: "Nemesis uses Standard 63.5×88 mm action/item/event decks and Mini Euro 44×68 mm contamination/item cards.",
    editions: [
      {
        id: "base",
        name: "Nemesis Base Game",
        baseCards: [
          { size: "standard-tcg", count: 225, label: "Action, Event, Contamination & Objective" },
          { size: "mini-euro", count: 110, label: "Item & Craftable Cards" },
        ],
        expansions: [
          { id: "aftermath", name: "Aftermath + Void Seeders (+120 Std / +40 Mini)", cards: [{ size: "standard-tcg", count: 120 }, { size: "mini-euro", count: 40 }] },
        ],
      },
    ],
  },
  {
    id: "twilight-imperium-4",
    name: "Twilight Imperium (4th Edition)",
    category: "Board Game",
    guideSlug: "board-game-sleeves/twilight-imperium-4th-edition-sleeve-guide",
    insertNote: "TI4 uses 454 Mini American (41×63 mm) cards—Prophecy of Kings doubles that total to nearly 900.",
    editions: [
      {
        id: "base",
        name: "Twilight Imperium 4th Edition Base",
        baseCards: [{ size: "mini-american", count: 454, label: "Action, Agenda, Planet, Tech & Objectives" }],
        expansions: [
          { id: "pok", name: "Prophecy of Kings (+436 Mini US)", cards: [{ size: "mini-american", count: 436 }] },
        ],
      },
    ],
  },
  {
    id: "eldritch-horror",
    name: "Eldritch Horror",
    category: "Board Game",
    guideSlug: "board-game-sleeves/eldritch-horror-card-sleeve-size-guide",
    insertNote: "Classic FFG sizing: Standard American (57×89 Green) + Mini American (41×63 Yellow).",
    editions: [
      {
        id: "base",
        name: "Eldritch Horror Base Game",
        baseCards: [
          { size: "standard-american", count: 303, label: "Encounter, Mythos & Mystery Cards" },
          { size: "mini-american", count: 148, label: "Asset, Condition & Spell Cards" },
        ],
        expansions: [
          { id: "forsaken-lore", name: "Forsaken Lore (+150 Std US / +84 Mini US)", cards: [{ size: "standard-american", count: 150 }, { size: "mini-american", count: 84 }] },
        ],
      },
    ],
  },
  {
    id: "lost-ruins-of-arnak",
    name: "Lost Ruins of Arnak",
    category: "Board Game",
    guideSlug: "board-game-sleeves/lost-ruins-of-arnak-sleeve-size-guide",
    insertNote: "110 base Standard 63.5×88 mm cards—1 single Sleeve Kings 110-pack covers the entire base game.",
    editions: [
      {
        id: "base",
        name: "Lost Ruins of Arnak Base Game",
        baseCards: [{ size: "standard-tcg", count: 110, label: "Item, Artifact, Fear & Starter Cards" }],
        expansions: [
          { id: "expedition-leaders", name: "Expedition Leaders (+65 cards)", cards: [{ size: "standard-tcg", count: 65 }] },
          { id: "missing-expedition", name: "The Missing Expedition (+68 cards)", cards: [{ size: "standard-tcg", count: 68 }] },
        ],
      },
    ],
  },
  {
    id: "clank",
    name: "Clank! & Clank! Catacombs",
    category: "Board Game",
    guideSlug: "board-game-sleeves/clank-deck-building-sleeve-size-guide",
    insertNote: "Deck-builder shuffled dozens of times per game—premium matte 100μm sleeves are strongly recommended.",
    editions: [
      {
        id: "base",
        name: "Clank! Base Game / Catacombs",
        baseCards: [{ size: "standard-tcg", count: 184, label: "Dungeon Deck, Starters & Reserve" }],
        expansions: [
          { id: "sunken-treasures", name: "Sunken Treasures (+35 cards)", cards: [{ size: "standard-tcg", count: 35 }] },
          { id: "mummy", name: "The Mummy's Curse (+40 cards)", cards: [{ size: "standard-tcg", count: 40 }] },
        ],
      },
    ],
  },
  {
    id: "heat-pedal",
    name: "Heat: Pedal to the Metal",
    category: "Board Game",
    guideSlug: "board-game-sleeves/heat-pedal-to-the-metal-sleeve-size-guide",
    insertNote: "The stock Days of Wonder plastic insert was designed from day one to hold all 240+ cards fully sleeved!",
    editions: [
      {
        id: "base",
        name: "Heat: Pedal to the Metal Base",
        baseCards: [{ size: "standard-american", count: 244, label: "Speed, Heat, Stress, Upgrade & Legends" }],
        expansions: [
          { id: "heavy-rain", name: "Heavy Rain Expansion (+42 cards)", cards: [{ size: "standard-american", count: 42 }] },
        ],
      },
    ],
  },
  {
    id: "munchkin",
    name: "Munchkin",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/munchkin-card-sleeve-size-guide",
    insertNote: "Munchkin uses Standard American 56×87 / 57.5×89 mm cards (Gamegenic Green Code).",
    editions: [
      {
        id: "base",
        name: "Munchkin Base Game (168 Cards)",
        baseCards: [{ size: "standard-american", count: 168, label: "95 Door + 73 Treasure Cards" }],
        expansions: [
          { id: "unnatural-axe", name: "Munchkin 2: Unnatural Axe (+112 cards)", cards: [{ size: "standard-american", count: 112 }] },
          { id: "clerical-errors", name: "Munchkin 3: Clerical Errors (+112 cards)", cards: [{ size: "standard-american", count: 112 }] },
        ],
      },
    ],
  },
  {
    id: "exploding-kittens",
    name: "Exploding Kittens",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/exploding-kittens-and-party-game-sleeves",
    insertNote: "Standard 63.5×88 mm cards—one 60ct or 100ct pack protects the base game against drink spills.",
    editions: [
      {
        id: "base",
        name: "Exploding Kittens Original Edition",
        baseCards: [{ size: "standard-tcg", count: 56, label: "Base 56-Card Deck" }],
        expansions: [
          { id: "imploding", name: "Imploding Kittens (+20 cards)", cards: [{ size: "standard-tcg", count: 20 }] },
          { id: "streaking", name: "Streaking Kittens (+15 cards)", cards: [{ size: "standard-tcg", count: 15 }] },
        ],
      },
    ],
  },
  {
    id: "uno-party",
    name: "UNO / Phase 10 / Skip-Bo",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/uno-phase-10-skip-bo-card-sleeve-sizes",
    insertNote: "Classic UNO cards measure 56×87 mm (Standard American Green Code), NOT 63.5×88 mm poker size!",
    editions: [
      {
        id: "uno",
        name: "UNO Classic Deck (108–112 Cards)",
        baseCards: [{ size: "standard-american", count: 112, label: "112 UNO Cards" }],
        expansions: [
          { id: "no-mercy", name: "UNO Show 'Em No Mercy (+168 cards)", cards: [{ size: "standard-american", count: 168 }] },
        ],
      },
    ],
  },
  {
    id: "unstable-unicorns",
    name: "Unstable Unicorns & Here to Slay",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/unstable-unicorns-here-to-slay-sleeve-guide",
    insertNote: "Standard 63.5×88 mm cards; Here to Slay also has oversized Tarot-sized Party Leader & Monster cards.",
    editions: [
      {
        id: "unstable",
        name: "Unstable Unicorns 2nd Edition",
        baseCards: [{ size: "standard-tcg", count: 135, label: "Base Deck + Reference" }],
        expansions: [{ id: "nsfw-exp", name: "Any 54-Card Expansion (+54)", cards: [{ size: "standard-tcg", count: 54 }] }],
      },
      {
        id: "here-to-slay",
        name: "Here to Slay Base Game",
        baseCards: [
          { size: "standard-tcg", count: 115, label: "Main Deck + Rules" },
          { size: "tarot", count: 21, label: "Party Leader & Monster Cards" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "pandemic",
    name: "Pandemic & Pandemic Legacy",
    category: "Board Game",
    guideSlug: "board-game-sleeves/pandemic-card-sleeve-size-guide",
    insertNote: "Standard 63.5×88 mm cards; sleeving the Infection Deck prevents wear-based card tracking.",
    editions: [
      {
        id: "base",
        name: "Pandemic Base Game",
        baseCards: [{ size: "standard-tcg", count: 118, label: "59 Player + 48 Infection + 7 Role + 4 Ref" }],
        expansions: [{ id: "on-the-brink", name: "On the Brink (+38 cards)", cards: [{ size: "standard-tcg", count: 38 }] }],
      },
    ],
  },
  {
    id: "viticulture",
    name: "Viticulture Essential Edition",
    category: "Board Game",
    guideSlug: "board-game-sleeves/viticulture-essential-edition-sleeve-guide",
    insertNote: "Uses Euro 59×92 mm (Purple) for Visitor/Vine/Order cards and Mini Euro 44×68 mm for Mama/Papa/Automa cards.",
    editions: [
      {
        id: "essential",
        name: "Viticulture Essential Edition",
        baseCards: [
          { size: "standard-euro", count: 190, label: "Vine, Order & Visitor Decks" },
          { size: "mini-euro", count: 60, label: "Mama, Papa, Field & Automa" },
        ],
        expansions: [
          { id: "tuscany", name: "Tuscany Essential (+50 Std Euro)", cards: [{ size: "standard-euro", count: 50 }] },
        ],
      },
    ],
  },
  {
    id: "earth-board-game",
    name: "Earth",
    category: "Board Game",
    guideSlug: "board-game-sleeves/earth-board-game-sleeve-size-guide",
    insertNote: "Earth contains 364 Standard American 57.5×89 mm cards—use 60μm Sleeve Kings so the deck fits the box.",
    editions: [
      {
        id: "base",
        name: "Earth Base Game",
        baseCards: [{ size: "standard-american", count: 364, label: "Earth, Island, Climate & Ecosystem Cards" }],
        expansions: [],
      },
    ],
  },
  {
    id: "flamecraft",
    name: "Flamecraft",
    category: "Board Game",
    guideSlug: "board-game-sleeves/flamecraft-card-sleeve-size-guide",
    insertNote: "Mixes 63.5×88 mm Artisan/Enchantment cards with 70×120 mm Tarot-sized Shop cards.",
    editions: [
      {
        id: "base",
        name: "Flamecraft Base Game",
        baseCards: [
          { size: "standard-tcg", count: 112, label: "Artisan, Fancy Dragon & Enchantment" },
          { size: "tarot", count: 34, label: "Shop Cards" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "agricola",
    name: "Agricola (Revised Edition)",
    category: "Board Game",
    guideSlug: "board-game-sleeves/agricola-revised-edition-sleeve-guide",
    insertNote: "Standard European 59×92 mm (Gamegenic Purple Code).",
    editions: [
      {
        id: "revised",
        name: "Agricola Revised Edition",
        baseCards: [{ size: "standard-euro", count: 120, label: "Occupations, Improvements & Round Cards" }],
        expansions: [
          { id: "5-6", name: "5–6 Player Expansion (+48 cards)", cards: [{ size: "standard-euro", count: 48 }] },
          { id: "artifex", name: "Artifex / Bubulcus Deck (+120 cards)", cards: [{ size: "standard-euro", count: 120 }] },
        ],
      },
    ],
  },
  {
    id: "great-western-trail",
    name: "Great Western Trail (2nd Edition)",
    category: "Board Game",
    guideSlug: "board-game-sleeves/great-western-trail-sleeve-size-guide",
    insertNote: "Uses Standard American 57.5×89 mm (Green Code) for cattle & objective cards.",
    editions: [
      {
        id: "2e",
        name: "Great Western Trail 2nd Edition",
        baseCards: [{ size: "standard-american", count: 132, label: "Cattle, Objectives & Simmental" }],
        expansions: [
          { id: "rails-north", name: "Rails to the North (+24 cards)", cards: [{ size: "standard-american", count: 24 }] },
        ],
      },
    ],
  },
  {
    id: "star-realms",
    name: "Star Realms & Hero Realms",
    category: "Board Game",
    guideSlug: "board-game-sleeves/star-realms-hero-realms-sleeve-guide",
    insertNote: "128 Standard 63.5×88 mm cards—shuffle-heavy game best served by matte 100μm sleeves.",
    editions: [
      {
        id: "core",
        name: "Star Realms Core Set",
        baseCards: [{ size: "standard-tcg", count: 128, label: "Trade Deck, Explorers & Starters" }],
        expansions: [{ id: "frontiers", name: "Frontiers Standalone (+152 cards)", cards: [{ size: "standard-tcg", count: 152 }] }],
      },
    ],
  },
  {
    id: "aeons-end",
    name: "Aeon's End",
    category: "Board Game",
    guideSlug: "board-game-sleeves/aeons-end-card-sleeve-size-guide",
    insertNote: "Zero-shuffling cooperative deck-builder with 316 Standard 63.5×88 mm cards per core box.",
    editions: [
      {
        id: "core",
        name: "Aeon's End Core Box",
        baseCards: [{ size: "standard-tcg", count: 316, label: "Gems, Relics, Spells & Nemesis Deck" }],
        expansions: [{ id: "war-eternal", name: "War Eternal Standalone (+350 cards)", cards: [{ size: "standard-tcg", count: 350 }] }],
      },
    ],
  },
  {
    id: "marvel-legendary",
    name: "Legendary: A Marvel Deck Building Game",
    category: "Board Game",
    guideSlug: "board-game-sleeves/marvel-legendary-card-sleeve-guide",
    insertNote: "Core set contains 560 Standard 63.5×88 mm cards—Sleeve Kings 60μm or TitanShield 150ct keep costs reasonable.",
    editions: [
      {
        id: "core",
        name: "Marvel Legendary Core Set",
        baseCards: [{ size: "standard-tcg", count: 560, label: "Heroes, Villains, Masterminds & Bystanders" }],
        expansions: [
          { id: "dark-city", name: "Dark City Big Box (+350 cards)", cards: [{ size: "standard-tcg", count: 350 }] },
          { id: "small-box", name: "Small-Box Expansion (+100 cards)", cards: [{ size: "standard-tcg", count: 100 }] },
        ],
      },
    ],
  },
  {
    id: "cosmic-encounter",
    name: "Cosmic Encounter",
    category: "Board Game",
    guideSlug: "board-game-sleeves/cosmic-encounter-card-sleeve-size-guide",
    insertNote: "162 Standard American 57.5×89 mm cards in the FFG base game (excluding oversized alien sheets).",
    editions: [
      {
        id: "base",
        name: "Cosmic Encounter Base Game",
        baseCards: [{ size: "standard-american", count: 162, label: "Cosmic, Destiny, Flare & Tech Cards" }],
        expansions: [{ id: "incursion", name: "Cosmic Incursion (+58 cards)", cards: [{ size: "standard-american", count: 58 }] }],
      },
    ],
  },
  {
    id: "betrayal-3e",
    name: "Betrayal at House on the Hill (3rd Ed)",
    category: "Board Game",
    guideSlug: "board-game-sleeves/betrayal-at-house-on-the-hill-sleeve-guide",
    insertNote: "3rd Edition uses Standard American 57.5×89 mm cards (older 2nd Ed used longer 57×110 mm cards).",
    editions: [
      {
        id: "3e",
        name: "3rd Edition (2022+)",
        baseCards: [{ size: "standard-american", count: 80, label: "Event, Item & Omen Cards" }],
        expansions: [],
      },
    ],
  },
  {
    id: "dead-of-winter",
    name: "Dead of Winter",
    category: "Board Game",
    guideSlug: "board-game-sleeves/dead-of-winter-card-sleeve-size-guide",
    insertNote: "340+ Standard 63.5×88 mm cards—sleeving the Crossroads and Crisis decks stops players from spotting traitor cards.",
    editions: [
      {
        id: "base",
        name: "Dead of Winter Base Game",
        baseCards: [{ size: "standard-tcg", count: 344, label: "Item, Crossroads, Crisis & Objective" }],
        expansions: [],
      },
    ],
  },
  {
    id: "zombicide-2e",
    name: "Zombicide (2nd Edition & Black Plague)",
    category: "Board Game",
    guideSlug: "board-game-sleeves/zombicide-card-sleeve-size-guide",
    insertNote: "Uses Mini American 41×63 mm (Gamegenic Yellow Code) for equipment and zombie spawn decks.",
    editions: [
      {
        id: "2e",
        name: "Zombicide 2nd Edition Base",
        baseCards: [{ size: "mini-american", count: 107, label: "63 Equipment + 40 Spawn + 4 Abomination" }],
        expansions: [{ id: "washington", name: "Washington Z.C. (+120 Mini US)", cards: [{ size: "mini-american", count: 120 }] }],
      },
    ],
  },
  {
    id: "villainous",
    name: "Disney / Marvel / Star Wars Villainous",
    category: "Board Game",
    guideSlug: "board-game-sleeves/disney-villainous-card-sleeve-size-guide",
    insertNote: "Each Villain uses 45 Standard 63.5×88 mm cards (30 Villain + 15 Fate)—270 cards in the 6-villain core box.",
    editions: [
      {
        id: "core-6",
        name: "Worst Takes It All (6 Villains)",
        baseCards: [{ size: "standard-tcg", count: 270, label: "6 × (30 Villain + 15 Fate)" }],
        expansions: [{ id: "exp-3", name: "3-Villain Expandalone (+135 cards)", cards: [{ size: "standard-tcg", count: 135 }] }],
      },
    ],
  },
  {
    id: "war-of-the-ring",
    name: "War of the Ring (2nd Edition)",
    category: "Board Game",
    guideSlug: "board-game-sleeves/war-of-the-ring-card-sleeve-size-guide",
    insertNote: "Uses oversized 70×120 mm Tarot-class Event & Character cards (110 cards base).",
    editions: [
      {
        id: "2e",
        name: "War of the Ring 2nd Edition",
        baseCards: [{ size: "tarot", count: 110, label: "96 Event + 14 Character/Companion" }],
        expansions: [{ id: "lords", name: "Lords of Middle-earth (+24 Tarot)", cards: [{ size: "tarot", count: 24 }] }],
      },
    ],
  },
  {
    id: "star-wars-rebellion",
    name: "Star Wars: Rebellion",
    category: "Board Game",
    guideSlug: "board-game-sleeves/star-wars-rebellion-sleeve-size-guide",
    insertNote: "Standard American (57×89 Green) for Mission/Action/Objective + Mini American (41×63 Yellow) for Probe/Tactic.",
    editions: [
      {
        id: "base",
        name: "Star Wars: Rebellion Base Game",
        baseCards: [
          { size: "standard-american", count: 115, label: "Mission, Action & Objective" },
          { size: "mini-american", count: 68, label: "Probe & Tactic Cards" },
        ],
        expansions: [
          { id: "rise-empire", name: "Rise of the Empire (+56 Std US / +36 Mini US)", cards: [{ size: "standard-american", count: 56 }, { size: "mini-american", count: 36 }] },
        ],
      },
    ],
  },
  {
    id: "king-of-tokyo",
    name: "King of Tokyo",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/king-of-tokyo-card-sleeve-size-guide",
    insertNote: "66 Standard 63.5×88 mm Power Cards—one single pack covers the entire base game.",
    editions: [
      {
        id: "base",
        name: "King of Tokyo Base Game",
        baseCards: [{ size: "standard-tcg", count: 66, label: "66 Power Cards" }],
        expansions: [{ id: "power-up", name: "Power Up! (+56 Evolution Cards)", cards: [{ size: "standard-tcg", count: 56 }] }],
      },
    ],
  },
  {
    id: "sushi-go-party",
    name: "Sushi Go Party!",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/sushi-go-party-card-sleeve-size-guide",
    insertNote: "181 Standard American 57.5×89 mm cards—use 60μm sleeves so sleeved stacks fit in the metal tin.",
    editions: [
      {
        id: "party",
        name: "Sushi Go Party! Tin",
        baseCards: [{ size: "standard-american", count: 181, label: "181 Sushi Cards" }],
        expansions: [],
      },
    ],
  },
  {
    id: "the-crew",
    name: "The Crew (Planet Nine & Mission Deep Sea)",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/the-crew-card-sleeve-size-guide",
    insertNote: "Standard American 57.5×89 mm playing cards plus Mini Euro 44×68 mm task cards.",
    editions: [
      {
        id: "deep-sea",
        name: "The Crew: Mission Deep Sea",
        baseCards: [
          { size: "standard-american", count: 45, label: "40 Playing + 5 Reminder" },
          { size: "mini-euro", count: 96, label: "96 Task Cards" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "love-letter",
    name: "Love Letter (2019 Edition)",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/love-letter-and-coup-card-sleeve-guide",
    insertNote: "Crucial to sleeve! With only 21 cards, a single fingernail mark on the Princess breaks the game.",
    editions: [
      {
        id: "2019",
        name: "Love Letter 2019 (21 Character + 6 Ref)",
        baseCards: [{ size: "standard-tcg", count: 27, label: "21 Character + 6 Reference" }],
        expansions: [],
      },
    ],
  },
  {
    id: "codenames",
    name: "Codenames & Codenames Duet",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/codenames-card-sleeve-size-guide",
    insertNote: "Codenames word cards are compact 44×68 mm Mini Euro size (200 word cards + 40 key cards).",
    editions: [
      {
        id: "base",
        name: "Codenames Base Game",
        baseCards: [{ size: "mini-euro", count: 240, label: "200 Word + 40 Key Cards" }],
        expansions: [{ id: "duet", name: "Codenames Duet (+200 Word Cards)", cards: [{ size: "mini-euro", count: 200 }] }],
      },
    ],
  },
  {
    id: "forest-shuffle",
    name: "Forest Shuffle",
    category: "Board Game",
    guideSlug: "board-game-sleeves/forest-shuffle-and-harmonies-sleeve-guide",
    insertNote: "180 Standard European 59×92 mm cards (Purple Code)—frequently shuffled tableau builder.",
    editions: [
      {
        id: "base",
        name: "Forest Shuffle Base Game",
        baseCards: [{ size: "standard-euro", count: 180, label: "Tree & Species Cards" }],
        expansions: [{ id: "alpine", name: "Alpine Expansion (+36 cards)", cards: [{ size: "standard-euro", count: 36 }] }],
      },
    ],
  },
  {
    id: "radlands",
    name: "Radlands",
    category: "Board Game",
    guideSlug: "board-game-sleeves/radlands-and-mindbug-sleeve-size-guide",
    insertNote: "Retail paper cards are Standard 63.5×88 mm (Deluxe Edition uses waterproof PVC plastic cards).",
    editions: [
      {
        id: "retail",
        name: "Radlands Retail Edition",
        baseCards: [{ size: "standard-tcg", count: 108, label: "Draw Deck, Camps & Reference" }],
        expansions: [],
      },
    ],
  },
  {
    id: "power-grid",
    name: "Power Grid (Recharged)",
    category: "Board Game",
    guideSlug: "board-game-sleeves/power-grid-and-concordia-sleeve-guide",
    insertNote: "Power Grid uses 70×70 mm square Power Plant cards (Gamegenic Teal Square Code).",
    editions: [
      {
        id: "recharged",
        name: "Power Grid Recharged",
        baseCards: [{ size: "square-70", count: 54, label: "Power Plant & Summary Cards" }],
        expansions: [],
      },
    ],
  },
  {
    id: "marvel-united",
    name: "Marvel United",
    category: "Board Game",
    guideSlug: "board-game-sleeves/marvel-united-card-sleeve-size-guide",
    insertNote: "Standard 63.5×88 mm cards—each Hero adds 12 cards and each Villain adds 18 cards.",
    editions: [
      {
        id: "core",
        name: "Marvel United Core Box",
        baseCards: [{ size: "standard-tcg", count: 138, label: "84 Hero + 36 Master Plan + 18 Threat" }],
        expansions: [{ id: "xmen", name: "X-Men Core Box (+156 cards)", cards: [{ size: "standard-tcg", count: 156 }] }],
      },
    ],
  },
  {
    id: "cascadia",
    name: "Cascadia",
    category: "Board Game",
    guideSlug: "board-game-sleeves/cascadia-and-white-castle-sleeve-guide",
    insertNote: "Only 21 Tarot-class 70×120 mm Wildlife Scoring Cards—one 50ct pack covers Base + Landmarks.",
    editions: [
      {
        id: "base",
        name: "Cascadia Base Game",
        baseCards: [{ size: "tarot", count: 21, label: "21 Wildlife Scoring Cards" }],
        expansions: [{ id: "landmarks", name: "Landmarks Expansion (+15 Scoring Cards)", cards: [{ size: "tarot", count: 15 }] }],
      },
    ],
  },
  {
    id: "obsession",
    name: "Obsession",
    category: "Board Game",
    guideSlug: "board-game-sleeves/obsession-board-game-sleeve-size-guide",
    insertNote: "Standard 63.5×88 mm Guest & Objective cards—160+ cards in base + Upstairs, Downstairs.",
    editions: [
      {
        id: "2e",
        name: "Obsession 2nd Edition",
        baseCards: [{ size: "standard-tcg", count: 147, label: "Gentry, Objectives & VP Cards" }],
        expansions: [{ id: "upstairs", name: "Upstairs, Downstairs (+42 cards)", cards: [{ size: "standard-tcg", count: 42 }] }],
      },
    ],
  },
  {
    id: "sleeping-gods",
    name: "Sleeping Gods",
    category: "Board Game",
    guideSlug: "board-game-sleeves/sleeping-gods-and-campaign-game-sleeves",
    insertNote: "Uses Standard 63.5×88 mm Event/Ability cards + Mini Euro 44×68 mm Adventure/Market cards.",
    editions: [
      {
        id: "base",
        name: "Sleeping Gods Base Campaign",
        baseCards: [
          { size: "standard-tcg", count: 130, label: "Ability, Event & Enemy Cards" },
          { size: "mini-euro", count: 270, label: "Adventure, Market & Quest Cards" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "castles-of-burgundy",
    name: "The Castles of Burgundy (Special Edition)",
    category: "Board Game",
    guideSlug: "board-game-sleeves/castles-of-burgundy-and-feast-for-odin-sleeves",
    insertNote: "Special Edition uses 63.5×88 mm solo/automa and reference cards (only 45 cards total).",
    editions: [
      {
        id: "special",
        name: "Special Edition (Awaken Realms)",
        baseCards: [{ size: "standard-tcg", count: 45, label: "Solo Automa & Reference Cards" }],
        expansions: [],
      },
    ],
  },
  {
    id: "concordia",
    name: "Concordia",
    category: "Board Game",
    guideSlug: "board-game-sleeves/power-grid-and-concordia-sleeve-guide",
    insertNote: "Concordia uses 65×100 mm oversized Personality cards (same Brown Code as 7 Wonders).",
    editions: [
      {
        id: "base",
        name: "Concordia Base Game",
        baseCards: [{ size: "magnum-7wonders", count: 72, label: "Personality & Reference Cards" }],
        expansions: [{ id: "venus", name: "Concordia Venus (+40 cards)", cards: [{ size: "magnum-7wonders", count: 40 }] }],
      },
    ],
  },
  {
    id: "scout-trio",
    name: "Scout / Trio / Skyjo",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/scout-trio-skyjo-card-sleeve-sizes",
    insertNote: "Scout uses 59×92 mm Euro cards; Skyjo uses 150 Standard Euro 59×92 mm cards.",
    editions: [
      {
        id: "scout",
        name: "Scout (Oink Games — 45 Cards)",
        baseCards: [{ size: "standard-euro", count: 45, label: "45 Dual-Number Cards" }],
        expansions: [],
      },
      {
        id: "skyjo",
        name: "Skyjo (150 Cards)",
        baseCards: [{ size: "standard-euro", count: 150, label: "150 Number Cards" }],
        expansions: [],
      },
    ],
  },
  {
    id: "monopoly-deal",
    name: "Monopoly Deal / Sequence",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/monopoly-deal-sequence-card-sleeve-guide",
    insertNote: "Monopoly Deal uses 110 Standard American 57.5×89 mm cards; Sequence uses 104 poker-size 63.5×88 mm cards.",
    editions: [
      {
        id: "monopoly-deal",
        name: "Monopoly Deal (110 Cards — 57.5×89 mm)",
        baseCards: [{ size: "standard-american", count: 110, label: "110 Action & Property Cards" }],
        expansions: [],
      },
      {
        id: "sequence",
        name: "Sequence (2 Standard Decks — 63.5×88 mm)",
        baseCards: [{ size: "standard-tcg", count: 104, label: "104 Playing Cards" }],
        expansions: [],
      },
    ],
  },
  {
    id: "robinson-crusoe",
    name: "Robinson Crusoe: Adventures on the Cursed Island",
    category: "Board Game",
    guideSlug: "board-game-sleeves/robinson-crusoe-card-sleeve-size-guide",
    insertNote: "Standard 63.5×88 mm for Event/Adventure/Mystery decks + Mini Euro 44×68 mm for Discovery/Trait cards.",
    editions: [
      {
        id: "base",
        name: "Robinson Crusoe (2nd / Collector's Ed)",
        baseCards: [
          { size: "standard-tcg", count: 275, label: "Event, Adventure, Mystery & Beast" },
          { size: "mini-euro", count: 45, label: "Trait & Discovery Cards" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "horrified",
    name: "Horrified (Universal Monsters / Greek / World)",
    category: "Board Game",
    guideSlug: "board-game-sleeves/horrified-and-mansions-of-madness-sleeves",
    insertNote: "Uses Standard 63.5×88 mm Perk & Monster cards—only 50–60 cards per box.",
    editions: [
      {
        id: "universal",
        name: "Horrified: Universal Monsters",
        baseCards: [{ size: "standard-tcg", count: 55, label: "30 Monster + 20 Perk + 5 Ref" }],
        expansions: [],
      },
    ],
  },
  {
    id: "mansions-of-madness",
    name: "Mansions of Madness (2nd Edition)",
    category: "Board Game",
    guideSlug: "board-game-sleeves/horrified-and-mansions-of-madness-sleeves",
    insertNote: "215 Mini American 41×63 mm cards (Yellow Code) for Items, Spells, Conditions, and Damage.",
    editions: [
      {
        id: "2e",
        name: "Mansions of Madness 2nd Edition Base",
        baseCards: [{ size: "mini-american", count: 215, label: "Items, Spells, Damage & Horror" }],
        expansions: [{ id: "streets", name: "Streets of Arkham (+80 Mini US)", cards: [{ size: "mini-american", count: 80 }] }],
      },
    ],
  },
  {
    id: "arkham-horror-3e",
    name: "Arkham Horror (3rd Edition)",
    category: "Board Game",
    guideSlug: "board-game-sleeves/arkham-horror-3rd-edition-sleeve-guide",
    insertNote: "Uses Standard American 57.5×89 mm (Green) for Encounters + Mini American 41×63 mm (Yellow) for Items & Spells.",
    editions: [
      {
        id: "base",
        name: "Arkham Horror 3rd Edition Base",
        baseCards: [
          { size: "standard-american", count: 229, label: "Neighborhood, Event & Headline" },
          { size: "mini-american", count: 220, label: "Assets, Spells, Conditions & Allies" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "kingdom-death",
    name: "Kingdom Death: Monster",
    category: "Board Game",
    guideSlug: "board-game-sleeves/kingdom-death-monster-sleeve-guide",
    insertNote: "Massive card count: 850+ Standard American (57×89) + 140+ Square Gear cards (52×52 / 70×70).",
    editions: [
      {
        id: "1-6",
        name: "Kingdom Death: Monster 1.6 Core",
        baseCards: [
          { size: "standard-american", count: 860, label: "AI, Hit Location, Resources & Disorders" },
          { size: "square-70", count: 140, label: "Location & Settlement Event Cards" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "tainted-grail",
    name: "Tainted Grail: The Fall of Avalon",
    category: "Board Game",
    guideSlug: "board-game-sleeves/sleeping-gods-and-campaign-game-sleeves",
    insertNote: "Awaken Realms epic campaign: 440+ Standard 63.5×88 mm Combat/Diplomacy cards + 180+ Mini Euro Item/Secret cards.",
    editions: [
      {
        id: "core",
        name: "Tainted Grail Core Box",
        baseCards: [
          { size: "standard-tcg", count: 440, label: "Combat, Diplomacy & Encounter" },
          { size: "mini-euro", count: 185, label: "Items, Secrets & Status" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "voidfall-hegemony",
    name: "Hegemony / Voidfall / Nucleum",
    category: "Board Game",
    guideSlug: "board-game-sleeves/hegemony-voidfall-nucleum-sleeve-guide",
    insertNote: "Heavy Euros using Standard 63.5×88 mm action/agenda cards.",
    editions: [
      {
        id: "hegemony",
        name: "Hegemony: Lead Your Class to Victory",
        baseCards: [{ size: "standard-tcg", count: 215, label: "Class Action, Company & Bill Cards" }],
        expansions: [],
      },
      {
        id: "voidfall",
        name: "Voidfall (Retail / Galactic Box)",
        baseCards: [
          { size: "standard-tcg", count: 112, label: "Focus & Crisis Cards" },
          { size: "mini-euro", count: 72, label: "Agenda & Event Cards" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "android-netrunner",
    name: "Android: Netrunner / Null Signal Games",
    category: "LCG",
    guideSlug: "board-game-sleeves/android-netrunner-null-signal-sleeve-guide",
    insertNote: "Use two distinct opaque matte sleeve colors for your Runner (45 cards) and Corp (49 cards) decks.",
    editions: [
      {
        id: "system-gateway",
        name: "System Gateway Complete Bundle",
        baseCards: [{ size: "standard-tcg", count: 220, label: "Full System Gateway Runner + Corp Pool" }],
        expansions: [],
      },
    ],
  },
  {
    id: "splendor",
    name: "Splendor & Splendor Duel",
    category: "Board Game",
    guideSlug: "board-game-sleeves/splendor-and-century-sleeve-size-guide",
    insertNote: "90 Standard 63.5×88 mm Development Cards—one 100ct pack covers the full base game.",
    editions: [
      { id: "base", name: "Splendor Base Game", baseCards: [{ size: "standard-tcg", count: 90, label: "90 Development Cards" }], expansions: [] },
      { id: "duel", name: "Splendor Duel", baseCards: [{ size: "mini-euro", count: 67, label: "67 Jewel Cards" }], expansions: [] },
    ],
  },
  {
    id: "century-spice-road",
    name: "Century: Spice Road / Golem Edition",
    category: "Board Game",
    guideSlug: "board-game-sleeves/splendor-and-century-sleeve-size-guide",
    insertNote: "Uses oversized 70×120 mm Tarot-class Merchant & Point cards (94 cards).",
    editions: [{ id: "base", name: "Century: Spice Road", baseCards: [{ size: "tarot", count: 94, label: "Merchant, Point & Caravan Cards" }], expansions: [] }],
  },
  {
    id: "citadels",
    name: "Citadels (Revised 2016)",
    category: "Board Game",
    guideSlug: "board-game-sleeves/citadels-and-bang-card-sleeve-guide",
    insertNote: "Standard American 57.5×89 mm for District cards + 70×120 mm Tarot for Character cards.",
    editions: [
      {
        id: "2016",
        name: "Citadels Revised",
        baseCards: [
          { size: "standard-american", count: 84, label: "District & Reference Cards" },
          { size: "tarot", count: 27, label: "Character Cards" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "bang",
    name: "BANG! & BANG! The Bullet",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/citadels-and-bang-card-sleeve-guide",
    insertNote: "Standard American 57.5×89 mm (Green Code) for all Role, Character, and Playing cards.",
    editions: [
      {
        id: "base",
        name: "BANG! Base Game",
        baseCards: [{ size: "standard-american", count: 110, label: "80 Play + 16 Character + 7 Role + 7 Ref" }],
        expansions: [{ id: "dodge-city", name: "Dodge City (+64 cards)", cards: [{ size: "standard-american", count: 64 }] }],
      },
    ],
  },
  {
    id: "coup",
    name: "Coup & The Resistance: Avalon",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/love-letter-and-coup-card-sleeve-guide",
    insertNote: "Hidden-role bluffing games break immediately if a single card back gets nicked—use opaque matte 65×100 mm sleeves for Coup.",
    editions: [
      { id: "coup", name: "Coup Base Game (65×100 mm)", baseCards: [{ size: "magnum-7wonders", count: 21, label: "15 Character + 6 Summary" }], expansions: [] },
      { id: "avalon", name: "The Resistance: Avalon (57.5×89 mm)", baseCards: [{ size: "standard-american", count: 26, label: "Character, Loyalty & Lady of the Lake" }], expansions: [] },
    ],
  },
  {
    id: "secret-hitler",
    name: "Secret Hitler",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/secret-hitler-and-social-deduction-sleeves",
    insertNote: "10 Secret Role + 10 Party Membership cards fit Standard 63.5×88 mm opaque sleeves.",
    editions: [{ id: "base", name: "Secret Hitler Base Box", baseCards: [{ size: "standard-tcg", count: 42, label: "Roles, Memberships & Ballot Cards" }], expansions: [] }],
  },
  {
    id: "bohnanza",
    name: "Bohnanza",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/bohnanza-wizard-five-crowns-sleeve-sizes",
    insertNote: "154 Standard American 57.5×89 mm Bean cards (Green Code)—heavy hand-holding wear makes sleeving worthwhile.",
    editions: [{ id: "base", name: "Bohnanza Base Deck", baseCards: [{ size: "standard-american", count: 154, label: "154 Bean Cards" }], expansions: [] }],
  },
  {
    id: "five-crowns",
    name: "Five Crowns / Wizard",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/bohnanza-wizard-five-crowns-sleeve-sizes",
    insertNote: "Standard American 57.5×89 mm bridge-width cards (116 cards in Five Crowns, 60 in Wizard).",
    editions: [
      { id: "five-crowns", name: "Five Crowns (116 Cards)", baseCards: [{ size: "standard-american", count: 116, label: "116 Five-Suit Cards" }], expansions: [] },
      { id: "wizard", name: "Wizard (60 Cards)", baseCards: [{ size: "standard-american", count: 60, label: "60 Trick-Taking Cards" }], expansions: [] },
    ],
  },
  {
    id: "phase-10",
    name: "Phase 10 / Skip-Bo",
    category: "Party & Family",
    guideSlug: "board-game-sleeves/uno-phase-10-skip-bo-card-sleeve-sizes",
    insertNote: "Bridge-size 56×87 / 57.5×89 mm Standard American (Green Code).",
    editions: [
      { id: "phase-10", name: "Phase 10 (108 Cards)", baseCards: [{ size: "standard-american", count: 108, label: "108 Phase 10 Cards" }], expansions: [] },
      { id: "skip-bo", name: "Skip-Bo (162 Cards)", baseCards: [{ size: "standard-american", count: 162, label: "162 Skip-Bo Cards" }], expansions: [] },
    ],
  },
  {
    id: "feast-for-odin",
    name: "A Feast for Odin",
    category: "Board Game",
    guideSlug: "board-game-sleeves/castles-of-burgundy-and-feast-for-odin-sleeves",
    insertNote: "220 Mini European 44×68 mm Occupation & Weapon cards (Ruby Code).",
    editions: [
      {
        id: "base",
        name: "A Feast for Odin Base",
        baseCards: [{ size: "mini-euro", count: 220, label: "Occupations & Weapon Cards" }],
        expansions: [{ id: "norwegians", name: "The Norwegians (+30 Mini Euro)", cards: [{ size: "mini-euro", count: 30 }] }],
      },
    ],
  },
  {
    id: "caverna",
    name: "Caverna: The Cave Farmers",
    category: "Board Game",
    guideSlug: "board-game-sleeves/agricola-revised-edition-sleeve-guide",
    insertNote: "29 Standard Euro 59×92 mm Round & Overview cards.",
    editions: [{ id: "base", name: "Caverna Base Box", baseCards: [{ size: "standard-euro", count: 29, label: "Round & Player Aid Cards" }], expansions: [] }],
  },
  {
    id: "puerto-rico",
    name: "Puerto Rico 1897",
    category: "Board Game",
    guideSlug: "board-game-sleeves/power-grid-and-concordia-sleeve-guide",
    insertNote: "Role cards and Noble expansion use Standard Euro 59×92 mm.",
    editions: [{ id: "1897", name: "Puerto Rico 1897", baseCards: [{ size: "standard-euro", count: 32, label: "Role & Reference Cards" }], expansions: [] }],
  },
  {
    id: "white-castle",
    name: "The White Castle",
    category: "Board Game",
    guideSlug: "board-game-sleeves/cascadia-and-white-castle-sleeve-guide",
    insertNote: "Compact Devir box uses 44×68 mm Mini European cards—use 60μm Sleeve Kings so they fit the tight box.",
    editions: [{ id: "base", name: "The White Castle Base", baseCards: [{ size: "mini-euro", count: 65, label: "Castle, Action & Clan Cards" }], expansions: [] }],
  },
  {
    id: "harmonies",
    name: "Harmonies",
    category: "Board Game",
    guideSlug: "board-game-sleeves/forest-shuffle-and-harmonies-sleeve-guide",
    insertNote: "42 Tarot-class 70×120 mm Animal & Nature Spirit cards.",
    editions: [{ id: "base", name: "Harmonies Base Game", baseCards: [{ size: "tarot", count: 42, label: "32 Animal + 10 Nature Spirit" }], expansions: [] }],
  },
  {
    id: "oathsworn",
    name: "Oathsworn: Into the Deepwood",
    category: "Board Game",
    guideSlug: "board-game-sleeves/oathsworn-iss-vanguard-too-many-bones-sleeves",
    insertNote: "Heavy boss-battler using Standard 63.5×88 mm Ability/Might decks and Mini Euro 44×68 mm Item cards.",
    editions: [
      {
        id: "2e",
        name: "Oathsworn 2nd Edition Core",
        baseCards: [
          { size: "standard-tcg", count: 620, label: "Character Ability, Might & Stage Decks" },
          { size: "mini-euro", count: 290, label: "Item, Injury & Ally Cards" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "iss-vanguard",
    name: "ISS Vanguard",
    category: "Board Game",
    guideSlug: "board-game-sleeves/oathsworn-iss-vanguard-too-many-bones-sleeves",
    insertNote: "Over 1,100 cards split between Standard 63.5×88 mm Section/Equipment decks and Mini Euro 44×68 mm Discovery/Injury cards.",
    editions: [
      {
        id: "core",
        name: "ISS Vanguard Core Box",
        baseCards: [
          { size: "standard-tcg", count: 680, label: "Section, Crew & Planetary Cards" },
          { size: "mini-euro", count: 440, label: "Discovery, Injury & Supplies" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "witcher-old-world",
    name: "The Witcher: Old World",
    category: "Board Game",
    guideSlug: "board-game-sleeves/witcher-old-world-and-cthulhu-dmd-sleeves",
    insertNote: "Uses Standard 63.5×88 mm Action/Combat decks + 65×100 mm Oversized Exploration/Event cards.",
    editions: [
      {
        id: "retail",
        name: "The Witcher: Old World Retail",
        baseCards: [
          { size: "standard-tcg", count: 280, label: "Action, Potion, Trophy & Monster Fight" },
          { size: "magnum-7wonders", count: 108, label: "Exploration & Event Cards" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "cthulhu-dmd",
    name: "Cthulhu: Death May Die",
    category: "Board Game",
    guideSlug: "board-game-sleeves/witcher-old-world-and-cthulhu-dmd-sleeves",
    insertNote: "Standard American 57.5×89 mm Mythos/Discovery cards (140+ base) + Mini American 41×63 mm Insanity/Relic cards.",
    editions: [
      {
        id: "season-1",
        name: "Season 1 Core Box",
        baseCards: [
          { size: "standard-american", count: 146, label: "Episode Mythos & Discovery" },
          { size: "mini-american", count: 48, label: "Insanity & Elder One Cards" },
        ],
        expansions: [],
      },
    ],
  },
  {
    id: "john-company-pax-pamir",
    name: "Pax Pamir (2nd Ed) & John Company",
    category: "Board Game",
    guideSlug: "board-game-sleeves/pax-pamir-and-john-company-sleeve-guide",
    insertNote: "Wehrlegig Games uses thick linen-finish Standard 63.5×88 mm cards (142 cards in Pax Pamir 2e).",
    editions: [
      { id: "pax-pamir", name: "Pax Pamir 2nd Edition", baseCards: [{ size: "standard-tcg", count: 142, label: "100 Court + 16 Event + 26 Wakhan AI" }], expansions: [] },
      { id: "john-company", name: "John Company 2nd Edition", baseCards: [{ size: "standard-tcg", count: 128, label: "Event, Firm, Law & Crown Cards" }], expansions: [] },
    ],
  },
  {
    id: "mindbug",
    name: "Mindbug: First Contact",
    category: "Board Game",
    guideSlug: "board-game-sleeves/radlands-and-mindbug-sleeve-size-guide",
    insertNote: "Only 52 Standard 63.5×88 mm cards—sleeve in matte 100μm to protect rapid 2-player shuffling.",
    editions: [{ id: "first-contact", name: "Mindbug: First Contact", baseCards: [{ size: "standard-tcg", count: 52, label: "48 Creature + 4 Mindbug Cards" }], expansions: [] }],
  },
  {
    id: "dice-throne",
    name: "Dice Throne / Marvel Dice Throne",
    category: "Board Game",
    guideSlug: "board-game-sleeves/dice-throne-card-sleeve-size-guide",
    insertNote: "Uses Standard American 57.5×89 mm (Green Code), 33 cards per hero—fit cleanly in each character's stock plastic tray!",
    editions: [
      { id: "2-hero", name: "2-Hero Battle Box (66 Cards)", baseCards: [{ size: "standard-american", count: 66, label: "2 × 33 Hero Deck Cards" }], expansions: [] },
      { id: "4-hero", name: "4-Hero Marvel Box (132 Cards)", baseCards: [{ size: "standard-american", count: 132, label: "4 × 33 Hero Deck Cards" }], expansions: [] },
    ],
  },
  {
    id: "dragon-ball-fusion",
    name: "Dragon Ball Super TCG (Fusion World & Masters)",
    category: "TCG",
    guideSlug: "tcg-card-sleeves/digimon-and-dragon-ball-tcg-sleeve-guide",
    insertNote: "Standard 63×88 mm cards; clear matte sleeve recommended for double-sided Awakened Leader cards.",
    editions: [{ id: "constructed", name: "50-Card Deck + 1 Leader + 10 Energy Markers", baseCards: [{ size: "standard-tcg", count: 61, label: "50 Main + 1 Leader + Markers" }], expansions: [] }],
  },
  {
    id: "weiss-schwarz",
    name: "Weiss Schwarz & Union Arena",
    category: "TCG",
    guideSlug: "tcg-card-sleeves/weiss-schwarz-and-union-arena-sleeve-guide",
    insertNote: "Standard 63×88 mm—most players use licensed anime art sleeves protected by 69×94 mm Dragon Shield or KMC oversleeves.",
    editions: [{ id: "deck-50", name: "50-Card Standard Deck", baseCards: [{ size: "standard-tcg", count: 50, label: "50-Card Deck" }], expansions: [] }],
  },
  {
    id: "kpop-photocards",
    name: "K-Pop Photocards (55×85 mm Standard)",
    category: "TCG",
    guideSlug: "tcg-card-sleeves/kpop-photocard-pvc-free-sleeve-guide",
    insertNote: "Standard K-Pop album photocards measure 55×85 mm—use 56×87 mm PVC-free polypropylene inner + 59×91 mm outer sleeves.",
    editions: [
      { id: "binder-100", name: "100-Photocard Collector Binder", baseCards: [{ size: "standard-american", count: 100, label: "100 Standard 55×85 mm Photocards" }], expansions: [] },
    ],
  },
  {
    id: "sports-cards-standard",
    name: "Sports Cards (Topps, Panini Prizm, Bowman)",
    category: "TCG",
    guideSlug: "tcg-card-sleeves/sports-cards-point-thickness-and-sleeve-guide",
    insertNote: "Base Chrome/Prizm cards are 35pt (2.5×3.5 in). Always put cards in a soft penny sleeve BEFORE a rigid toploader.",
    editions: [
      { id: "hobby-box", name: "Hobby Box Hits & Rookies (100 Cards)", baseCards: [{ size: "standard-tcg", count: 100, label: "Standard 35pt Base & Inserts" }], expansions: [] },
    ],
  },
];
