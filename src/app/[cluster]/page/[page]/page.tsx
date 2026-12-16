import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";
import { getClusterBySlug, SITE_URL } from "@/lib/site";
import { getPublishedByCluster, toArticleCardDTO } from "@/lib/articles";

export const revalidate = 86400;
const PAGE_SIZE = 24;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster, page } = await params;
  const meta = getClusterBySlug(cluster);
  const pageNum = Number(page);
  if (!meta || !Number.isInteger(pageNum) || pageNum < 2) return {};
  return {
    title: `${meta.name} — Page ${pageNum}`,
    description: `${meta.description} (Page ${pageNum})`,
    alternates: { canonical: `${SITE_URL}/${meta.slug}/page/${pageNum}/` },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster, page } = await params;
  const meta = getClusterBySlug(cluster);
  const pageNum = Number(page);
  if (!meta || !Number.isInteger(pageNum) || pageNum < 2) notFound();

  const published = getPublishedByCluster(meta.slug).map(toArticleCardDTO);
  const totalPages = Math.max(1, Math.ceil(published.length / PAGE_SIZE));
  if (pageNum > totalPages) notFound();

  const start = (pageNum - 1) * PAGE_SIZE;
  const pageItems = published.slice(start, start + PAGE_SIZE);

  return (
    <>
      <Header />
      <main className="wrap py-12 sm:py-16">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: meta.name, href: `/${meta.slug}/` },
            { label: `Page ${pageNum}` },
          ]}
        />
        <h1 className="font-editorial mt-5 text-4xl text-[#0C1328] sm:text-5xl">
          {meta.name} — Page {pageNum}
        </h1>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>

        <nav
          aria-label="Cluster pagination"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          <Link
            href={`/${meta.slug}/`}
            className="rounded-full border border-[#DFE4EE] bg-white px-4 py-2 font-spec text-xs font-bold text-[#0C1328] hover:border-[#0D33F2]"
          >
            Page 1
          </Link>
          {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) =>
            p === pageNum ? (
              <span
                key={p}
                className="rounded-full bg-[#0D33F2] px-4 py-2 font-spec text-xs font-bold text-white"
              >
                Page {p}
              </span>
            ) : (
              <Link
                key={p}
                href={`/${meta.slug}/page/${p}/`}
                className="rounded-full border border-[#DFE4EE] bg-white px-4 py-2 font-spec text-xs font-bold text-[#0C1328] hover:border-[#0D33F2]"
              >
                Page {p}
              </Link>
            )
          )}
        </nav>
      </main>
      <Footer />
    </>
  );
}
