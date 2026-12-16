import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import CardSleevePlannerTool from "@/components/CardSleevePlannerTool";
import ProtectionLayerComparator from "@/components/ProtectionLayerComparator";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Interactive Card Sleeve Size, Pack Count & Cost Calculator (75+ Games)",
  description:
    "Select your TCG or board game, edition, and expansions to calculate exact millimeter sleeve dimensions, required packs, deck stack height, and estimated Amazon cost.",
  alternates: { canonical: `${SITE_URL}/calculator/` },
};

export default function CalculatorPage() {
  return (
    <>
      <Header />
      <main className="wrap py-12 sm:py-16">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Interactive Sleeve & Cost Calculator" },
          ]}
        />
        <div className="mt-6">
          <CardSleevePlannerTool />
        </div>
        <div className="mt-14">
          <ProtectionLayerComparator />
        </div>
      </main>
      <Footer />
    </>
  );
}
