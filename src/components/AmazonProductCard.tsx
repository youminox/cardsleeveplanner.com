import type { AmazonCatalogProduct } from "@/lib/amazon";
import AmazonButton from "@/components/AmazonButton";

export default function AmazonProductCard({
  product,
  compact = false,
}: {
  product: AmazonCatalogProduct;
  compact?: boolean;
}) {
  return (
    <div className="editorial-card spot flex flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-[#0D33F2]/10 px-3 py-1 font-spec text-[0.68rem] font-semibold uppercase tracking-wider text-[#0D33F2]">
            {product.badge}
          </span>
          <span className="font-spec text-xs font-semibold text-[#4B5565]">
            {product.specs}
          </span>
        </div>

        <h3 className="mt-3.5 text-lg font-bold leading-snug text-[#0C1328]">
          {product.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#4B5565]">
          {product.subtitle}
        </p>

        {!compact && (
          <ul className="mt-3.5 space-y-1.5 text-sm text-[#0C1328]/85">
            {product.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <span className="mt-1 text-xs font-bold text-[#0D33F2]" aria-hidden="true">
                  ✓
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#DFE4EE] pt-4">
        <div>
          <span className="block font-spec text-[0.66rem] uppercase tracking-wider text-[#4B5565]">
            Typical Amazon Retail
          </span>
          <span className="text-base font-extrabold text-[#0C1328]">
            ~${product.estPriceUsd.toFixed(2)} USD
          </span>
        </div>
        <AmazonButton
          queryUS={product.queryUS}
          queryES={product.queryES}
          asinUS={product.asinUS}
          asinES={product.asinES}
          label={product.ctaLabel}
          className="btn-cobalt !px-4 !py-2.5 !text-xs"
        />
      </div>
    </div>
  );
}
