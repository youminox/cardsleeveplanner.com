import Link from "next/link";
import type { ArticleCardDTO } from "@/lib/articles";
import { getClusterBySlug } from "@/lib/site";

export default function ArticleCard({
  article,
  dark = false,
}: {
  article: ArticleCardDTO;
  dark?: boolean;
}) {
  const clusterMeta = getClusterBySlug(article.cluster);
  const href = `/${article.cluster}/${article.slug}/`;
  const hasPhoto = Boolean(article.requiresImage && article.imagePath);

  if (dark && hasPhoto && article.imagePath) {
    return (
      <Link
        href={href}
        className="group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0D1426] text-white no-underline transition duration-300 hover:-translate-y-1.5 hover:border-[#1B43FF]/70 hover:shadow-[0_24px_50px_-20px_rgba(13,51,242,0.55)]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0F1D]">
          <img
            src={article.imagePath}
            alt={article.imageAlt || article.title}
            width={960}
            height={600}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
          />
          <span className="absolute left-3 top-3 rounded-full bg-[#070B16]/85 px-2.5 py-1 font-spec text-[0.65rem] font-semibold uppercase tracking-wider text-[#8EA6FF] backdrop-blur-md">
            {clusterMeta?.shortName || article.cluster}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <p className="font-spec text-[0.68rem] uppercase tracking-wider text-white/55">
            {article.specHighlight}
          </p>
          <h3 className="mt-2 text-lg font-bold leading-snug text-white transition group-hover:text-[#8EA6FF]">
            {article.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/68">
            {article.excerpt}
          </p>
          <span className="mt-auto pt-4 font-spec text-xs font-semibold text-[#6B8BFF]">
            Compare Models &amp; Specs →
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="editorial-card spot group flex flex-col justify-between p-5 text-[#0C1328] no-underline sm:p-6"
    >
      <div>
        {hasPhoto && article.imagePath && (
          <div className="mb-4 aspect-[16/10] overflow-hidden rounded-xl bg-[#F4F6FA]">
            <img
              src={article.imagePath}
              alt={article.imageAlt || article.title}
              width={960}
              height={600}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex rounded-full px-2.5 py-0.5 font-spec text-[0.66rem] font-semibold uppercase tracking-wider ${
              article.type === "transactional"
                ? "bg-[#0D33F2]/10 text-[#0D33F2]"
                : "bg-[#0C1328]/8 text-[#0C1328]"
            }`}
          >
            {article.type === "transactional" ? "Model Comparison" : "Archival Guide"}
          </span>
          <span className="font-spec text-[0.68rem] text-[#4B5565]">
            {article.readTimeMinutes} min read
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold leading-snug text-[#0C1328] transition group-hover:text-[#0D33F2]">
          {article.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#4B5565]">
          {article.excerpt}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#DFE4EE] pt-3.5 text-xs">
        <span className="font-spec text-[#4B5565]">{article.releaseAt}</span>
        <span className="font-semibold text-[#0D33F2]">
          {article.type === "transactional" ? "Compare Models →" : "Read Guide →"}
        </span>
      </div>
    </Link>
  );
}
