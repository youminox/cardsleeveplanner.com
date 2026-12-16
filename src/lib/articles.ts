import "server-only";
import fs from "node:fs";
import path from "node:path";

export type ArticleType = "transactional" | "informational";
export type SeoStatus = "indexed" | "vault";

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
  };
}

export interface ArticleTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface TransactionalProduct {
  name: string;
  brand: string;
  badge: string;
  dimensionsOrCapacity: string;
  thicknessOrMaterial: string;
  packCount: string;
  priceTier: string;
  bestFor: string;
  summary: string;
  rivalComparison: string;
  pros: string[];
  cons: string[];
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleData {
  id: number;
  type: ArticleType;
  cluster: string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  title: string;
  metaDescription: string;
  seoStatus: SeoStatus;
  releaseAt: string;
  publishedAt: string;
  updatedAt: string;
  wordCount: number;
  readTimeMinutes: number;
  requiresImage: boolean;
  imagePath: string | null;
  imageAlt: string | null;
  specHighlight: string;
  directAnswer: string;
  keyTakeaways: string[];
  sections: ArticleSection[];
  comparisonTable: ArticleTable;
  products?: TransactionalProduct[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ArticleFaq[];
  relatedClusterSlugs: string[];
  amazonBrandsModels: string[];
}

export interface ArticleCardDTO {
  id: number;
  type: ArticleType;
  cluster: string;
  slug: string;
  title: string;
  excerpt: string;
  releaseAt: string;
  readTimeMinutes: number;
  requiresImage: boolean;
  imagePath: string | null;
  imageAlt: string | null;
  specHighlight: string;
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");
const PUBLIC_DIR = path.join(process.cwd(), "public");

let rawCache: ArticleData[] | null = null;
let slugMapCache: Map<string, ArticleData> | null = null;

export function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Evaluates dynamically per ISR cycle (revalidate = 86400) whether an article is
 * currently published & indexable:
 * - Day-1 "indexed" articles are always published.
 * - Scheduled "vault" articles unlock automatically once todayIso >= releaseAt
 *   (unless paused via VAULT_DRIP_DISABLED="true" or VAULT_PAUSE_UNTIL="YYYY-MM-DD").
 */
export function isArticlePublished(
  article: Pick<ArticleData, "seoStatus" | "releaseAt">,
  todayIso: string = getTodayIso()
): boolean {
  const status = article.seoStatus ?? "indexed";
  if (status === "indexed") return true;
  if (status !== "vault" || !article.releaseAt) return false;
  if (process.env.VAULT_DRIP_DISABLED === "true") return false;
  const pauseUntil = (process.env.VAULT_PAUSE_UNTIL || "").trim();
  if (pauseUntil && todayIso < pauseUntil) return false;
  return todayIso >= article.releaseAt;
}

function loadRawArticles(): ArticleData[] {
  if (rawCache && process.env.NODE_ENV === "production") {
    return rawCache;
  }
  if (!fs.existsSync(ARTICLES_DIR)) {
    rawCache = [];
    slugMapCache = new Map();
    return rawCache;
  }

  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
  const list: ArticleData[] = [];
  for (const file of files) {
    try {
      const parsed = JSON.parse(
        fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8")
      ) as ArticleData;
      // Enforce honest date synchronization with releaseAt
      if (parsed.releaseAt) {
        parsed.publishedAt = parsed.releaseAt;
        parsed.updatedAt = parsed.releaseAt;
      }
      list.push(parsed);
    } catch {
      // Skip malformed JSON
    }
  }
  list.sort((a, b) => a.id - b.id);
  rawCache = list;
  slugMapCache = new Map(list.map((a) => [a.slug, a]));
  return list;
}

export function getAllRenderableArticles(): ArticleData[] {
  return loadRawArticles();
}

export function getPublishedArticles(
  todayIso: string = getTodayIso()
): ArticleData[] {
  return loadRawArticles().filter((a) => isArticlePublished(a, todayIso));
}

export function getArticleBySlug(slug: string): ArticleData | undefined {
  loadRawArticles();
  return slugMapCache?.get(slug);
}

export function getPublishedByCluster(
  clusterSlug: string,
  todayIso: string = getTodayIso()
): ArticleData[] {
  return getPublishedArticles(todayIso).filter(
    (a) => a.cluster === clusterSlug
  );
}

export function toArticleCardDTO(a: ArticleData): ArticleCardDTO {
  const rawExcerpt = a.directAnswer || a.metaDescription || "";
  const excerpt =
    rawExcerpt.length > 138
      ? `${rawExcerpt.slice(0, 135).trimEnd()}…`
      : rawExcerpt;
  return {
    id: a.id,
    type: a.type,
    cluster: a.cluster,
    slug: a.slug,
    title: a.title,
    excerpt,
    releaseAt: a.releaseAt,
    readTimeMinutes: a.readTimeMinutes || 6,
    requiresImage: Boolean(a.requiresImage && a.imagePath),
    imagePath: a.requiresImage ? a.imagePath : null,
    imageAlt: a.requiresImage ? a.imageAlt : null,
    specHighlight: a.specHighlight || a.primaryKeyword,
  };
}

/**
 * Strictly returns ONLY active transactional articles that have a real generated
 * .webp image on disk (requiresImage === true). Never returns placeholders.
 */
export function getFeaturedHomePhotoArticles(
  todayIso: string = getTodayIso()
): ArticleCardDTO[] {
  return getPublishedArticles(todayIso)
    .filter((a) => {
      if (a.type !== "transactional" || !a.requiresImage || !a.imagePath) {
        return false;
      }
      const diskPath = path.join(PUBLIC_DIR, a.imagePath.replace(/^\/+/, ""));
      return fs.existsSync(diskPath);
    })
    .map(toArticleCardDTO);
}

/**
 * Dynamically returns currently published related articles (0 links to future vault URLs).
 */
export function getRelatedPublishedArticles(
  article: ArticleData,
  limit = 6,
  todayIso: string = getTodayIso()
): ArticleCardDTO[] {
  const published = getPublishedArticles(todayIso);
  const bySlug = new Map(published.map((p) => [p.slug, p]));
  const picked: ArticleData[] = [];
  const seen = new Set<string>([article.slug]);

  for (const relSlug of article.relatedClusterSlugs || []) {
    const found = bySlug.get(relSlug);
    if (found && !seen.has(found.slug)) {
      picked.push(found);
      seen.add(found.slug);
    }
    if (picked.length >= limit) break;
  }

  if (picked.length < limit) {
    const sameCluster = published.filter(
      (a) => a.cluster === article.cluster && !seen.has(a.slug)
    );
    if (sameCluster.length > 0) {
      const start = (article.id * 5) % sameCluster.length;
      for (let i = 0; i < sameCluster.length && picked.length < limit; i++) {
        const candidate = sameCluster[(start + i) % sameCluster.length];
        if (!seen.has(candidate.slug)) {
          picked.push(candidate);
          seen.add(candidate.slug);
        }
      }
    }
  }

  return picked.slice(0, limit).map(toArticleCardDTO);
}

export function getLatestClusterReleaseDate(
  clusterSlug: string,
  todayIso: string = getTodayIso()
): string {
  const items = getPublishedByCluster(clusterSlug, todayIso);
  if (items.length === 0) return "2026-12-16";
  let latest = items[0].releaseAt;
  for (const item of items) {
    if (item.releaseAt > latest) latest = item.releaseAt;
  }
  return latest;
}
