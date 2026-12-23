import Link from "next/link";
import { CLUSTERS, OWNER_EMAIL, SITE_DOMAIN, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#DFE4EE] bg-[#070B16] text-white">
      <div className="wrap py-16">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="font-editorial text-3xl text-white no-underline">
              {SITE_NAME}
              <span className="text-[#1B43FF]">.</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Independent millimeter sizing database, pack-count calculator, and archival protection reviews for Magic: The Gathering, Pokémon, Yu-Gi-Oh!, Lorcana, sports cards, and modern board games.
            </p>
            <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-xs leading-relaxed text-white/65">
              <strong className="text-white/90">Amazon Associates Disclosure:</strong> As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases. Product comparisons remain independent and benchmarked by real millimeter tolerances and micron ratings.
            </p>
          </div>

          <div>
            <p className="font-spec text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#6B8BFF]">
              Protection Clusters
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {CLUSTERS.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className="transition hover:text-white">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-spec text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#6B8BFF]">
              Tools & Editorial
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/calculator/" className="transition hover:text-white">
                  Card Sleeve & Cost Calculator
                </Link>
              </li>
              <li>
                <Link href="/about/" className="transition hover:text-white">
                  About & Testing Methodology
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="transition hover:text-white">
                  Contact Editorial Desk
                </Link>
              </li>
              <li>
                <Link href="/sitemap-index.xml" className="transition hover:text-white">
                  XML Sitemap Index
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-spec text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#6B8BFF]">
              Legal & Policies
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/affiliate-disclosure/" className="transition hover:text-white">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="transition hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="transition hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal-notice/" className="transition hover:text-white">
                  Legal Notice
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN} · This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-white underline decoration-[#6B8BFF]/70 underline-offset-4 transition hover:text-[#6B8BFF]"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . ·{" "}
            <a href={`mailto:${OWNER_EMAIL}`} className="underline hover:text-white">
              {OWNER_EMAIL}
            </a>
          </p>
          <p className="font-spec text-[0.68rem] uppercase tracking-wider text-white/45">
            Archival Precision · 0% PVC Guides
          </p>
        </div>
      </div>
    </footer>
  );
}
