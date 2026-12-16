import Link from "next/link";
import { SITE_URL } from "@/lib/site";

export interface Crumb {
  label: string;
  href?: string;
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function Breadcrumbs({
  items,
  dark = false,
}: {
  items: Crumb[];
  dark?: boolean;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      ...(item.href
        ? { item: item.href.startsWith("http") ? item.href : `${SITE_URL}${item.href}` }
        : {}),
    })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <nav
        aria-label="Breadcrumb"
        className={`flex flex-wrap items-center gap-2 text-xs font-medium ${
          dark ? "text-white/65" : "text-[#4B5565]"
        }`}
      >
        {items.map((item, idx) => (
          <span key={item.label} className="inline-flex items-center gap-2">
            {idx > 0 && <span aria-hidden="true">/</span>}
            {item.href && idx < items.length - 1 ? (
              <Link
                href={item.href}
                className="underline decoration-current/30 underline-offset-2 transition hover:text-[#0D33F2]"
              >
                {item.label}
              </Link>
            ) : (
              <span className={dark ? "text-white" : "text-[#0C1328]"}>{item.label}</span>
            )}
          </span>
        ))}
      </nav>
    </>
  );
}
