import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import OpenChatButton from "@/components/OpenChatButton";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact CardSleevePlanner",
  description: `Reach the ${SITE_DOMAIN} editorial team for game card-count updates, sizing questions, or legal inquiries.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="wrap py-12 sm:py-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
        <div className="mt-6 max-w-3xl space-y-6">
          <h1 className="font-editorial text-4xl text-[#0C1328] sm:text-5xl">
            Contact <span className="italic text-[#0D33F2]">CardSleevePlanner.</span>
          </h1>
          <p className="text-base leading-relaxed text-[#4B5565]">
            Want us to add a new Kickstarter board game or revised edition card count to our interactive Sleeve Planner, report a broken millimeter spec, or reach the site owner? Use the direct contact channels below.
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="editorial-card p-6">
              <p className="font-spec text-xs font-bold uppercase tracking-[0.14em] text-[#0D33F2]">
                Direct Editorial &amp; Legal Email
              </p>
              <p className="mt-3 text-lg font-bold text-[#0C1328]">{OWNER_EMAIL}</p>
              <p className="mt-1.5 text-xs text-[#4B5565]">
                Published by {OWNER_NAME} · {OWNER_LOCATION} · {SITE_DOMAIN}
              </p>
              <a
                href={`mailto:${OWNER_EMAIL}`}
                className="btn-cobalt mt-5 !px-5 !py-2.5 !text-xs"
              >
                Send Email →
              </a>
            </div>
            <div className="editorial-card p-6">
              <p className="font-spec text-xs font-bold uppercase tracking-[0.14em] text-[#0D33F2]">
                Instant Sleeve Sizing Help
              </p>
              <p className="mt-3 text-lg font-bold text-[#0C1328]">Live Sleeve Advisor Chat</p>
              <p className="mt-1.5 text-xs text-[#4B5565]">
                Ask about any TCG deck, thick sports relic, or board game expansion fit right now in English.
              </p>
              <OpenChatButton
                label="Open Live Advisor →"
                className="btn-outline-ink mt-5 !px-5 !py-2.5 !text-xs"
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
