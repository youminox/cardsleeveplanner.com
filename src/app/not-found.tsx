import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="wrap py-28 text-center">
        <span className="archival-tape">404 · SLEEVE SPEC NOT FOUND</span>
        <h1 className="font-editorial mt-6 text-5xl text-[#0C1328] sm:text-6xl">
          This card slot is <span className="italic text-[#0D33F2]">empty.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base text-[#4B5565]">
          The sizing guide or hardware comparison you requested has moved or does not exist. Jump back into our interactive Card Sleeve Planner or browse all six archival categories.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/#planner" className="btn-cobalt">
            Open Sleeve Calculator →
          </Link>
          <Link href="/" className="btn-outline-ink">
            Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
