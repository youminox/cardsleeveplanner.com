import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner & Editorial Director",
  description:
    "Official ownership, editorial accountability, and business trajectory of CARLOS EDEN LINGAN BORJA (Charlie Lingan), founder and publisher of cardsleeveplanner.com.",
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
  openGraph: {
    title: `Carlos Eden Lingan Borja (Charlie Lingan) | ${SITE_NAME}`,
    description:
      "Transparency dossier for cardsleeveplanner.com: ownership by CARLOS EDEN LINGAN BORJA, testing ethos for TCG and board game card sleeves, and direct editorial contact.",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    type: "profile",
  },
};

const VENTURES = [
  {
    name: "You Minox",
    focus: "Digital Commerce & Brand Systems",
    summary:
      "Commercial brand operation built around disciplined product curation, clear consumer documentation, and measurable digital growth.",
  },
  {
    name: "Venzzio",
    focus: "Direct-to-Consumer Operations",
    summary:
      "Multi-channel retail initiative emphasizing transparent product specifications, fulfillment accuracy, and repeatable customer trust.",
  },
  {
    name: "Proflimsa",
    focus: "Operational & Industrial Supply",
    summary:
      "Established commercial venture grounded in material quality control, dependable sourcing standards, and long-term client service.",
  },
];

export default function OwnerProfilePage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `Carlos Eden Lingan Borja — Founder & Legal Owner of ${SITE_NAME}`,
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    inLanguage: "en-US",
    mainEntity: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: "Founder, Legal Owner & Editorial Director",
      worksFor: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />
      <Header />
      <main className="wrap py-12 sm:py-16">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Carlos Eden Lingan Borja" },
          ]}
        />

        {/* Hero Split — Layout Variant 2 */}
        <section className="mt-6 grid gap-8 lg:grid-cols-[1.25fr_0.95fr] lg:items-stretch">
          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <span className="archival-tape">OFFICIAL OWNERSHIP /// E-E-A-T DOSSIER</span>
              <h1 className="font-editorial text-4xl text-[#0C1328] sm:text-6xl">
                CARLOS EDEN LINGAN BORJA{" "}
                <span className="italic text-[#0D33F2]">(Charlie Lingan)</span>
              </h1>
              <p className="text-base leading-relaxed text-[#4B5565]">
                <strong className="text-[#0C1328]">{SITE_DOMAIN}</strong> is legally owned,
                founded, and editorially directed by{" "}
                <strong className="text-[#0C1328]">
                  CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
                </strong>
                . This page documents clear site ownership, editorial accountability, and
                commercial disclosure in full alignment with{" "}
                <strong className="text-[#0C1328]">Google AdSense</strong> publisher policies, the{" "}
                <strong className="text-[#0C1328]">Amazon Associates Operating Agreement</strong>,
                and Google <strong className="text-[#0C1328]">E-E-A-T</strong>{" "}
                (Experience, Expertise, Authoritativeness, and Trustworthiness) guidelines.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a href="mailto:info@charlielingan.com" className="btn-cobalt !px-5 !py-2.5 !text-xs">
                Email info@charlielingan.com →
              </a>
              <Link href="/calculator/" className="btn-outline-ink !px-5 !py-2.5 !text-xs">
                Open Sleeve Size Calculator
              </Link>
              <Link href="/about/" className="btn-outline-ink !px-5 !py-2.5 !text-xs">
                Testing Methodology
              </Link>
            </div>
          </div>

          <aside className="rounded-3xl border border-[#1E2942] bg-[#070B16] p-7 text-white shadow-xl flex flex-col justify-between">
            <div>
              <p className="font-spec text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#6B8BFF]">
                Publisher Identification Record
              </p>
              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="flex flex-col border-b border-white/10 pb-3">
                  <dt className="font-spec text-[0.68rem] uppercase tracking-wider text-white/50">
                    Legal Owner &amp; Founder
                  </dt>
                  <dd className="mt-1 font-semibold text-white">CARLOS EDEN LINGAN BORJA</dd>
                </div>
                <div className="flex flex-col border-b border-white/10 pb-3">
                  <dt className="font-spec text-[0.68rem] uppercase tracking-wider text-white/50">
                    Public Name &amp; Editorial Director
                  </dt>
                  <dd className="mt-1 font-semibold text-white">Charlie Lingan</dd>
                </div>
                <div className="flex flex-col border-b border-white/10 pb-3">
                  <dt className="font-spec text-[0.68rem] uppercase tracking-wider text-white/50">
                    Publication Scope
                  </dt>
                  <dd className="mt-1 text-white/80">
                    {SITE_DOMAIN} — TCG &amp; Board Game Sleeve Sizing, Pack Math &amp; Archival Storage
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="font-spec text-[0.68rem] uppercase tracking-wider text-white/50">
                    Official Editorial &amp; Commercial Contact
                  </dt>
                  <dd className="mt-1">
                    <a
                      href="mailto:info@charlielingan.com"
                      className="font-spec text-xs text-[#6B8BFF] underline underline-offset-4 hover:text-white"
                    >
                      info@charlielingan.com
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
            <p className="mt-6 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 font-spec text-[0.68rem] uppercase tracking-wider text-white/60">
              Independent Publication · Verified Transparency
            </p>
          </aside>
        </section>

        {/* Two-Column Core: Business Trajectory + Niche Purpose */}
        <section className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.15fr]">
          {/* Professional Credential Card */}
          <div className="editorial-card p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="font-spec text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                Entrepreneurial Track Record
              </p>
              <h2 className="mt-2 font-editorial text-3xl text-[#0C1328]">
                Business Trajectory &amp; Brand Stewardship
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5565]">
                Before launching specialized reference utilities like {SITE_NAME}, Charlie Lingan
                built practical experience as a digital entrepreneur and operator behind established
                commercial brands. That operational background shapes how we inspect product claims,
                evaluate packaging tolerances, and verify unit economics for everyday buyers.
              </p>

              <div className="mt-6 space-y-4">
                {VENTURES.map((venture) => (
                  <div
                    key={venture.name}
                    className="rounded-2xl border border-[#DFE4EE] bg-[#F4F6FA] p-4"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-base font-bold text-[#0C1328]">{venture.name}</h3>
                      <span className="font-spec text-[0.66rem] uppercase tracking-wider text-[#0D33F2]">
                        {venture.focus}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B5565]">
                      {venture.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-[#4B5565]">
              You Minox, Venzzio, and Proflimsa are cited strictly as professional trajectory
              credentials reflecting hands-on business execution and consumer-facing operations.
            </p>
          </div>

          {/* Why CardSleevePlanner Exists */}
          <div className="space-y-6">
            <div className="editorial-card p-7 sm:p-8 space-y-4">
              <p className="font-spec text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                Project Mission · Millimeter Accuracy
              </p>
              <h2 className="font-editorial text-3xl text-[#0C1328]">
                Why {SITE_NAME} Was Built for Players &amp; Collectors
              </h2>
              <p className="text-sm leading-relaxed text-[#283244]">
                Buying card sleeves shouldn&apos;t feel like guesswork. Between 63.5×88 mm Standard
                TCG decks, 59×86 mm Japanese-size cards, and dozens of irregular board-game
                expansions, collectors routinely burn money on packs that split mid-shuffle, fail
                opacity checks with double-faced cards, or swell too thick to fit inside a deck box.
              </p>
              <p className="text-sm leading-relaxed text-[#283244]">
                {SITE_DOMAIN} was created to put verifiable sizing math and candid comparisons in
                one place. Our guides benchmark Dragon Shield, Ultimate Guard Katana, Ultra PRO
                Eclipse, Gamegenic, KMC Perfect Fit, and TitanShield sleeves across micron
                thickness, mash-shuffle durability, double-sleeving inner-to-outer clearance, and
                card-back opacity—alongside PVC-free binders, XL Commander deck boxes, and rigid
                toploader armor. Every calculator and buying guide is structured to save players
                time, prevent warped or scratched collections, and eliminate wasted sleeve cartons.
              </p>
            </div>

            <div className="editorial-card p-7 sm:p-8 space-y-4">
              <p className="font-spec text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                Editorial Independence &amp; Compliance
              </p>
              <h2 className="font-editorial text-3xl text-[#0C1328]">
                Standards, Funding &amp; Official Portfolio
              </h2>
              <p className="text-sm leading-relaxed text-[#283244]">
                All reviews, millimeter sizing tables, and pack-count tools on {SITE_DOMAIN} are
                produced independently without paid placements from sleeve or storage brands. Site
                operations are supported transparently via Google AdSense display advertising and
                qualifying Amazon Associates commissions, clearly disclosed on our{" "}
                <Link
                  href="/affiliate-disclosure/"
                  className="font-semibold text-[#0D33F2] underline underline-offset-2"
                >
                  Affiliate Disclosure
                </Link>{" "}
                and{" "}
                <Link
                  href="/legal-notice/"
                  className="font-semibold text-[#0D33F2] underline underline-offset-2"
                >
                  Legal Notice
                </Link>{" "}
                pages.
              </p>
              <p className="text-sm leading-relaxed text-[#283244]">
                Readers who want to explore the broader publishing philosophy, entrepreneurial
                background, and complete portfolio of independent web utilities can visit the
                personal site of{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-semibold text-[#0D33F2] underline decoration-[#0D33F2]/60 underline-offset-4 hover:text-[#0925B8]"
                >
                  Charlie Lingan
                </a>{" "}
                for additional background and project notes.
              </p>
            </div>
          </div>
        </section>

        {/* Direct Official Contact Banner */}
        <section className="mt-10 rounded-3xl border border-[#DFE4EE] bg-white p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-2">
              <p className="font-spec text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                Direct Channel to the Owner
              </p>
              <h2 className="font-editorial text-3xl text-[#0C1328]">
                Questions, Edition Updates, or Commercial Inquiries?
              </h2>
              <p className="text-sm leading-relaxed text-[#4B5565]">
                Whether you spotted a revised board-game card count, want to suggest a sleeve line
                for micron and opacity testing, need an editorial correction, or have a business
                inquiry regarding {SITE_DOMAIN}, write directly to{" "}
                <a
                  href="mailto:info@charlielingan.com"
                  className="font-semibold text-[#0D33F2] underline underline-offset-2"
                >
                  info@charlielingan.com
                </a>
                .
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a href="mailto:info@charlielingan.com" className="btn-cobalt">
                Write to info@charlielingan.com
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
