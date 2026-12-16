"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  GAMES_CATALOG,
  SLEEVE_SIZE_SPECS,
  type SleeveSizeCode,
} from "@/lib/games-catalog";
import AmazonButton from "@/components/AmazonButton";

type ProtectionTier = "penny" | "boardgame60" | "premium100" | "doubleSleeve";

const TIER_META: Record<
  ProtectionTier,
  { label: string; microns: string; desc: string }
> = {
  penny: {
    label: "Budget Soft / Penny",
    microns: "~40 μm",
    desc: "Lowest cost for bulk storage or light casual play",
  },
  boardgame60: {
    label: "Board Game Value",
    microns: "60 μm",
    desc: "Sleeve Kings 110ct — keeps box inserts usable",
  },
  premium100: {
    label: "Premium Matte",
    microns: "100–120 μm",
    desc: "Dragon Shield / Gamegenic / Katana shuffle durability",
  },
  doubleSleeve: {
    label: "Double-Sleeved Archival",
    microns: "50 + 120 μm",
    desc: "Perfect Fit inner + Matte outer spill protection",
  },
};

export default function CardSleevePlannerTool() {
  const [mode, setMode] = useState<"game" | "custom">("game");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGameId, setSelectedGameId] = useState<string>("catan");
  const [selectedEditionId, setSelectedEditionId] = useState<string>("english-5th");
  const [selectedExpansionIds, setSelectedExpansionIds] = useState<string[]>([
    "base-5-6",
  ]);
  const [tier, setTier] = useState<ProtectionTier>("boardgame60");
  const [includeBuffer, setIncludeBuffer] = useState<boolean>(true);

  // Custom mode state
  const [customSize, setCustomSize] = useState<SleeveSizeCode>("standard-tcg");
  const [customCount, setCustomCount] = useState<number>(180);

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GAMES_CATALOG.filter((g) => {
      if (categoryFilter !== "ALL" && g.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        g.name.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, searchQuery]);

  const currentGame = useMemo(() => {
    return (
      GAMES_CATALOG.find((g) => g.id === selectedGameId) || GAMES_CATALOG[0]
    );
  }, [selectedGameId]);

  const currentEdition = useMemo(() => {
    return (
      currentGame.editions.find((e) => e.id === selectedEditionId) ||
      currentGame.editions[0]
    );
  }, [currentGame, selectedEditionId]);

  const handleSelectGame = (gameId: string) => {
    setSelectedGameId(gameId);
    const found = GAMES_CATALOG.find((g) => g.id === gameId);
    if (found) {
      setSelectedEditionId(found.editions[0].id);
      setSelectedExpansionIds([]);
      // Smart default tier: TCGs -> premium100, Board Games -> boardgame60
      if (found.category === "TCG") {
        setTier("premium100");
      } else {
        setTier("boardgame60");
      }
    }
  };

  const handleSelectEdition = (editionId: string) => {
    setSelectedEditionId(editionId);
    setSelectedExpansionIds([]);
  };

  const toggleExpansion = (expId: string) => {
    setSelectedExpansionIds((prev) =>
      prev.includes(expId) ? prev.filter((id) => id !== expId) : [...prev, expId]
    );
  };

  const calculation = useMemo(() => {
    const totalsBySize = new Map<SleeveSizeCode, number>();

    if (mode === "custom") {
      const safeCount = Math.max(1, Math.min(25000, Number(customCount) || 1));
      totalsBySize.set(customSize, safeCount);
    } else {
      for (const grp of currentEdition.baseCards) {
        totalsBySize.set(grp.size, (totalsBySize.get(grp.size) || 0) + grp.count);
      }
      for (const exp of currentEdition.expansions) {
        if (selectedExpansionIds.includes(exp.id)) {
          for (const grp of exp.cards) {
            totalsBySize.set(grp.size, (totalsBySize.get(grp.size) || 0) + grp.count);
          }
        }
      }
    }

    const lines = Array.from(totalsBySize.entries()).map(([sizeCode, rawCards]) => {
      const spec = SLEEVE_SIZE_SPECS[sizeCode];
      const targetCards = includeBuffer ? Math.ceil(rawCards * 1.05) : rawCards;
      const unsleevedMm = Math.round((rawCards / 100) * 32);

      if (tier === "doubleSleeve" && spec.tierBrands.doubleSleeve) {
        const ds = spec.tierBrands.doubleSleeve;
        const innerPacks = Math.ceil(targetCards / ds.innerPack);
        const outerPacks = Math.ceil(targetCards / ds.outerPack);
        const totalCost = innerPacks * ds.innerUsd + outerPacks * ds.outerUsd;
        const sleevedMm = Math.round(
          (rawCards / 100) * spec.defaultDeckHeightPer100mm.doubleSleeve
        );
        return {
          sizeCode,
          spec,
          rawCards,
          targetCards,
          isDouble: true,
          brandModel: `${ds.innerModel} + ${ds.outerModel}`,
          packSummary: `${innerPacks} inner pack${innerPacks > 1 ? "s" : ""} + ${outerPacks} outer pack${outerPacks > 1 ? "s" : ""}`,
          packsCount: innerPacks + outerPacks,
          leftoverSleeves: outerPacks * ds.outerPack - rawCards,
          estCostUsd: totalCost,
          unsleevedMm,
          sleevedMm,
          heightGainMm: Math.max(2, sleevedMm - unsleevedMm),
          queryUS: ds.queryUS,
          queryES: ds.queryES,
        };
      }

      const activeTierKey = tier === "doubleSleeve" ? "premium100" : tier;
      const tb = spec.tierBrands[activeTierKey];
      const packsCount = Math.ceil(targetCards / tb.packCount);
      const totalSleeves = packsCount * tb.packCount;
      const estCostUsd = packsCount * tb.estUsd;
      const sleevedMm = Math.round(
        (rawCards / 100) * spec.defaultDeckHeightPer100mm[activeTierKey]
      );

      return {
        sizeCode,
        spec,
        rawCards,
        targetCards,
        isDouble: false,
        brandModel: tb.brandModel,
        packSummary: `${packsCount} pack${packsCount > 1 ? "s" : ""} × ${tb.packCount} sleeves`,
        packsCount,
        leftoverSleeves: totalSleeves - rawCards,
        estCostUsd,
        unsleevedMm,
        sleevedMm,
        heightGainMm: Math.max(1, sleevedMm - unsleevedMm),
        queryUS: tb.queryUS,
        queryES: tb.queryES,
      };
    });

    const grandTotalCards = lines.reduce((sum, l) => sum + l.rawCards, 0);
    const grandTotalPacks = lines.reduce((sum, l) => sum + l.packsCount, 0);
    const grandTotalUsd = lines.reduce((sum, l) => sum + l.estCostUsd, 0);
    const grandHeightMm = lines.reduce((sum, l) => sum + l.sleevedMm, 0);

    return {
      lines,
      grandTotalCards,
      grandTotalPacks,
      grandTotalUsd,
      grandHeightMm,
    };
  }, [mode, customSize, customCount, currentEdition, selectedExpansionIds, tier, includeBuffer]);

  return (
    <div
      id="planner"
      className="rounded-[28px] border border-[#DFE4EE] bg-white p-5 shadow-[0_28px_70px_-34px_rgba(12,19,40,0.28)] sm:p-8 lg:p-10"
    >
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#DFE4EE] pb-6 md:flex-row md:items-end">
        <div>
          <span className="archival-tape">INTERACTIVE TOOL /// VERIFIED MM & PACK MATH</span>
          <h2 className="font-editorial mt-4 text-4xl text-[#0C1328] sm:text-5xl">
            Card Sleeve, Pack &amp; <span className="italic text-[#0D33F2]">Cost Planner</span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#4B5565]">
            Select any TCG, LCG, or board game edition and check your expansions to calculate exact millimeter sleeves, Gamegenic/FFG color codes, required packs, deck stack height, and estimated Amazon US cost.
          </p>
        </div>

        <div className="inline-flex shrink-0 rounded-full border border-[#DFE4EE] bg-[#F4F6FA] p-1">
          <button
            type="button"
            onClick={() => setMode("game")}
            className={`rounded-full px-4 py-2 text-xs font-bold transition ${
              mode === "game"
                ? "bg-[#0D33F2] text-white shadow-sm"
                : "text-[#4B5565] hover:text-[#0C1328]"
            }`}
          >
            75+ Games Database
          </button>
          <button
            type="button"
            onClick={() => setMode("custom")}
            className={`rounded-full px-4 py-2 text-xs font-bold transition ${
              mode === "custom"
                ? "bg-[#0D33F2] text-white shadow-sm"
                : "text-[#4B5565] hover:text-[#0C1328]"
            }`}
          >
            Custom Card Count
          </button>
        </div>
      </div>

      {/* Main 2-Column Calculator Grid */}
      <div className="mt-7 grid gap-8 lg:grid-cols-[1.08fr_1fr]">
        {/* Left: Controls */}
        <div className="space-y-6">
          {mode === "game" ? (
            <>
              {/* Step 1: Filter + Game Selector */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="game-select"
                    className="font-spec text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#0C1328]"
                  >
                    01 · Choose Game ({filteredGames.length} Verified)
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {["ALL", "TCG", "Board Game", "LCG", "Party & Family"].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategoryFilter(cat)}
                        className={`rounded-full px-2.5 py-1 text-[0.7rem] font-semibold transition ${
                          categoryFilter === cat
                            ? "bg-[#0C1328] text-white"
                            : "bg-[#F4F6FA] text-[#4B5565] hover:bg-[#DFE4EE]"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Quick filter (e.g., Catan, Wingspan, Pokémon, MTG, Gloomhaven)…"
                  className="mt-2.5 w-full rounded-xl border border-[#DFE4EE] bg-[#F4F6FA] px-4 py-2.5 text-sm text-[#0C1328] outline-none focus:border-[#0D33F2] focus:bg-white"
                />

                <select
                  id="game-select"
                  value={currentGame.id}
                  onChange={(e) => handleSelectGame(e.target.value)}
                  className="mt-2.5 w-full rounded-xl border border-[#DFE4EE] bg-white px-4 py-3 text-sm font-semibold text-[#0C1328] shadow-xs outline-none focus:border-[#0D33F2]"
                >
                  {filteredGames.map((g) => (
                    <option key={g.id} value={g.id}>
                      [{g.category}] {g.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Step 2: Edition Selector */}
              <div>
                <label
                  htmlFor="edition-select"
                  className="font-spec text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#0C1328]"
                >
                  02 · Select Edition / Format
                </label>
                <select
                  id="edition-select"
                  value={currentEdition.id}
                  onChange={(e) => handleSelectEdition(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#DFE4EE] bg-white px-4 py-3 text-sm font-medium text-[#0C1328] outline-none focus:border-[#0D33F2]"
                >
                  {currentGame.editions.map((ed) => (
                    <option key={ed.id} value={ed.id}>
                      {ed.name}
                    </option>
                  ))}
                </select>
                {currentEdition.note && (
                  <p className="mt-1.5 text-xs text-[#4B5565]">{currentEdition.note}</p>
                )}
              </div>

              {/* Step 3: Expansions Checkboxes */}
              {currentEdition.expansions.length > 0 && (
                <div>
                  <span className="font-spec text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#0C1328]">
                    03 · Add Expansions &amp; Extensions
                  </span>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {currentEdition.expansions.map((exp) => {
                      const checked = selectedExpansionIds.includes(exp.id);
                      return (
                        <label
                          key={exp.id}
                          className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition ${
                            checked
                              ? "border-[#0D33F2] bg-[#0D33F2]/[0.06] text-[#0C1328]"
                              : "border-[#DFE4EE] bg-[#F4F6FA]/60 text-[#4B5565] hover:border-[#0C1328]/30"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleExpansion(exp.id)}
                            className="h-4 w-4 accent-[#0D33F2]"
                          />
                          <span>{exp.name}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="custom-size"
                  className="font-spec text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#0C1328]"
                >
                  01 · Card Millimeter Standard
                </label>
                <select
                  id="custom-size"
                  value={customSize}
                  onChange={(e) => setCustomSize(e.target.value as SleeveSizeCode)}
                  className="mt-2 w-full rounded-xl border border-[#DFE4EE] bg-white px-4 py-3 text-sm font-semibold text-[#0C1328] outline-none focus:border-[#0D33F2]"
                >
                  {Object.values(SLEEVE_SIZE_SPECS).map((sp) => (
                    <option key={sp.code} value={sp.code}>
                      {sp.label} — {sp.mm} ({sp.gamegenicCode})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="custom-count"
                  className="font-spec text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#0C1328]"
                >
                  02 · Total Cards to Sleeve
                </label>
                <input
                  id="custom-count"
                  type="number"
                  min={1}
                  max={25000}
                  value={customCount}
                  onChange={(e) => setCustomCount(Number(e.target.value))}
                  className="mt-2 w-full rounded-xl border border-[#DFE4EE] bg-white px-4 py-3 font-spec text-base font-bold text-[#0C1328] outline-none focus:border-[#0D33F2]"
                />
              </div>
            </div>
          )}

          {/* Protection Tier Selector */}
          <div>
            <span className="font-spec text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#0C1328]">
              04 · Protection Tier &amp; Micron Grade
            </span>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
              {(Object.keys(TIER_META) as ProtectionTier[]).map((tKey) => {
                const active = tier === tKey;
                return (
                  <button
                    key={tKey}
                    type="button"
                    onClick={() => setTier(tKey)}
                    className={`rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? "border-[#0D33F2] bg-[#0D33F2] text-white shadow-md"
                        : "border-[#DFE4EE] bg-[#F4F6FA]/70 text-[#0C1328] hover:border-[#0D33F2]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold">{TIER_META[tKey].label}</span>
                      <span
                        className={`font-spec rounded-full px-2 py-0.5 text-[0.65rem] font-semibold ${
                          active ? "bg-white/20 text-white" : "bg-white text-[#0D33F2]"
                        }`}
                      >
                        {TIER_META[tKey].microns}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-[0.73rem] leading-snug ${
                        active ? "text-white/85" : "text-[#4B5565]"
                      }`}
                    >
                      {TIER_META[tKey].desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#DFE4EE] bg-[#F4F6FA] px-4 py-3 text-xs font-medium text-[#0C1328]">
            <input
              type="checkbox"
              checked={includeBuffer}
              onChange={(e) => setIncludeBuffer(e.target.checked)}
              className="h-4 w-4 accent-[#0D33F2]"
            />
            <span>
              Include <strong>+5% spare sleeve buffer</strong> (recommended for split replacement &amp; promo cards)
            </span>
          </label>
        </div>

        {/* Right: Real-Time Calculation Output */}
        <div className="flex flex-col justify-between rounded-3xl bg-[#070B16] p-6 text-white sm:p-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <p className="font-spec text-[0.68rem] uppercase tracking-[0.18em] text-[#6B8BFF]">
                  Calculated Protection Blueprint
                </p>
                <h3 className="font-editorial mt-1 text-3xl text-white">
                  {mode === "game" ? currentGame.name : "Custom Collection Plan"}
                </h3>
              </div>
              <span className="font-spec rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white">
                {calculation.grandTotalCards.toLocaleString()} cards
              </span>
            </div>

            {/* Summary KPI Strip */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <p className="font-spec text-[0.62rem] uppercase tracking-wider text-white/55">
                  Total Packs
                </p>
                <p className="mt-1 font-spec text-2xl font-bold text-white">
                  {calculation.grandTotalPacks}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0D33F2]/25 p-3.5">
                <p className="font-spec text-[0.62rem] uppercase tracking-wider text-[#9BB2FF]">
                  Est. Cost
                </p>
                <p className="mt-1 font-spec text-2xl font-bold text-white">
                  ${calculation.grandTotalUsd.toFixed(2)}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <p className="font-spec text-[0.62rem] uppercase tracking-wider text-white/55">
                  Sleeved Stack
                </p>
                <p className="mt-1 font-spec text-2xl font-bold text-white">
                  ~{calculation.grandHeightMm} mm
                </p>
              </div>
            </div>

            {/* Size-by-Size Breakdown */}
            <div className="mt-5 space-y-3.5">
              {calculation.lines.map((line) => (
                <div
                  key={line.sizeCode}
                  className="rounded-2xl border border-white/12 bg-white/[0.05] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-3 w-3 rounded-full ring-2 ring-white/30"
                        style={{ backgroundColor: line.spec.gamegenicHex }}
                      />
                      <span className="text-sm font-bold text-white">
                        {line.spec.label}
                      </span>
                    </div>
                    <span className="font-spec text-xs font-semibold text-[#8EA6FF]">
                      {line.spec.mm} ({line.spec.inches})
                    </span>
                  </div>

                  <div className="mt-2.5 grid gap-1 text-xs text-white/75">
                    <p>
                      <strong className="text-white">Recommended SKU:</strong>{" "}
                      {line.brandModel}
                    </p>
                    <p>
                      <strong className="text-white">Pack Math:</strong>{" "}
                      {line.packSummary} ({line.rawCards} cards ·{" "}
                      {Math.max(0, line.leftoverSleeves)} spare sleeves)
                    </p>
                    <p className="font-spec text-[0.7rem] text-white/60">
                      {line.spec.gamegenicCode} · {line.spec.sleeveKingsSku} · +
                      {line.heightGainMm} mm height gain
                    </p>
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                    <span className="font-spec text-sm font-bold text-white">
                      Est. ${line.estCostUsd.toFixed(2)} USD
                    </span>
                    <AmazonButton
                      queryUS={line.queryUS}
                      queryES={line.queryES}
                      label={`Buy ${line.packsCount} Pack${line.packsCount > 1 ? "s" : ""} on Amazon`}
                      className="btn-cobalt !px-4 !py-2 !text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Insert / Box Fit Advisory */}
          <div className="mt-5 rounded-2xl border border-[#1B43FF]/40 bg-[#0D33F2]/15 p-4 text-xs leading-relaxed text-white/85">
            <p className="font-spec text-[0.68rem] font-bold uppercase tracking-wider text-[#9BB2FF]">
              Box Insert &amp; Fit Advisory
            </p>
            <p className="mt-1">
              {mode === "game"
                ? currentGame.insertNote
                : "60 μm sleeves add ~38% deck thickness; 100–120 μm matte sleeves add ~68%; double-sleeving adds ~112% and requires XL deck boxes."}
            </p>
            {mode === "game" && currentGame.guideSlug && (
              <Link
                href={`/${currentGame.guideSlug}/`}
                className="mt-2 inline-block font-semibold text-[#8EA6FF] underline underline-offset-2 hover:text-white"
              >
                Read complete {currentGame.name} sleeve &amp; storage guide →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
