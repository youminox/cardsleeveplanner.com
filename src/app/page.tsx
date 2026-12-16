import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReadingProgress from "@/components/ReadingProgress";
import CardSleevePlannerTool from "@/components/CardSleevePlannerTool";
import ProtectionLayerComparator from "@/components/ProtectionLayerComparator";
import ArticleCard from "@/components/ArticleCard";
import OpenChatButton from "@/components/OpenChatButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CLUSTERS, SITE_NAME, SITE_URL } from "@/lib/site";
import { AMAZON_CATALOG } from "@/lib/amazon";
import {
  getFeaturedHomePhotoArticles,
  getPublishedArticles,
  getPublishedByCluster,
  toArticleCardDTO,
} from "@/lib/articles";

export const revalidate = 86400;

export const metadata: Metadata = {
  title:
    "CardSleevePlanner — Interactive Card Sleeve Size Calculator & TCG Protection Guide",
  description:
    "Calculate exact card sleeve dimensions in millimeters, required pack counts, and total Amazon cost for MTG, Pokémon, Yu-Gi-Oh!, Catan, Wingspan, Gloomhaven & 75+ games.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title: "CardSleevePlanner — Precision Card Sleeve Calculator & Archival Guides",
    description:
      "Interactive sleeve-size, pack-count, and cost calculator plus hands-on comparisons of Dragon Shield, Ultra PRO, Gamegenic, Vault X, Ultimate Guard, and Sleeve Kings.",
  },
};

const FANNED_SIZES = [
  { code: "STANDARD TCG", mm: "63.5 × 88 mm", games: "MTG · Pokémon · Lorcana", bg: "bg-[#0D33F2] text-white", rot: "-14deg", y: "24px" },
  { code: "JAPANESE", mm: "59 × 86 mm", games: "Yu-Gi-Oh! · Vanguard", bg: "bg-[#0C1328] text-white", rot: "-9deg", y: "10px" },
  { code: "CATAN US", mm: "54 × 80 mm", games: "Catan 4th–6th Ed (Red)", bg: "bg-white text-[#0C1328]", rot: "-4deg", y: "2px" },
  { code: "AMERICAN", mm: "57.5 × 89 mm", games: "Wingspan · UNO (Green)", bg: "bg-[#1B43FF] text-white", rot: "0deg", y: "-4px" },
  { code: "STANDARD EURO", mm: "59 × 92 mm", games: "Dominion · Agricola", bg: "bg-[#0A0F1D] text-white", rot: "5deg", y: "3px" },
  { code: "MINI EURO", mm: "44 × 68 mm", games: "Gloomhaven · Ticket to Ride", bg: "bg-white text-[#0C1328]", rot: "10deg", y: "12px" },
  { code: "OVERSIZED", mm: "80 × 120 mm", games: "Dixit · Mysterium (Sand)", bg: "bg-[#0D33F2] text-white", rot: "15deg", y: "26px" },
];

const HOME_FAQS = [
  {
    q: "How do I know which card sleeve size fits my TCG or board game?",
    a: "Select your exact game and edition in our interactive Card Sleeve Planner above. Magic: The Gathering, Pokémon, Disney Lorcana, and One Piece use Standard 63.5×88 mm sleeves, Yu-Gi-Oh! uses 59×86 mm Japanese size, US Catan uses 54×80 mm (Red Code), Wingspan uses 57.5×89 mm (Green Code), and Dominion uses 59×92 mm (Purple Code).",
  },
  {
    q: "What micron thickness should I choose: 60 μm Sleeve Kings vs. 100–120 μm Matte?",
    a: "For 200+ card board games like Terraforming Mars, Wingspan, or Gloomhaven, 60-micron Sleeve Kings preserve original box insert compatibility and cut sleeving budgets by half. For heavily shuffled TCG decks (MTG Commander, Pokémon, Yu-Gi-Oh!), choose 100–120 μm textured matte sleeves like Dragon Shield Dual Matte, Ultimate Guard Katana, or Ultra PRO Eclipse.",
  },
  {
    q: "Will a 100-card double-sleeved Commander deck fit in a standard 100+ deck box?",
    a: "With standard 50 μm inner sleeves (like KMC Perfect Size) and Dragon Shield Matte, most 100-card decks fit snugly inside an Ultimate Guard Boulder 100+. If you use thicker Dragon Shield Perfect Fit Sealable or KMC Perfect Hard inner sleeves, upgrade to a Gamegenic 100+ XL box (Bastion XL, Squire XL, or Watchtower XL).",
  },
  {
    q: "Are all sleeves, binders, and toploaders reviewed here PVC-free and archival safe?",
    a: "All polypropylene inner sleeves, matte outer sleeves, and ringless zip binders we recommend are 100% acid-free and PVC-free. Rigid 3×4 inch toploaders are made of rigid PVC, which is why you must always place your card inside a PVC-free soft penny sleeve before sliding it into a toploader.",
  },
  {
    q: "How do you calculate spare sleeves and deck height gain in the planner?",
    a: "Our planner multiplies your exact edition and expansion card counts by an optional +5% replacement buffer, divides by each brand's true retail pack count (50, 60, 100, 105, 110, or 150 sleeves), and models stack thickness in millimeters so you know in advance whether sleeved decks will still clear your stock plastic insert.",
  },
];

export default function HomePage() {
  const featuredPhotos = getFeaturedHomePhotoArticles();
  const allPublished = getPublishedArticles();
  const popularInformational = allPublished
    .filter((a) => a.type === "informational")
    .slice(0, 6)
    .map(toArticleCardDTO);

  const flagshipHardware = AMAZON_CATALOG.filter((p) =>
    [
      "dragon-shield-matte-standard",
      "vault-x-exo-tec-9-pocket",
      "gamegenic-bastion-100-xl",
      "sleeve-kings-catan-54x80",
    ].includes(p.id)
  );

  return (
    <>
      <ReadingProgress />
      <Header />

      <main>
        {/* ==================== 1. ASYMMETRIC ONAIR EDITORIAL HERO ==================== */}
        <section className="relative overflow-hidden border-b border-[#DFE4EE] bg-[#F4F6FA] pb-16 pt-12 sm:pb-24 sm:pt-16">
          <div className="pointer-events-none absolute -right-40 -top-36 h-[32rem] w-[32rem] rounded-full bg-[#0D33F2]/10 blur-3xl" />
          <div className="wrap relative">
            <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_1fr]">
              {/* Left: Rotating Editorial Seal + Tilted 7-Card Fanned Arc (Onair Frame 1) */}
              <div className="relative order-2 lg:order-1">
                <div className="relative mx-auto flex min-h-[340px] max-w-[540px] items-center justify-center rounded-[32px] border border-[#DFE4EE] bg-gradient-to-br from-white via-[#F4F6FA] to-[#E9EEFA] p-6 shadow-[0_32px_70px_-34px_rgba(12,19,40,0.3)] sm:min-h-[410px]">
                  {/* Diagonal Archival Tape Ribbon */}
                  <span className="archival-tape absolute left-5 top-5 z-20">
                    ARCHIVAL FIT /// 0% PVC
                  </span>

                  {/* Fanned 7-Card Arc */}
                  <div className="relative mt-6 flex items-end justify-center">
                    {FANNED_SIZES.map((card, i) => (
                      <div
                        key={card.code}
                        style={{
                          transform: `rotate(${card.rot}) translateY(${card.y})`,
                          zIndex: i === 3 ? 15 : 10 - Math.abs(3 - i),
                        }}
                        className={`-mx-5 flex h-[176px] w-[114px] flex-col justify-between rounded-2xl border border-[#0C1328]/10 p-3 shadow-[0_18px_36px_-16px_rgba(7,11,22,0.45)] transition duration-300 hover:-translate-y-4 hover:z-30 sm:-mx-4 sm:h-[210px] sm:w-[134px] sm:p-3.5 ${card.bg}`}
                      >
                        <span className="font-spec text-[0.58rem] font-bold uppercase tracking-wider opacity-75">
                          {card.code}
                        </span>
                        <div>
                          <p className="font-spec text-xs font-extrabold sm:text-sm">
                            {card.mm}
                          </p>
                          <p className="mt-1 text-[0.62rem] leading-tight opacity-75">
                            {card.games}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Rotating Circular Typographic Seal (Onair Bottom-Left Stamp) */}
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-6 -left-3 z-20 grid h-24 w-24 place-items-center rounded-full border border-[#0D33F2]/25 bg-white shadow-xl sm:-left-6 sm:h-28 sm:w-28"
                  >
                    <svg viewBox="0 0 120 120" className="seal-spin h-full w-full p-1.5">
                      <defs>
                        <path
                          id="cspSealPath"
                          d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                        />
                      </defs>
                      <text
                        fill="#0C1328"
                        fontSize="9.5"
                        fontWeight="700"
                        letterSpacing="2.4"
                      >
                        <textPath href="#cspSealPath">
                          CARDSLEEVEPLANNER • MM &amp; PACK MATH •
                        </textPath>
                      </text>
                    </svg>
                    <span className="absolute text-lg text-[#0D33F2]">✦</span>
                  </div>
                </div>
              </div>

              {/* Right: Editorial Roman + Italic Serif Headline & CTAs */}
              <div className="order-1 lg:order-2">
                <p className="font-spec text-xs font-bold uppercase tracking-[0.18em] text-[#0D33F2]">
                  US TCG &amp; Board Game Protection Atlas
                </p>
                <h1 className="font-editorial mt-4 text-5xl leading-[0.98] text-[#0C1328] sm:text-6xl lg:text-[4.35rem]">
                  Protect every card,{" "}
                  <span className="italic text-[#0D33F2]">down to the millimeter.</span>
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5565] sm:text-lg">
                  Select your game, edition, and expansions to calculate exact compatible sleeve sizes, real pack counts, deck stack height, and Amazon US collection cost—backed by hands-on benchmarks of{" "}
                  <strong className="text-[#0C1328]">
                    Dragon Shield, Ultra PRO, Gamegenic, Ultimate Guard, Vault X &amp; Sleeve Kings.
                  </strong>
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a href="#planner" className="btn-cobalt" data-magnetic>
                    Launch Sleeve Planner →
                  </a>
                  <a href="#featured-reviews" className="btn-outline-ink" data-magnetic>
                    Browse 20 Top Comparisons
                  </a>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#DFE4EE] pt-6">
                  <div>
                    <p className="font-spec text-xl font-extrabold text-[#0C1328] sm:text-2xl">
                      75+
                    </p>
                    <p className="text-xs text-[#4B5565]">Verified games &amp; expansions</p>
                  </div>
                  <div>
                    <p className="font-spec text-xl font-extrabold text-[#0D33F2] sm:text-2xl">
                      11
                    </p>
                    <p className="text-xs text-[#4B5565]">Exact mm card standards</p>
                  </div>
                  <div>
                    <p className="font-spec text-xl font-extrabold text-[#0C1328] sm:text-2xl">
                      55+
                    </p>
                    <p className="text-xs text-[#4B5565]">Benchmarked Amazon SKUs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 2. INTERACTIVE CARD SLEEVE & COST PLANNER ==================== */}
        <section className="wrap -mt-6 py-12 sm:py-16" data-reveal>
          <CardSleevePlannerTool />
        </section>

        {/* ==================== 3. KINETIC SERIF MARQUEE + 3D ROTATING PRISM (ONAIR FRAME 2) ==================== */}
        <section className="relative overflow-hidden border-y border-[#DFE4EE] bg-[#F4F6FA] py-20 sm:py-24">
          {/* Giant Kinetic Serif Ticker Behind the 3D Prism */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-[0.11]"
          >
            <div className="kinetic-marquee">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  className="kinetic-track font-editorial whitespace-nowrap text-7xl text-[#0C1328] sm:text-8xl lg:text-9xl"
                >
                  <span>
                    63.5×88mm <em className="italic text-[#0D33F2]">precision</em> • 120μm matte •
                  </span>
                  <span>
                    zero PVC <em className="italic text-[#0D33F2]">archival fit</em> • exact pack math •
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1fr_320px_1fr]">
            <div data-reveal>
              <span className="font-spec text-xs font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                Empirical Archival Specs
              </span>
              <h2 className="font-editorial mt-3 text-4xl text-[#0C1328] sm:text-5xl">
                Built on calipers, <span className="italic text-[#0D33F2]">not guesswork.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4B5565]">
                Two millimeters of extra width turns a crisp shuffle into a slipping mess, while 40 extra microns can stop your deck from fitting its box. Hover the 3D benchmark prism to pause any metric.
              </p>
            </div>

            {/* 3D Y-Axis Rotating 4-Face Metric Prism */}
            <div className="prism-stage">
              <div className="prism-cube">
                <div className="prism-face prism-front bg-[#0D33F2] text-white">
                  <span className="font-spec text-[0.68rem] uppercase tracking-[0.16em] text-white/75">
                    01 · Matte Flagship
                  </span>
                  <div>
                    <p className="font-editorial text-6xl">120 μm</p>
                    <p className="mt-2 text-xs text-white/85">
                      Dragon Shield Matte &amp; Dual Matte heavy-duty weld thickness.
                    </p>
                  </div>
                </div>
                <div className="prism-face prism-right bg-[#1B43FF] text-white">
                  <span className="font-spec text-[0.68rem] uppercase tracking-[0.16em] text-white/75">
                    02 · Archival Chemistry
                  </span>
                  <div>
                    <p className="font-editorial text-6xl">0% PVC</p>
                    <p className="mt-2 text-xs text-white/85">
                      Acid-free polypropylene inner sleeves &amp; ringless zip binders.
                    </p>
                  </div>
                </div>
                <div className="prism-face prism-back bg-[#070B16] text-white">
                  <span className="font-spec text-[0.68rem] uppercase tracking-[0.16em] text-[#8EA6FF]">
                    03 · Rigid Caliper Range
                  </span>
                  <div>
                    <p className="font-editorial text-6xl">35–180pt</p>
                    <p className="mt-2 text-xs text-white/80">
                      Calibrated toploader &amp; UV One-Touch sizing from base to patch relics.
                    </p>
                  </div>
                </div>
                <div className="prism-face prism-left border border-[#DFE4EE] bg-[#E8EEFF] text-[#0C1328]">
                  <span className="font-spec text-[0.68rem] uppercase tracking-[0.16em] text-[#0D33F2]">
                    04 · Board Game Math
                  </span>
                  <div>
                    <p className="font-editorial text-6xl text-[#0D33F2]">110 ct</p>
                    <p className="mt-2 text-xs text-[#4B5565]">
                      60 μm Sleeve Kings bonus packs cut board game bulk &amp; cost.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3" data-reveal>
              {[
                ["Gamegenic / FFG Codes", "Gray, Green, Purple, Red, Ruby, Yellow, Brown & Sand mapped 1-to-1."],
                ["Real Brand Comparisons", "4 to 6 concrete Amazon models benchmarked per buying guide—zero generic filler."],
                ["Zero-Waste Pack Counts", "Accounts for 50, 60, 100, 105, 110 & 150-sleeve pack economics."],
              ].map(([t, d]) => (
                <div
                  key={t}
                  className="rounded-2xl border border-[#DFE4EE] bg-white p-4"
                >
                  <p className="text-sm font-bold text-[#0C1328]">{t}</p>
                  <p className="mt-1 text-xs text-[#4B5565]">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 4. MIDNIGHT-NAVY SHOWCASE: 20 PHOTO-ILLUSTRATED REVIEWS (ONAIR FRAME 3) ==================== */}
        <section
          id="featured-reviews"
          className="relative overflow-hidden bg-[#070B16] py-20 text-white sm:py-24"
        >
          <div className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-[#0D33F2]/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#1B43FF]/20 blur-3xl" />

          <div className="wrap relative">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="archival-tape">VISUAL BENCHMARK GALLERY /// FLAGSHIP REVIEWS</span>
                <h2 className="font-editorial mt-4 text-4xl text-white sm:text-5xl lg:text-6xl">
                  Top Amazon Gear,{" "}
                  <span className="italic text-[#8EA6FF]">photographed &amp; compared.</span>
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
                  Explore our flagship side-by-side comparisons covering sleeves, ringless zip binders, Commander XL deck boxes, rigid toploaders, stitched playmats, and UV wall displays.
                </p>
              </div>
              <Link href="/tcg-card-sleeves/" className="btn-glass-dark shrink-0">
                Explore All Reviews →
              </Link>
            </div>

            {featuredPhotos.length > 0 ? (
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {featuredPhotos.map((item) => (
                  <ArticleCard key={item.slug} article={item} dark />
                ))}
              </div>
            ) : (
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {flagshipHardware.map((prod) => (
                  <AmazonProductCard key={prod.id} product={prod} compact />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ==================== 5. INTERACTIVE PROTECTION LAYER COMPARATOR ==================== */}
        <section className="wrap py-20" data-reveal>
          <ProtectionLayerComparator />
        </section>

        {/* ==================== 6. SCROLL-DRAWN COBALT SVG S-CURVE ROADMAP (ONAIR FRAME 4) ==================== */}
        <section
          data-roadmap-section
          className="relative overflow-hidden border-y border-[#DFE4EE] bg-[#F4F6FA] py-20 sm:py-24"
        >
          <div className="wrap relative">
            <div className="mx-auto max-w-2xl text-center">
              <span className="font-spec text-xs font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                4-Step Archival Workflow
              </span>
              <h2 className="font-editorial mt-3 text-4xl text-[#0C1328] sm:text-5xl">
                From raw cardboard to{" "}
                <span className="italic text-[#0D33F2]">tournament-ready vault.</span>
              </h2>
            </div>

            {/* Winding Cobalt SVG S-Curve Track Behind Steps on Desktop */}
            <div className="relative mt-14">
              <svg
                aria-hidden="true"
                viewBox="0 0 1100 180"
                fill="none"
                className="pointer-events-none absolute left-0 right-0 top-12 hidden h-36 w-full lg:block"
              >
                <path
                  d="M 40 90 C 210 10, 320 170, 550 90 C 780 10, 890 170, 1060 90"
                  stroke="#D8DDE8"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  data-svg-draw
                  d="M 40 90 C 210 10, 320 170, 550 90 C 780 10, 890 170, 1060 90"
                  stroke="#0D33F2"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>

              <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    num: "01",
                    title: "Measure",
                    body: "Verify exact width and height in millimeters—never guess between 54×80 mm US Catan, 57.5×89 mm Wingspan, and 63.5×88 mm Standard TCG.",
                  },
                  {
                    num: "02",
                    title: "Match Fit",
                    body: "Choose 60 μm Sleeve Kings for box-insert clearance, 100–120 μm matte for shuffle-heavy decks, or Perfect Fit inners for spill-proof double-sleeving.",
                  },
                  {
                    num: "03",
                    title: "Calculate Packs",
                    body: "Combine base game plus every expansion and add a 5% spare buffer so one missing sleeve never forces an entire mismatched resleeve.",
                  },
                  {
                    num: "04",
                    title: "Archive Safely",
                    body: "Store decks in XL magnetic boxes, master sets in ringless PVC-free zip binders, and foil grails at 45%–60% RH away from direct UV.",
                  },
                ].map((step, i) => (
                  <div
                    key={step.num}
                    className="editorial-card spot p-6"
                    data-reveal
                    data-reveal-delay={String(i)}
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-[#0C1328] font-spec text-sm font-bold text-white shadow-md">
                      {step.num}
                    </span>
                    <h3 className="font-editorial mt-5 text-3xl text-[#0C1328]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5565]">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 7. BENTO GRID OF THE 6 SEMANTIC CLUSTERS ==================== */}
        <section className="wrap py-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-spec text-xs font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                Structured Protection Silos
              </span>
              <h2 className="font-editorial mt-2 text-4xl text-[#0C1328] sm:text-5xl">
                Six specialist hubs,{" "}
                <span className="italic text-[#0D33F2]">zero guesswork.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#4B5565]">
              Every cluster combines hands-on Amazon model comparisons with millimeter sizing tables and archival care guides.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CLUSTERS.map((cluster, idx) => {
              const activeCount = getPublishedByCluster(cluster.slug).length;
              const isHeroTile = idx === 0;
              return (
                <Link
                  key={cluster.slug}
                  href={`/${cluster.slug}/`}
                  className={`editorial-card spot group flex flex-col justify-between p-7 no-underline ${
                    isHeroTile
                      ? "!border-transparent !bg-gradient-to-br from-[#070B16] via-[#0C1945] to-[#0D33F2] !text-white"
                      : ""
                  }`}
                  data-reveal
                  data-reveal-delay={String(idx % 3)}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-spec text-[0.68rem] font-bold uppercase tracking-[0.14em] ${
                          isHeroTile ? "text-[#9BB2FF]" : "text-[#0D33F2]"
                        }`}
                      >
                        {cluster.eyebrow}
                      </span>
                      <span
                        className={`font-spec rounded-full px-2.5 py-0.5 text-[0.68rem] font-semibold ${
                          isHeroTile
                            ? "bg-white/15 text-white"
                            : "bg-[#F4F6FA] text-[#0C1328]"
                        }`}
                      >
                        {activeCount} live guides
                      </span>
                    </div>

                    <h3
                      className={`font-editorial mt-4 text-3xl ${
                        isHeroTile ? "text-white" : "text-[#0C1328]"
                      }`}
                    >
                      {cluster.name}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isHeroTile ? "text-white/80" : "text-[#4B5565]"
                      }`}
                    >
                      {cluster.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-current/12 pt-4">
                    <span
                      className={`font-spec text-[0.7rem] ${
                        isHeroTile ? "text-white/70" : "text-[#4B5565]"
                      }`}
                    >
                      {cluster.specBadge}
                    </span>
                    <span
                      className={`text-sm font-bold transition group-hover:translate-x-1 ${
                        isHeroTile ? "text-white" : "text-[#0D33F2]"
                      }`}
                    >
                      Explore →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Popular Informational Sizing & Archival Guides */}
          {popularInformational.length > 0 && (
            <div className="mt-16">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h3 className="font-editorial text-3xl text-[#0C1328] sm:text-4xl">
                  Most-Consulted Sizing &amp; Archival Guides
                </h3>
                <Link
                  href="/board-game-sleeves/"
                  className="font-spec text-xs font-bold text-[#0D33F2] underline underline-offset-4"
                >
                  All Board Game Size Charts →
                </Link>
              </div>
              <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {popularInformational.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ==================== 8. AMAZON FLAGSHIP PICKS + FAQ + CHAT CTA ==================== */}
        <section className="border-t border-[#DFE4EE] bg-white py-20">
          <div className="wrap">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr]">
              <div>
                <span className="font-spec text-xs font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                  Quick Technical Answers
                </span>
                <h2 className="font-editorial mt-3 text-4xl text-[#0C1328] sm:text-5xl">
                  Frequently Asked{" "}
                  <span className="italic text-[#0D33F2]">Sleeve Questions</span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#4B5565]">
                  Have an obscure Kickstarter board game or a double-sleeved 100-card Commander fit question? Ask our English Sleeve Advisor directly in live chat.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <OpenChatButton label="Ask Live Sleeve Advisor →" />
                  <Link href="/about/" className="btn-outline-ink">
                    Our Testing Standards
                  </Link>
                </div>
              </div>

              <div className="space-y-3">
                {HOME_FAQS.map((f) => (
                  <details
                    key={f.q}
                    className="group rounded-2xl border border-[#DFE4EE] bg-[#F4F6FA]/60 p-5 open:border-[#0D33F2]/40 open:bg-white open:shadow-md"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-[#0C1328]">
                      <span>{f.q}</span>
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white font-spec text-sm font-bold text-[#0D33F2] shadow-xs transition group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-[#4B5565]">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>

            {/* Bottom Curated Amazon Quick-Buy Strip */}
            <div className="mt-16 border-t border-[#DFE4EE] pt-14">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-spec text-xs font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                    Benchmarked Essentials on Amazon
                  </span>
                  <h3 className="font-editorial mt-1 text-3xl text-[#0C1328]">
                    Collector-Verified Starter Gear
                  </h3>
                </div>
                <span className="text-xs text-[#4B5565]">
                  Affiliate links support {SITE_NAME} at no extra cost.
                </span>
              </div>
              <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {flagshipHardware.map((prod) => (
                  <AmazonProductCard key={prod.id} product={prod} compact />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
