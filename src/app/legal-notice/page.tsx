import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: `Official website ownership and legal identification notice for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <>
      <Header />
      <main className="wrap py-12 sm:py-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Legal Notice" }]} />
        <article className="mt-6 max-w-3xl space-y-5 text-sm leading-relaxed text-[#283244]">
          <h1 className="font-editorial text-4xl text-[#0C1328] sm:text-5xl">Legal Notice</h1>
          <div className="rounded-2xl border border-[#DFE4EE] bg-white p-6 space-y-2">
            <p><strong>Website Domain:</strong> {SITE_DOMAIN} ({SITE_URL})</p>
            <p><strong>Owner &amp; Publisher:</strong> {OWNER_NAME}</p>
            <p><strong>Domicile:</strong> {OWNER_LOCATION}</p>
            <p>
              <strong>Official Email:</strong>{" "}
              <a href={`mailto:${OWNER_EMAIL}`} className="font-semibold text-[#0D33F2] underline">
                {OWNER_EMAIL}
              </a>
            </p>
          </div>
          <p>
            {SITE_DOMAIN} is an independent informational and product-comparison editorial publication focused on trading card games, board game sleeve sizing, and archival collection storage. It is not affiliated with, endorsed by, or sponsored by Wizards of the Coast, The Pokémon Company, Konami, Catan Studio, Arcane Tinmen, Ultra PRO, Asmodee/Gamegenic, or Ultimate Guard.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
