import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy explaining data handling, cookies, Google AdSense, Amazon Associates links, and live chat usage on ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="wrap py-12 sm:py-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
        <article className="mt-6 max-w-3xl space-y-5 text-sm leading-relaxed text-[#283244]">
          <h1 className="font-editorial text-4xl text-[#0C1328] sm:text-5xl">Privacy Policy</h1>
          <p className="font-spec text-xs text-[#4B5565]">Last Updated: December 16, 2026 · {SITE_DOMAIN}</p>
          <p>
            <strong>{OWNER_NAME}</strong>, domiciled in <strong>{OWNER_LOCATION}</strong> (contact:{" "}
            <a href={`mailto:${OWNER_EMAIL}`} className="text-[#0D33F2] underline">{OWNER_EMAIL}</a>), owns and operates <strong>{SITE_DOMAIN}</strong>. This Privacy Policy describes what limited information is processed when you browse our website, use our interactive Card Sleeve Planner, or chat with our Sleeve Advisor.
          </p>
          <h2 className="font-editorial pt-2 text-2xl text-[#0C1328]">1. Calculator &amp; Browsing Data</h2>
          <p>
            All calculations inside our Card Sleeve, Pack &amp; Cost Planner run locally inside your browser. We do not require account registration, payment credentials, or personal profiles to browse guides or use the planner.
          </p>
          <h2 className="font-editorial pt-2 text-2xl text-[#0C1328]">2. Live Sleeve Advisor Chat</h2>
          <p>
            When you voluntarily submit a question in the live Sleeve Advisor widget, your anonymous browser visitor ID, current page URL, and chat messages are stored securely in our Supabase database solely to answer your product-sizing question and monitor support quality. Do not share sensitive personal or financial data inside the chat box.
          </p>
          <h2 className="font-editorial pt-2 text-2xl text-[#0C1328]">3. Google AdSense &amp; Third-Party Cookies</h2>
          <p>
            We use Google AdSense Auto Ads (publisher <code className="font-spec">ca-pub-1070738569472471</code>) to serve relevant ads. Google and its partners may use cookies or device identifiers to display ads based on prior visits. You may manage or opt out of personalized advertising at{" "}
            <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" className="text-[#0D33F2] underline">
              Google Ads Settings
            </a>
            .
          </p>
          <h2 className="font-editorial pt-2 text-2xl text-[#0C1328]">4. Amazon Associates Outbound Links</h2>
          <p>
            Clicking an outbound Amazon link redirects you to Amazon.com or Amazon.es under Amazon&apos;s own Privacy Notice. We detect browser timezone/locale strictly client-side to route European visitors to Amazon.es and US/Americas visitors to Amazon.com.
          </p>
          <h2 className="font-editorial pt-2 text-2xl text-[#0C1328]">5. Your Rights &amp; Contact</h2>
          <p>
            You may request deletion of any chat log associated with your inquiry or ask privacy questions at any time by emailing{" "}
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
