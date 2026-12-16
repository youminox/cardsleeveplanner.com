import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates and FTC affiliate disclosure statement for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <>
      <Header />
      <main className="wrap py-12 sm:py-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Amazon Affiliate Disclosure" }]} />
        <article className="mt-6 max-w-3xl space-y-5 text-sm leading-relaxed text-[#283244]">
          <h1 className="font-editorial text-4xl text-[#0C1328] sm:text-5xl">
            Amazon Affiliate Disclosure
          </h1>
          <p className="font-spec text-xs text-[#4B5565]">Effective Date: December 16, 2026 · {SITE_DOMAIN}</p>
          <div className="rounded-2xl border-l-4 border-[#0D33F2] bg-white p-5 font-medium text-[#0C1328]">
            As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
          </div>
          <p>
            {SITE_DOMAIN} participates in the Amazon Services LLC Associates Program (United States — tracking ID <code className="font-spec">charlielingan-20</code>) and the Amazon EU Associates Programme (Spain — tracking ID <code className="font-spec">charlielingan-21</code>), affiliate advertising programs designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com and Amazon.es.
          </p>
          <p>
            When you click an Amazon product link or calculator purchase button on {SITE_DOMAIN} and complete a qualifying order, we may earn a small referral commission at zero additional cost to you. Product prices, pack counts, and availability shown on our site are estimates verified at publication time and are always subject to Amazon&apos;s live listing price at checkout.
          </p>
          <p>
            Affiliate relationships never influence our millimeter fit recommendations, micron thickness ratings, or model rankings. We highlight pros and drawbacks candidly across Ultra PRO, Dragon Shield, Ultimate Guard, Gamegenic, Vault X, Sleeve Kings, KMC, BCW, and competing brands.
          </p>
          <p>
            This website is owned and operated by <strong>{OWNER_NAME}</strong>, domiciled in <strong>{OWNER_LOCATION}</strong>. Questions regarding our affiliate policy can be sent to{" "}
            <a href={`mailto:${OWNER_EMAIL}`} className="font-semibold text-[#0D33F2] underline">
              {OWNER_EMAIL}
            </a>
            .
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
