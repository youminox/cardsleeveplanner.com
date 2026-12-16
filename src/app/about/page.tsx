import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About CardSleevePlanner & Product Evaluation Methodology",
  description:
    "How CardSleevePlanner measures TCG and board game card dimensions in millimeters, benchmarks micron durability, verifies PVC-free archival safety, and evaluates Amazon accessories.",
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="wrap py-12 sm:py-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About & Methodology" }]} />
        <div className="mt-6 max-w-3xl space-y-6">
          <span className="archival-tape">E-E-A-T /// EDITORIAL METHODOLOGY</span>
          <h1 className="font-editorial text-4xl text-[#0C1328] sm:text-6xl">
            How we test sleeves, binders &amp;{" "}
            <span className="italic text-[#0D33F2]">archival storage.</span>
          </h1>
          <p className="text-base leading-relaxed text-[#4B5565]">
            {SITE_DOMAIN} is an independent English-language reference platform built for United States trading card collectors, competitive TCG players, and tabletop board gamers. Our mission is simple: eliminate wasted sleeve packs, mismatched millimeter sizes, and PVC card damage through verifiable measurements and transparent product comparisons.
          </p>

          <section className="rounded-3xl border border-[#DFE4EE] bg-white p-6 sm:p-8 space-y-4">
            <h2 className="font-editorial text-3xl text-[#0C1328]">Our 4-Pillar Evaluation Criteria</h2>
            <ol className="space-y-4 text-sm leading-relaxed text-[#283244]">
              <li>
                <strong className="text-[#0C1328]">1. Millimeter &amp; Point-Gauge Tolerance:</strong>{" "}
                We cross-reference exact printed card dimensions (from 41×63 mm Mini American to 80×120 mm Dixit and 35pt–180pt thick sports relics) against internal sleeve cuts, Gamegenic/FFG color codes, and Sleeve Kings SKUs so sleeves never bend corners or leave excessive overhanging plastic.
              </li>
              <li>
                <strong className="text-[#0C1328]">2. Archival Material Safety (0% PVC):</strong>{" "}
                Long-term preservation demands acid-free virgin polypropylene or polyethylene in direct card contact. Whenever a rigid holder uses PVC (such as standard 3×4 inch rigid toploaders), we explicitly require pairing it with a PVC-free soft penny sleeve.
              </li>
              <li>
                <strong className="text-[#0C1328]">3. Real Stack Height &amp; Pack Economics:</strong>{" "}
                We model sleeved stack height growth (40 μm vs. 60 μm vs. 100–120 μm vs. double-sleeved) so players know whether sleeved cards still fit stock board-game trays or require Gamegenic 100+ XL deck boxes—and we compare real retail pack counts (50, 60, 100, 105, 110, 150) rather than headline prices.
              </li>
              <li>
                <strong className="text-[#0C1328]">4. Editorial Independence:</strong>{" "}
                We do not accept sponsored rankings or paid product placements from Ultra PRO, Dragon Shield, Ultimate Guard, Gamegenic, Vault X, BCW, or any other manufacturer. Our site is funded through Google AdSense and qualifying Amazon Associates commissions.
              </li>
            </ol>
          </section>

          <section className="rounded-2xl border border-[#DFE4EE] bg-[#F4F6FA] p-6 text-sm text-[#4B5565]">
            <h2 className="font-bold text-[#0C1328]">Site Ownership &amp; Editorial Contact</h2>
            <p className="mt-2">
              {SITE_NAME} ({SITE_DOMAIN}) is owned and published by <strong>{OWNER_NAME}</strong>, domiciled in <strong>{OWNER_LOCATION}</strong>. For factual corrections, edition card-count updates, or editorial inquiries, email{" "}
              <a href={`mailto:${OWNER_EMAIL}`} className="font-semibold text-[#0D33F2] underline">
                {OWNER_EMAIL}
              </a>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/calculator/" className="btn-cobalt !px-4 !py-2 !text-xs">
                Open Sleeve Calculator →
              </Link>
              <Link href="/affiliate-disclosure/" className="btn-outline-ink !px-4 !py-2 !text-xs">
                Read Affiliate Disclosure
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
