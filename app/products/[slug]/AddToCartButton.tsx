"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product } from "../../data/products";
import { formatPrice } from "../../data/products";
import { useCart } from "../../components/CartProvider";
import { applyAdminProduct, type AdminStoredProduct } from "../../data/adminProducts";

export function AddToCartButton({
  product,
  isInStock,
}: {
  product: Product;
  isInStock: boolean;
}) {
  const { addItem } = useCart();
  const [liveProduct, setLiveProduct] = useState(product);
  useEffect(() => {
    queueMicrotask(async () => {
      try {
        const response = await fetch(`/api/products/${encodeURIComponent(product.id)}`);
        if (!response.ok) return;
        const savedProduct = await response.json() as AdminStoredProduct;
        if (savedProduct) setLiveProduct(applyAdminProduct(product, savedProduct));
      } catch {
        // Keep the catalogue product when database data is unavailable.
      }
    });
  }, [product]);
  const [selectedVariantId, setSelectedVariantId] = useState(
    liveProduct.variants?.[liveProduct.variants.length - 1]?.id,
  );
  const selectedVariant = useMemo(
    () =>
      liveProduct.variants?.find((variant) => variant.id === selectedVariantId) ??
      liveProduct.variants?.[0],
    [liveProduct.variants, selectedVariantId],
  );

  return (
    <div className="mt-7">
      {liveProduct.variants && liveProduct.variants.length > 0 && (
        <div>
          <p className="text-sm font-black uppercase tracking-[0.08em] text-[#D86F00]">
            Choose Option
          </p>
          <div className="mt-3 grid gap-3">
            {liveProduct.variants.map((variant) => {
              const isSelected = variant.id === selectedVariantId;

              return (
                <div
                  key={variant.id}
                  className={`rounded-[1rem] border-2 p-4 transition-transform hover:-translate-y-0.5 ${
                    isSelected
                      ? "border-[#F6A11A] bg-[#FFF7D6] shadow-[0_6px_0_rgba(246,161,26,0.12)]"
                      : "border-[#F2BC22]/45 bg-[#FFF9E8]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    aria-pressed={isSelected}
                    className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22]"
                  >
                    <span>
                      <span className="block text-lg font-black">
                        {variant.name}
                      </span>
                      <span className="mt-1 block text-xl font-black text-[#D86F00]">
                        RM {formatPrice(variant.price)}
                      </span>
                    </span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                        isSelected
                          ? "border-[#F6A11A] bg-[#F6A11A]"
                          : "border-[#5A2E0E]/35 bg-white/60"
                      }`}
                      aria-hidden="true"
                    >
                      {isSelected && (
                        <span className="h-2.5 w-2.5 rounded-full bg-white" />
                      )}
                    </span>
                  </button>

                  {variant.description && (
                    <details className="group mt-3 rounded-[0.85rem] bg-white/45 px-3 py-2">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-black text-[#5A2E0E]/72 marker:hidden [&::-webkit-details-marker]:hidden">
                        View option details
                        <span className="text-xl leading-none transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-2 text-sm font-semibold leading-6 text-[#5A2E0E]/70">
                        {variant.description}
                      </p>
                    </details>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        disabled={!isInStock}
        onClick={() => addItem(product, selectedVariant)}
        className={`mt-6 inline-flex min-h-12 w-fit items-center justify-center rounded-full px-7 py-3 text-base font-black transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22] ${
          isInStock
            ? "bg-[#F6A11A] text-white shadow-[0_7px_0_rgba(246,161,26,0.18)] hover:-translate-y-0.5 hover:bg-[#EA8A00]"
            : "cursor-not-allowed bg-[#5A2E0E]/14 text-[#5A2E0E]/50"
        }`}
      >
        {isInStock ? "Add to Cart" : "Sold Out"}
      </button>
    </div>
  );
}
