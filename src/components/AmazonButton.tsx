"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonSearchUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  queryUS: string;
  queryES?: string;
  asinUS?: string;
  asinES?: string;
  label?: string;
  className?: string;
}

export default function AmazonButton({
  queryUS,
  queryES,
  asinUS,
  asinES,
  label = "Check Price on Amazon",
  className = "btn-cobalt !px-5 !py-2.5 !text-sm",
}: AmazonButtonProps) {
  // Default SSR region is strictly US (charlielingan-20)
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href =
    region === "ES" && asinES
      ? `https://www.amazon.es/dp/${asinES}?tag=charlielingan-21`
      : region === "US" && asinUS
        ? `https://www.amazon.com/dp/${asinUS}?tag=charlielingan-20`
        : buildAmazonSearchUrl(queryUS, queryES, region);

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={className}
    >
      <span>{label}</span>
      <span className="font-spec text-[0.7rem] opacity-80">
        {region === "ES" ? "amazon.es ↗" : "amazon.com ↗"}
      </span>
    </a>
  );
}
