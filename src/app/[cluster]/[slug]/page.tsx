import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import {
  getAllRenderableArticles,
  getArticleBySlug,
  getRelatedPublishedArticles,
  isArticlePublished,
} from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
  return getAllRenderableArticles().map((a) => ({
    cluster: a.cluster,
    slug: a.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}): Promise<Metadata> {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.cluster !== cluster) return {};

  const published = isArticlePublished(article);
  const canonicalUrl = `${SITE_URL}/${article.cluster}/${article.slug}/`;
  const hasRealPhoto = Boolean(article.requiresImage && article.imagePath);

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical: canonicalUrl },
    // CRITICAL VAULT RULE: Before releaseAt, emit noindex, follow; on/after releaseAt, index, follow
    robots: published
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: article.title,
      description: article.metaDescription,
      publishedTime: article.releaseAt,
      modifiedTime: article.releaseAt,
      ...(hasRealPhoto && article.imagePath
        ? {
            images: [
              {
                url: `${SITE_URL}${article.imagePath}`,
                width: 960,
                height: 600,
                alt: article.imageAlt || article.title,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}) {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.cluster !== cluster) notFound();

  const published = isArticlePublished(article);
  const related = getRelatedPublishedArticles(article, 6);

  return (
    <ArticleLayout
      article={article}
      related={related}
      isPublished={published}
    />
  );
}
