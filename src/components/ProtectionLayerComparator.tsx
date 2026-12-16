"use client";

import { useState } from "react";

interface LayerMode {
  id: "single" | "double" | "rigid";
  label: string;
  tag: string;
  stack100mm: string;
  costPer100: string;
  spillScore: number;
  shuffleScore: number;
  summary: string;
  layers: string[];
  boxFit: string;
}

const MODES: LayerMode[] = [
  {
    id: "single",
    label: "Single-Sleeved Matte",
    tag: "100–120 μm · Standard Play",
    stack100mm: "54 mm",
    costPer100: "$11.99",
    spillScore: 68,
    shuffleScore: 98,
    summary:
      "One 100–120 μm textured outer sleeve (Dragon Shield Matte or Ultimate Guard Katana). Fastest mash-shuffling feel with minimal deck bulk—ideal for decks under $250 and tabletop board games.",
    layers: [
      "Cardstock (0.30 mm — 300–330 gsm blue/black core)",
      "Outer Textured Polypropylene Sleeve (120 μm Matte)",
    ],
    boxFit: "Fits every standard 100+ deck box (Ultimate Guard Boulder 100+, Ultra PRO Satin Tower).",
  },
  {
    id: "double",
    label: "Double-Sleeved Archival",
    tag: "50 μm Inner + 120 μm Outer",
    stack100mm: "68 mm",
    costPer100: "$17.48",
    spillScore: 96,
    shuffleScore: 88,
    summary:
      "Inverted Perfect Fit inner sleeve (KMC Perfect Size or Dragon Shield Sealable) inserted bottom-first into a Matte outer sleeve. Blocks table spills, skin oils, and fine dust at the top opening.",
    layers: [
      "Cardstock (0.30 mm — Vintage, Foil, or Commander Staples)",
      "Inverted 50–60 μm Perfect Fit Inner Sleeve (or 4-Edge Sealable)",
      "Outer 120 μm Opaque Dual Matte Sleeve (Dragon Shield / Katana)",
    ],
    boxFit: "Standard inners fit Boulder 100+; Sealable or Perfect Hard inners require Gamegenic 100+ XL.",
  },
  {
    id: "rigid",
    label: "Penny + 35pt Toploader / One-Touch",
    tag: "Archival Rigid Vault",
    stack100mm: "195 mm",
    costPer100: "$22.98",
    spillScore: 99,
    shuffleScore: 10,
    summary:
      "Soft polypropylene penny sleeve inside a 35pt rigid toploader or Pro-Mold sleeved UV magnetic case. Built for graded-submission candidates, autographs, and $100+ collector grails.",
    layers: [
      "Cardstock (35pt standard or 55pt–180pt thick relic/patch)",
      "Zero-PVC Soft Penny Sleeve (prevents holo & chrome scratching)",
      "35pt Rigid Toploader or UV Magnetic One-Touch + Resealable Team Bag",
    ],
    boxFit: "Stores in TopDeck / Vault X Toploader Binders, BCW 3200 Card Bins, or Verani UV Wall Cases.",
  },
];

export default function ProtectionLayerComparator() {
  const [activeId, setActiveId] = useState<LayerMode["id"]>("double");
  const current = MODES.find((m) => m.id === activeId) || MODES[1];

  return (
    <div className="rounded-[28px] border border-[#DFE4EE] bg-white p-6 sm:p-9">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <span className="font-spec text-xs font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
            Interactive Protection Architecture
          </span>
          <h2 className="font-editorial mt-2 text-4xl text-[#0C1328] sm:text-5xl">
            Single-Sleeve vs. <span className="italic text-[#0D33F2]">Double-Sleeve</span> vs. Rigid
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveId(m.id)}
              className={`rounded-full px-4 py-2.5 text-xs font-bold transition ${
                m.id === activeId
                  ? "bg-[#0D33F2] text-white shadow-md"
                  : "border border-[#DFE4EE] bg-[#F4F6FA] text-[#0C1328] hover:border-[#0D33F2]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
        {/* Visual Stack Diagram */}
        <div className="rounded-3xl bg-[#070B16] p-6 text-white sm:p-8">
          <div className="flex items-center justify-between">
            <span className="font-spec text-[0.7rem] uppercase tracking-[0.16em] text-[#8EA6FF]">
              Cross-Section Stack
            </span>
            <span className="font-spec rounded-full bg-white/10 px-3 py-1 text-xs">
              {current.tag}
            </span>
          </div>

          <div className="mt-6 space-y-3">
            {current.layers.map((layer, idx) => (
              <div
                key={layer}
                className="flex items-center gap-3.5 rounded-2xl border border-white/12 px-4 py-3.5 transition-transform duration-300"
                style={{
                  background:
                    idx === current.layers.length - 1
                      ? "linear-gradient(135deg, rgba(13,51,242,0.45), rgba(27,67,255,0.22))"
                      : "rgba(255,255,255,0.05)",
                }}
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#0D33F2] font-spec text-xs font-bold">
                  0{idx + 1}
                </span>
                <span className="text-sm font-medium text-white/95">{layer}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
            <div>
              <p className="font-spec text-[0.65rem] uppercase tracking-wider text-white/55">
                100-Card Deck Height
              </p>
              <p className="mt-1 font-spec text-2xl font-bold text-white">
                {current.stack100mm}
              </p>
            </div>
            <div>
              <p className="font-spec text-[0.65rem] uppercase tracking-wider text-white/55">
                Typical Cost / 100 Cards
              </p>
              <p className="mt-1 font-spec text-2xl font-bold text-[#8EA6FF]">
                {current.costPer100}
              </p>
            </div>
          </div>
        </div>

        {/* Metrics & Practical Verdict */}
        <div className="space-y-5">
          <p className="text-base leading-relaxed text-[#0C1328]">{current.summary}</p>

          <div className="space-y-3.5">
            <div>
              <div className="flex justify-between text-xs font-bold text-[#0C1328]">
                <span>Spill, Dust &amp; Corner Protection</span>
                <span className="font-spec text-[#0D33F2]">{current.spillScore}/100</span>
              </div>
              <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#DFE4EE]">
                <div
                  className="h-full rounded-full bg-[#0D33F2] transition-all duration-500"
                  style={{ width: `${current.spillScore}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-[#0C1328]">
                <span>Tabletop Mash-Shuffle Ergonomics</span>
                <span className="font-spec text-[#0C1328]">{current.shuffleScore}/100</span>
              </div>
              <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#DFE4EE]">
                <div
                  className="h-full rounded-full bg-[#0C1328] transition-all duration-500"
                  style={{ width: `${current.shuffleScore}%` }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#DFE4EE] bg-[#F4F6FA] p-4 text-sm text-[#4B5565]">
            <strong className="text-[#0C1328]">Deck Box &amp; Storage Fit:</strong>{" "}
            {current.boxFit}
          </div>
        </div>
      </div>
    </div>
  );
}
