"use client";

import { useState } from "react";
import Link from "next/link";
import { CLUSTERS, SITE_NAME } from "@/lib/site";

export default function Header({ dark = false }: { dark?: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors ${
        dark
          ? "border-white/10 bg-[#070B16]/88 text-white"
          : "border-[#DFE4EE] bg-[#F4F6FA]/90 text-[#0C1328]"
      }`}
    >
      <div className="wrap flex h-[74px] items-center justify-between gap-4">
        <Link
          href="/"
          className="font-editorial flex items-baseline gap-1 text-[1.75rem] tracking-tight no-underline"
        >
          <span>{SITE_NAME}</span>
          <span className="text-[#0D33F2]">.</span>
        </Link>

        <nav className="hidden items-center gap-6 text-[0.88rem] font-medium lg:flex" aria-label="Main navigation">
          <Link
            href="/calculator/"
            className="underline decoration-[#0D33F2]/50 decoration-1 underline-offset-4 transition hover:text-[#0D33F2] hover:decoration-[#0D33F2]"
          >
            Sleeve Calculator
          </Link>
          <Link
            href="/tcg-card-sleeves/"
            className="underline decoration-current/30 decoration-1 underline-offset-4 transition hover:text-[#0D33F2] hover:decoration-[#0D33F2]"
          >
            TCG Sleeves
          </Link>
          <Link
            href="/board-game-sleeves/"
            className="underline decoration-current/30 decoration-1 underline-offset-4 transition hover:text-[#0D33F2] hover:decoration-[#0D33F2]"
          >
            Board Games
          </Link>
          <Link
            href="/card-binders-portfolios/"
            className="underline decoration-current/30 decoration-1 underline-offset-4 transition hover:text-[#0D33F2] hover:decoration-[#0D33F2]"
          >
            Binders
          </Link>
          <Link
            href="/deck-boxes-storage/"
            className="underline decoration-current/30 decoration-1 underline-offset-4 transition hover:text-[#0D33F2] hover:decoration-[#0D33F2]"
          >
            Deck Boxes
          </Link>
          <Link
            href="/about/"
            className="underline decoration-current/30 decoration-1 underline-offset-4 transition hover:text-[#0D33F2] hover:decoration-[#0D33F2]"
          >
            Methodology
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/#planner"
            className="btn-cobalt !px-4 !py-2.5 !text-[0.84rem]"
            data-magnetic
          >
            Plan Your Collection →
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-current/20 lg:hidden"
          >
            <span className="font-spec text-xs font-bold">{mobileOpen ? "✕" : "≡"}</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className={`border-t px-5 py-5 lg:hidden ${
            dark
              ? "border-white/10 bg-[#070B16] text-white"
              : "border-[#DFE4EE] bg-white text-[#0C1328]"
          }`}
        >
          <div className="grid gap-3 text-sm font-semibold">
            <Link href="/calculator/" onClick={() => setMobileOpen(false)} className="text-[#0D33F2]">
              Interactive Sleeve & Cost Calculator →
            </Link>
            {CLUSTERS.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}/`}
                onClick={() => setMobileOpen(false)}
                className="py-1 hover:text-[#0D33F2]"
              >
                {c.name}
              </Link>
            ))}
            <div className="mt-2 flex flex-wrap gap-4 border-t border-current/10 pt-3 text-xs opacity-75">
              <Link href="/about/" onClick={() => setMobileOpen(false)}>
                About & Methodology
              </Link>
              <Link href="/affiliate-disclosure/" onClick={() => setMobileOpen(false)}>
                Affiliate Disclosure
              </Link>
              <Link href="/contact/" onClick={() => setMobileOpen(false)}>
                Contact
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
