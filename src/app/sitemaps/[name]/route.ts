import { CLUSTERS, getClusterBySlug, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";
import { getLatestClusterReleaseDate, getPublishedByCluster } from "@/lib/articles";

export const revalidate = 86400;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ name: string }> }
) {
  const { name } = await context.params;
  const cleanName = name.replace(/\.xml$/, "");

  const urls: { loc: string; lastmod: string; priority: string }[] = [];

  if (cleanName === "core") {
    const corePaths = [
      { path: "/", lastmod: LAUNCH_DATE_ISO, priority: "1.0" },
      { path: "/calculator/", lastmod: LAUNCH_DATE_ISO, priority: "0.95" },
      { path: "/about/", lastmod: LAUNCH_DATE_ISO, priority: "0.6" },
      { path: "/carlos-eden-lingan-borja/", lastmod: LAUNCH_DATE_ISO, priority: "0.7" },
      { path: "/affiliate-disclosure/", lastmod: LAUNCH_DATE_ISO, priority: "0.4" },
      { path: "/privacy-policy/", lastmod: LAUNCH_DATE_ISO, priority: "0.4" },
      { path: "/terms-of-service/", lastmod: LAUNCH_DATE_ISO, priority: "0.4" },
      { path: "/legal-notice/", lastmod: LAUNCH_DATE_ISO, priority: "0.4" },
      { path: "/contact/", lastmod: LAUNCH_DATE_ISO, priority: "0.5" },
    ];
    for (const item of corePaths) {
      urls.push({
        loc: `${SITE_URL}${item.path}`,
        lastmod: item.lastmod,
        priority: item.priority,
      });
    }
    for (const c of CLUSTERS) {
      urls.push({
        loc: `${SITE_URL}/${c.slug}/`,
        lastmod: getLatestClusterReleaseDate(c.slug),
        priority: "0.85",
      });
    }
  } else {
    const cluster = getClusterBySlug(cleanName);
    if (!cluster) {
      return new Response("Not Found", { status: 404 });
    }
    // Strictly includes ONLY articles where isArticlePublished(a) === true, using deterministic releaseAt
    const activeArticles = getPublishedByCluster(cluster.slug);
    for (const a of activeArticles) {
      urls.push({
        loc: `${SITE_URL}/${a.cluster}/${a.slug}/`,
        lastmod: a.releaseAt,
        priority: a.type === "transactional" ? "0.85" : "0.75",
      });
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
