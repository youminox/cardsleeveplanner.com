import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CLUSTERS, getClusterBySlug, SITE_URL } from "@/lib/site";
import { getPublishedByCluster, toArticleCardDTO } from "@/lib/articles";
import { matchAmazonProductsForArticle } from "@/lib/amazon";

export const revalidate = 86400;
const PAGE_SIZE = 24;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = getClusterBySlug(cluster);
  if (!meta) return {};
  return {
    title: `${meta.name} — Verified Specs, Reviews & Sizing Guides`,
    description: meta.description,
    alternates: { canonical: `${SITE_URL}/${meta.slug}/` },
  };
}

export default async function ClusterHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = getClusterBySlug(cluster);
  if (!meta) notFound();

  const published = getPublishedByCluster(meta.slug).map(toArticleCardDTO);
  const totalPages = Math.max(1, Math.ceil(published.length / PAGE_SIZE));
  const pageItems = published.slice(0, PAGE_SIZE);
  const clusterGear = matchAmazonProductsForArticle(meta.slug, [], meta.name, 3);

  return (
    <>
      <Header />
      <main className="pb-16">
        <section className="border-b border-[#DFE4EE] bg-white py-12 sm:py-16">
          <div className="wrap">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: meta.name },
              ]}
            />
            <div className="mt-6 max-w-3xl">
              <span className="font-spec text-xs font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
                {meta.eyebrow} · {meta.specBadge}
              </span>
              <h1 className="font-editorial mt-3 text-4xl text-[#0C1328] sm:text-6xl">
                {meta.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4B5565]">
                {meta.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link href="/#planner" className="btn-cobalt !px-5 !py-2.5 !text-xs">
                  Open Interactive Sleeve Planner →
                </Link>
                <span className="font-spec rounded-full border border-[#DFE4EE] bg-[#F4F6FA] px-3.5 py-2 text-xs font-semibold text-[#0C1328]">
                  {published.length} Active Guides &amp; Reviews
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap mt-12">
          {pageItems.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {pageItems.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-[#DFE4EE] bg-white p-8 text-sm text-[#4B5565]">
              Guides for this cluster are being compiled. Check back shortly or use our interactive calculator above.
            </p>
          )}

          {/* Clean Crawlable HTML Pagination (Max 24 cards/page) */}
          {totalPages > 1 && (
            <nav
              aria-label="Cluster pagination"
              className="mt-10 flex flex-wrap items-center justify-center gap-2"
            >
              <span className="rounded-full bg-[#0D33F2] px-4 py-2 font-spec text-xs font-bold text-white">
                Page 1
              </span>
              {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) => (
                <Link
                  key={p}
                  href={`/${meta.slug}/page/${p}/`}
                  className="rounded-full border border-[#DFE4EE] bg-white px-4 py-2 font-spec text-xs font-bold text-[#0C1328] transition hover:border-[#0D33F2] hover:text-[#0D33F2]"
                >
                  Page {p}
                </Link>
              ))}
            </nav>
          )}
        </section>

        {/* Contextual Cluster Amazon Hardware */}
        <section className="wrap mt-16 border-t border-[#DFE4EE] pt-12">
          <span className="font-spec text-xs font-bold uppercase tracking-[0.16em] text-[#0D33F2]">
            Top Amazon Picks in {meta.shortName}
          </span>
          <h2 className="font-editorial mt-2 text-3xl text-[#0C1328]">
            Recommended Models for This Category
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {clusterGear.map((prod) => (
              <AmazonProductCard key={prod.id} product={prod} compact />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
