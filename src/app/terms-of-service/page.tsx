import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing use of ${SITE_DOMAIN}, its interactive card sleeve calculator, and product comparison content.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <>
      <Header />
      <main className="wrap py-12 sm:py-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]} />
        <article className="mt-6 max-w-3xl space-y-5 text-sm leading-relaxed text-[#283244]">
          <h1 className="font-editorial text-4xl text-[#0C1328] sm:text-5xl">Terms of Service</h1>
          <p className="font-spec text-xs text-[#4B5565]">Effective Date: December 16, 2026 · {SITE_DOMAIN}</p>
          <p>
            By accessing or using <strong>{SITE_DOMAIN}</strong>, owned and operated by <strong>{OWNER_NAME}</strong> (domiciled in <strong>{OWNER_LOCATION}</strong>, email <a href={`mailto:${OWNER_EMAIL}`} className="text-[#0D33F2] underline">{OWNER_EMAIL}</a>), you agree to these Terms of Service.
          </p>
          <h2 className="font-editorial pt-2 text-2xl text-[#0C1328]">1. Informational &amp; Planning Accuracy</h2>
          <p>
            Card dimensions, expansion card counts, pack calculations, and estimated Amazon USD prices on {SITE_DOMAIN} are provided for informational planning purposes. Board game publishers occasionally alter card sizes between print runs or regional editions; always verify your physical cards with a ruler before opening bulk sleeve cartons.
          </p>
          <h2 className="font-editorial pt-2 text-2xl text-[#0C1328]">2. Third-Party Purchases &amp; Trademarks</h2>
          <p>
            {SITE_DOMAIN} does not manufacture, stock, or ship physical products. All purchases made via affiliate links occur directly on Amazon.com or Amazon.es under Amazon&apos;s terms of sale. Magic: The Gathering, Pokémon, Yu-Gi-Oh!, Catan, Dragon Shield, Ultra PRO, Gamegenic, Ultimate Guard, Vault X, BCW, and all other game and brand names are trademarks of their respective owners and are referenced strictly for compatibility and independent review.
          </p>
          <h2 className="font-editorial pt-2 text-2xl text-[#0C1328]">3. Intellectual Property</h2>
          <p>
            All original text, interactive planner software, comparison tables, and custom photography published on {SITE_DOMAIN} belong to {OWNER_NAME} and may not be scraped, republished, or commercially redistributed without prior written consent.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
