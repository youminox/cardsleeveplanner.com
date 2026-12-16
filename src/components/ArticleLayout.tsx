import Link from "next/link";
import type { ArticleCardDTO, ArticleData } from "@/lib/articles";
import { getClusterBySlug, SITE_NAME, SITE_URL } from "@/lib/site";
import { matchAmazonProductsForArticle } from "@/lib/amazon";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReadingProgress from "@/components/ReadingProgress";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ArticleCard from "@/components/ArticleCard";
import OpenChatButton from "@/components/OpenChatButton";

interface ArticleLayoutProps {
  article: ArticleData;
  related: ArticleCardDTO[];
  isPublished: boolean;
}

export default function ArticleLayout({
  article,
  related,
  isPublished,
}: ArticleLayoutProps) {
  const clusterMeta = getClusterBySlug(article.cluster);
  const canonicalUrl = `${SITE_URL}/${article.cluster}/${article.slug}/`;
  const hasRealPhoto = Boolean(article.requiresImage && article.imagePath);
  const contextualAmazonProducts = matchAmazonProductsForArticle(
    article.cluster,
    article.amazonBrandsModels,
    article.primaryKeyword,
    article.type === "transactional" ? 2 : 3
  );

  // Build clean, spam-free JSON-LD (Article + optional ItemList for transactional model comparisons; NO fake AggregateRating)
  const articleSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${canonicalUrl}#article`,
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.releaseAt,
    dateModified: article.releaseAt,
    inLanguage: "en-US",
    mainEntityOfPage: canonicalUrl,
    author: {
      "@type": "Organization",
      name: `${SITE_NAME} Archival Editorial Team`,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    ...(hasRealPhoto && article.imagePath
      ? { image: `${SITE_URL}${article.imagePath}` }
      : {}),
  };

  const itemListSchema =
    article.type === "transactional" &&
    article.products &&
    article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          numberOfItems: article.products.length,
          itemListElement: article.products.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.name,
            description: p.summary,
          })),
        }
      : null;

  const tocItems: { id: string; label: string }[] = [
    ...(article.comparisonTable?.rows?.length
      ? [{ id: "spec-table", label: article.comparisonTable.caption || "Quick Spec & Comparison Table" }]
      : []),
    ...(article.type === "transactional" && article.products?.length
      ? [{ id: "model-reviews", label: "In-Depth Brand & Model Evaluations" }]
      : []),
    ...(article.sections || []).map((s) => ({ id: s.id, label: s.heading })),
    ...(article.buyersGuide ? [{ id: "buyers-guide", label: article.buyersGuide.heading }] : []),
    ...(article.faqs?.length ? [{ id: "faq", label: "Frequently Asked Questions" }] : []),
  ];

  return (
    <>
      <ReadingProgress />
      <Header />
      <JsonLd data={articleSchema} />
      {itemListSchema && <JsonLd data={itemListSchema} />}

      <main className="pb-16">
        {/* ==================== HERO HEADER (2 DISTINCT VARIANTS) ==================== */}
        {hasRealPhoto && article.imagePath ? (
          /* VARIANT A: Flagship Transactional WITH Verified < 100 KB .webp Photograph */
          <section className="border-b border-[#DFE4EE] bg-[#070B16] py-12 text-white sm:py-16">
            <div className="wrap">
              <Breadcrumbs
                dark
                items={[
                  { label: "Home", href: "/" },
                  { label: clusterMeta?.shortName || article.cluster, href: `/${article.cluster}/` },
                  { label: article.title },
                ]}
              />

              <div className="mt-7 grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="archival-tape">FLAGSHIP COMPARISON /// TESTED SPECS</span>
                    <span className="font-spec rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.7rem] text-[#8EA6FF]">
                      {article.specHighlight}
                    </span>
                  </div>
                  <h1 className="font-editorial mt-5 text-4xl leading-[1.03] text-white sm:text-5xl lg:text-[3.4rem]">
                    {article.title}
                  </h1>
                  <p className="mt-4 text-base leading-relaxed text-white/75">
                    {article.directAnswer}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-4 font-spec text-xs text-white/60">
                    <span>Updated: {article.releaseAt}</span>
                    <span>•</span>
                    <span>{article.readTimeMinutes} min read</span>
                    <span>•</span>
                    <span>{article.products?.length || 5} Amazon Models Benchmarked</span>
                  </div>
                  <p className="mt-4 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-[0.75rem] leading-relaxed text-white/65">
                    <strong className="text-white/90">Affiliate Disclosure:</strong> As an Amazon Associate, CardSleevePlanner.com earns from qualifying purchases via links on this page at no extra cost to you.
                  </p>
                </div>

                <figure className="overflow-hidden rounded-3xl border border-white/15 bg-[#0D1426] shadow-[0_30px_70px_-24px_rgba(13,51,242,0.55)]">
                  <img
                    src={article.imagePath}
                    alt={article.imageAlt || article.title}
                    width={960}
                    height={600}
                    className="h-auto w-full object-cover"
                  />
                  <figcaption className="border-t border-white/10 px-4 py-2.5 font-spec text-[0.68rem] text-white/60">
                    {article.imageAlt || article.title}
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>
        ) : (
          /* VARIANT B: Precision Typography-First Header (Zero Empty Image Boxes) */
          <section className="border-b border-[#DFE4EE] bg-gradient-to-b from-white to-[#F4F6FA] py-12 sm:py-16">
            <div className="wrap">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: clusterMeta?.shortName || article.cluster, href: `/${article.cluster}/` },
                  { label: article.title },
                ]}
              />

              <div className="mt-6 max-w-4xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`rounded-full px-3 py-1 font-spec text-[0.7rem] font-bold uppercase tracking-[0.14em] ${
                      article.type === "transactional"
                        ? "bg-[#0D33F2] text-white"
                        : "bg-[#0C1328] text-white"
                    }`}
                  >
                    {article.type === "transactional"
                      ? "Commercial Model Comparison"
                      : "Technical Archival & Sizing Guide"}
                  </span>
                  <span className="font-spec rounded-full border border-[#DFE4EE] bg-white px-3 py-1 text-xs font-semibold text-[#0D33F2]">
                    {article.specHighlight}
                  </span>
                  {!isPublished && (
                    <span className="font-spec rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                      Scheduled Vault Preview · {article.releaseAt}
                    </span>
                  )}
                </div>

                <h1 className="font-editorial mt-5 text-4xl leading-[1.03] text-[#0C1328] sm:text-5xl lg:text-[3.5rem]">
                  {article.title}
                </h1>

                {/* Direct Featured-Snippet Answer Box (50-60 words) */}
                <div className="mt-6 rounded-2xl border-l-4 border-[#0D33F2] bg-white p-5 shadow-xs sm:p-6">
                  <p className="font-spec text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                    {article.type === "transactional" ? "Quick Verdict" : "Direct Answer"}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-[#0C1328]">
                    {article.directAnswer}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#4B5565]">
                  <div className="flex flex-wrap items-center gap-3 font-spec">
                    <span>Published: {article.releaseAt}</span>
                    <span>•</span>
                    <span>{article.readTimeMinutes} min read</span>
                    <span>•</span>
                    <span>{clusterMeta?.name || article.cluster}</span>
                  </div>
                  <p className="text-[0.73rem]">
                    <strong>Affiliate Notice:</strong> We may earn a commission from qualifying Amazon links.{" "}
                    <Link href="/affiliate-disclosure/" className="underline hover:text-[#0D33F2]">
                      Disclosure
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ==================== MAIN 2-COLUMN CONTENT BODY ==================== */}
        <div className="wrap mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article className="min-w-0 space-y-10">
            {/* Key Takeaways Box */}
            {article.keyTakeaways && article.keyTakeaways.length > 0 && (
              <div className="rounded-2xl border border-[#DFE4EE] bg-white p-6">
                <p className="font-spec text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                  Key Archival Takeaways
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#0C1328]">
                  {article.keyTakeaways.map((kt) => (
                    <li key={kt} className="flex items-start gap-2.5">
                      <span className="mt-1 font-bold text-[#0D33F2]" aria-hidden="true">
                        ◆
                      </span>
                      <span>{kt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Jump-Link Table of Contents */}
            {tocItems.length > 0 && (
              <nav
                aria-label="Table of contents"
                className="rounded-2xl border border-[#DFE4EE] bg-[#F4F6FA] p-5"
              >
                <p className="font-spec text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[#0C1328]">
                  Jump to Section
                </p>
                <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
                  {tocItems.map((item, idx) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="inline-flex items-baseline gap-2 text-[#4B5565] transition hover:text-[#0D33F2]"
                      >
                        <span className="font-spec text-[0.7rem] font-bold text-[#0D33F2]">
                          0{idx + 1}
                        </span>
                        <span className="underline decoration-current/25 underline-offset-2">
                          {item.label}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* Above-the-Fold Spec / Comparison Table */}
            {article.comparisonTable && article.comparisonTable.rows.length > 0 && (
              <section id="spec-table" className="scroll-mt-24">
                <h2 className="font-editorial text-3xl text-[#0C1328] sm:text-4xl">
                  {article.comparisonTable.caption}
                </h2>
                <div className="mt-4 overflow-x-auto rounded-2xl border border-[#DFE4EE] bg-white">
                  <table className="w-full min-w-[580px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#DFE4EE] bg-[#070B16] text-white">
                        {article.comparisonTable.headers.map((h) => (
                          <th
                            key={h}
                            className="px-4 py-3.5 font-spec text-[0.72rem] font-semibold uppercase tracking-wider"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DFE4EE]">
                      {article.comparisonTable.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={rIdx % 2 === 0 ? "bg-white" : "bg-[#F4F6FA]/60"}
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3.5 align-top ${
                                cIdx === 0
                                  ? "font-bold text-[#0C1328]"
                                  : "text-[#4B5565]"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Transactional Real Brand + Model Evaluations */}
            {article.type === "transactional" &&
              article.products &&
              article.products.length > 0 && (
                <section id="model-reviews" className="scroll-mt-24 space-y-6">
                  <div>
                    <span className="font-spec text-xs font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                      Benchmarked Amazon Models
                    </span>
                    <h2 className="font-editorial mt-1 text-3xl text-[#0C1328] sm:text-4xl">
                      Individual Brand &amp; Model Analysis
                    </h2>
                  </div>

                  {article.products.map((prod, idx) => (
                    <div
                      key={prod.name}
                      className="editorial-card overflow-hidden p-6 sm:p-7"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#DFE4EE] pb-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0C1328] font-spec text-xs font-bold text-white">
                              0{idx + 1}
                            </span>
                            <span className="rounded-full bg-[#0D33F2]/10 px-3 py-0.5 font-spec text-[0.68rem] font-bold uppercase tracking-wider text-[#0D33F2]">
                              {prod.badge}
                            </span>
                            <span className="font-spec text-xs font-semibold text-[#4B5565]">
                              {prod.brand}
                            </span>
                          </div>
                          <h3 className="mt-2.5 text-2xl font-extrabold text-[#0C1328]">
                            {prod.name}
                          </h3>
                        </div>

                        <AmazonButton
                          queryUS={prod.queryUS}
                          queryES={prod.queryES}
                          asinUS={prod.asinUS}
                          asinES={prod.asinES}
                          label="Check on Amazon"
                          className="btn-cobalt !px-5 !py-2.5 !text-xs"
                        />
                      </div>

                      {/* Spec Strip */}
                      <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl bg-[#F4F6FA] p-3.5 sm:grid-cols-4">
                        <div>
                          <span className="block font-spec text-[0.62rem] uppercase text-[#4B5565]">
                            Size / Capacity
                          </span>
                          <span className="text-xs font-bold text-[#0C1328]">
                            {prod.dimensionsOrCapacity}
                          </span>
                        </div>
                        <div>
                          <span className="block font-spec text-[0.62rem] uppercase text-[#4B5565]">
                            Thickness / Material
                          </span>
                          <span className="text-xs font-bold text-[#0C1328]">
                            {prod.thicknessOrMaterial}
                          </span>
                        </div>
                        <div>
                          <span className="block font-spec text-[0.62rem] uppercase text-[#4B5565]">
                            Pack / Unit
                          </span>
                          <span className="text-xs font-bold text-[#0C1328]">
                            {prod.packCount}
                          </span>
                        </div>
                        <div>
                          <span className="block font-spec text-[0.62rem] uppercase text-[#4B5565]">
                            Price Tier
                          </span>
                          <span className="text-xs font-bold text-[#0D33F2]">
                            {prod.priceTier}
                          </span>
                        </div>
                      </div>

                      <p className="mt-4 text-[0.96rem] leading-relaxed text-[#0C1328]/90">
                        {prod.summary}
                      </p>

                      {prod.rivalComparison && (
                        <p className="mt-3 rounded-xl border border-[#DFE4EE] bg-[#F4F6FA]/70 p-3.5 text-sm leading-relaxed text-[#4B5565]">
                          <strong className="text-[#0C1328]">Head-to-Head vs. Rivals:</strong>{" "}
                          {prod.rivalComparison}
                        </p>
                      )}

                      <p className="mt-3 text-sm text-[#4B5565]">
                        <strong className="text-[#0C1328]">Best For:</strong> {prod.bestFor}
                      </p>

                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-4">
                          <p className="font-spec text-[0.68rem] font-bold uppercase tracking-wider text-emerald-800">
                            Verified Pros
                          </p>
                          <ul className="mt-2 space-y-1.5 text-sm text-[#0C1328]">
                            {prod.pros.map((pro) => (
                              <li key={pro} className="flex items-start gap-2">
                                <span className="font-bold text-emerald-700">+</span>
                                <span>{pro}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-xl border border-rose-200/80 bg-rose-50/50 p-4">
                          <p className="font-spec text-[0.68rem] font-bold uppercase tracking-wider text-rose-800">
                            Honest Cons
                          </p>
                          <ul className="mt-2 space-y-1.5 text-sm text-[#0C1328]">
                            {prod.cons.map((con) => (
                              <li key={con} className="flex items-start gap-2">
                                <span className="font-bold text-rose-700">−</span>
                                <span>{con}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </section>
              )}

            {/* Editorial Sections */}
            {article.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-4">
                <h2 className="font-editorial text-3xl text-[#0C1328] sm:text-4xl">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[1.01rem] leading-[1.78] text-[#283244]">
                    {p}
                  </p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="space-y-2 rounded-2xl border border-[#DFE4EE] bg-white p-5 text-[0.96rem] text-[#0C1328]">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D33F2]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.callout && (
                  <div className="rounded-2xl border border-[#0D33F2]/25 bg-[#0D33F2]/[0.05] p-5">
                    <p className="font-spec text-xs font-bold uppercase tracking-wider text-[#0D33F2]">
                      {sec.callout.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#0C1328]">
                      {sec.callout.body}
                    </p>
                  </div>
                )}
              </section>
            ))}

            {/* Buyer's Guide (Transactional) */}
            {article.buyersGuide && (
              <section
                id="buyers-guide"
                className="scroll-mt-24 rounded-3xl border border-[#DFE4EE] bg-white p-6 sm:p-8"
              >
                <span className="font-spec text-xs font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                  Selection Criteria
                </span>
                <h2 className="font-editorial mt-2 text-3xl text-[#0C1328] sm:text-4xl">
                  {article.buyersGuide.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {article.buyersGuide.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-[0.98rem] leading-[1.76] text-[#283244]">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            )}

            {/* Contextual Amazon Recommended Gear (Present on ALL Pages) */}
            <section className="space-y-4">
              <div>
                <span className="font-spec text-xs font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                  Recommended Gear on Amazon
                </span>
                <h2 className="font-editorial mt-1 text-3xl text-[#0C1328]">
                  Verified Accessories Matching This Guide
                </h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {contextualAmazonProducts.map((prod) => (
                  <AmazonProductCard key={prod.id} product={prod} compact />
                ))}
              </div>
            </section>

            {/* FAQs Accordion */}
            {article.faqs && article.faqs.length > 0 && (
              <section id="faq" className="scroll-mt-24 space-y-4">
                <h2 className="font-editorial text-3xl text-[#0C1328] sm:text-4xl">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-2xl border border-[#DFE4EE] bg-white p-5 open:border-[#0D33F2]/40 open:shadow-md"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-[#0C1328]">
                        <span>{faq.question}</span>
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#F4F6FA] font-spec text-sm font-bold text-[#0D33F2] transition group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-[#4B5565]">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* E-E-A-T Editorial Author & Testing Methodology Box */}
            <div className="rounded-3xl border border-[#DFE4EE] bg-[#070B16] p-6 text-white sm:p-7">
              <p className="font-spec text-[0.68rem] uppercase tracking-[0.18em] text-[#8EA6FF]">
                Editorial Standards &amp; E-E-A-T Verification
              </p>
              <h3 className="font-editorial mt-2 text-2xl text-white">
                How {SITE_NAME} Measures Sleeves, Binders &amp; Boxes
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                Every millimeter specification, Gamegenic/FFG color code, pack-count calculation, and double-sleeved stack height published on {SITE_NAME} is audited against manufacturer datasheets, official card printings, and PVC-free archival polypropylene guidelines. We never accept paid placements from accessory brands.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/about/" className="btn-glass-dark !px-4 !py-2 !text-xs">
                  Read Full Testing Methodology →
                </Link>
                <Link href="/#planner" className="btn-cobalt !px-4 !py-2 !text-xs">
                  Launch Interactive Pack Calculator
                </Link>
              </div>
            </div>
          </article>

          {/* ==================== STICKY SIDEBAR ==================== */}
          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-[#070B16] p-6 text-white">
              <span className="archival-tape">FREE PLANNER /// 75+ GAMES</span>
              <h3 className="font-editorial mt-4 text-3xl leading-tight text-white">
                Calculate exact packs &amp; <span className="italic text-[#8EA6FF]">total cost.</span>
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-white/70">
                Pick your game, edition, and expansions to see exact sleeve dimensions, spare buffer math, and Amazon US pack totals in seconds.
              </p>
              <Link
                href="/#planner"
                className="btn-cobalt mt-5 w-full !py-3 !text-xs"
              >
                Open Sleeve Calculator →
              </Link>
            </div>

            <div className="rounded-2xl border border-[#DFE4EE] bg-white p-5">
              <p className="font-spec text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                Need Fit Help?
              </p>
              <p className="mt-1.5 text-sm font-bold text-[#0C1328]">
                Unsure about a thick relic card or obscure board game edition?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4B5565]">
                Ask our English live advisor for exact mm measurements and double-sleeving deck box clearance.
              </p>
              <OpenChatButton
                label="Ask Sleeve Advisor →"
                prompt={`Can you recommend the best sleeves or storage setup for ${article.primaryKeyword}?`}
                className="btn-outline-ink mt-4 w-full !py-2.5 !text-xs"
              />
            </div>

            {related.length > 0 && (
              <div className="rounded-2xl border border-[#DFE4EE] bg-white p-5">
                <p className="font-spec text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#0C1328]">
                  Related Guides &amp; Comparisons
                </p>
                <ul className="mt-3.5 space-y-3">
                  {related.slice(0, 5).map((rel) => (
                    <li key={rel.slug} className="border-b border-[#DFE4EE] pb-3 last:border-b-0 last:pb-0">
                      <Link
                        href={`/${rel.cluster}/${rel.slug}/`}
                        className="group block no-underline"
                      >
                        <span className="font-spec text-[0.62rem] uppercase tracking-wider text-[#0D33F2]">
                          {rel.type === "transactional" ? "Comparison" : "Sizing Guide"}
                        </span>
                        <span className="mt-0.5 block text-sm font-bold leading-snug text-[#0C1328] transition group-hover:text-[#0D33F2]">
                          {rel.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {/* Bottom Dynamic Related Grid (100% isArticlePublished-Filtered) */}
        {related.length > 0 && (
          <section className="wrap mt-16 border-t border-[#DFE4EE] pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-spec text-xs font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                  Continue Exploring {clusterMeta?.shortName || article.cluster}
                </span>
                <h2 className="font-editorial mt-1 text-3xl text-[#0C1328] sm:text-4xl">
                  More Archival Guides &amp; Model Comparisons
                </h2>
              </div>
              <Link href={`/${article.cluster}/`} className="btn-outline-ink !py-2.5 !text-xs">
                Browse Full Cluster →
              </Link>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 6).map((rel) => (
                <ArticleCard key={rel.slug} article={rel} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
