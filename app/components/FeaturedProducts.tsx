"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { formatLowestProductPrice, type Product } from "../data/products";
import { applyAdminProduct, type AdminStoredProduct } from "../data/adminProducts";

export function FeaturedProducts() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    queueMicrotask(async () => {
      try {
        const response = await fetch("/api/products");
        if (!response.ok) return;
        const savedProducts = await response.json() as AdminStoredProduct[];
        if (savedProducts.length > 0) {
          const uniqueSaved = Array.from(new Map(savedProducts.map((s) => [s.id, s])).values());
          const storefrontProducts = uniqueSaved.map((saved) => applyAdminProduct(undefined, saved));
          const selectedProducts = storefrontProducts
            .filter((product) => typeof product.featuredPosition === "number")
            .sort((firstProduct, secondProduct) => (firstProduct.featuredPosition ?? 0) - (secondProduct.featuredPosition ?? 0));

          setFeaturedProducts((selectedProducts.length > 0 ? selectedProducts : storefrontProducts).slice(0, 3));
        }
      } catch {
        // Keep this section empty when database data is unavailable.
      }
    });
  }, []);

  if (featuredProducts.length === 0) return null;

  return (
    <section
      id="products"
      className="px-5 pt-16 pb-6 text-[#5A2E0E] sm:px-8 sm:pt-20 sm:pb-8 lg:px-10"
      style={{ background: "linear-gradient(180deg, #FFF0A6 0%, #FFF0A6 18%, #FFF2B8 52%, #FFF7D6 78%, #FFF0A6 100%)" }}
      aria-labelledby="featured-products-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="featured-products-heading"
            className="text-4xl font-black leading-tight sm:text-5xl"
          >
            Featured Products
          </h2>
          <p className="mt-4 text-lg font-semibold leading-8 text-[#5A2E0E]/80">
            A small peek at playful learning favourites for curious young minds.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
          {featuredProducts.map((product) => {
            const isInStock = product.stockStatus === "in-stock";

            return (
              <article
                key={product.id}
                className="flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white/75 shadow-[0_18px_45px_rgba(90,46,14,0.12)] ring-1 ring-[#5A2E0E]/10"
              >
                <div className="bg-[#F3D35C] p-4">
                  <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[1.25rem] border-2 border-dashed border-[#5A2E0E]/25 bg-[#FFF7D6] text-center">
                    {product.image ? <Image src={product.image} alt={product.name} fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 33vw, 100vw" unoptimized className="object-contain p-3" /> : <div>
                      <span className="mx-auto mb-4 block h-14 w-14 rounded-2xl bg-white shadow-[8px_8px_0_rgba(90,46,14,0.16)]" />
                      <p className="text-xl font-black leading-tight">
                        Product Image
                      </p>
                    </div>}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div>
                    <h3 className="text-2xl font-black leading-tight">
                      {product.name}
                    </h3>
                    <span
                      className={`mt-3 inline-flex rounded-full px-3 py-1 text-sm font-black text-[#5A2E0E] ${
                        isInStock ? "bg-[#C9CE6A]" : "bg-[#F2A17F]"
                      }`}
                    >
                      {isInStock ? "In Stock" : "Sold Out"}
                    </span>
                  </div>
                  <p className="mt-5 text-2xl font-black">
                    {formatLowestProductPrice(product)}
                  </p>
                  <Link
                    href={`/products/${product.slug}`}
                    className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#F2BC22] px-6 py-3 text-base font-black text-[#5A2E0E] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22]"
                    aria-label={`View product details for ${product.name}`}
                  >
                    View Product
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/products"
            className="inline-flex min-h-14 items-center justify-center rounded-full border-2 border-[#5A2E0E] bg-[#FFF7D6] px-8 py-4 text-lg font-black text-[#5A2E0E] transition-colors hover:bg-[#EFE2A4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22]"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
