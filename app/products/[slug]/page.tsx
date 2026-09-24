"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Footer } from "../../components/Footer";
import { Navbar } from "../../components/Navbar";
import {
  formatProductPrice,
  type Product,
} from "../../data/products";
import {
  applyAdminProduct,
  slugifyProductName,
  type AdminStoredProduct,
} from "../../data/adminProducts";
import { AddToCartButton } from "./AddToCartButton";
import { ProductGallery } from "./ProductGallery";
import { ProductReviews } from "./ProductReviews";

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | undefined>();

  useEffect(() => {
    queueMicrotask(async () => {
      try {
        const response = await fetch("/api/products");
        if (!response.ok) return;
        const savedProducts = await response.json() as AdminStoredProduct[];
        const savedProduct = savedProducts.find((item) => (item.slug || slugifyProductName(item.name || item.id)) === slug);
        if (savedProduct) {
          setProduct(applyAdminProduct(undefined, savedProduct));
        }
      } catch {
        // Keep product detail empty when database data is unavailable.
      }
    });
  }, [slug]);

  if (!product) {
    return (
      <main className="min-h-screen overflow-x-hidden bg-[#FFF7D6] text-[#5A2E0E]">
        <Navbar />
        <section className="px-5 py-20 text-center sm:px-8 lg:px-10">
          <div className="mx-auto max-w-xl rounded-[1.5rem] bg-[#FFF9E8] p-8 shadow-[0_18px_45px_rgba(90,46,14,0.1)] ring-1 ring-[#F2BC22]/35">
            <h1 className="text-3xl font-black">Product not found</h1>
            <p className="mt-3 text-base font-semibold text-[#5A2E0E]/72">
              This product is not available yet.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#F2BC22] px-6 py-3 text-base font-black text-[#5A2E0E]"
            >
              Back to Products
            </Link>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  const isInStock = product.stockStatus === "in-stock";

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FFF7D6] text-[#5A2E0E]">
      <Navbar />

      <section className="bg-[#FFF7D6] px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
        <div className="mx-auto max-w-[1280px]">
          <Link
            href="/products"
            className="mb-6 inline-flex rounded-full bg-[#FFF9E8] px-5 py-2 text-sm font-black text-[#5A2E0E]/78 shadow-[0_8px_20px_rgba(90,46,14,0.07)] transition-colors hover:text-[#B94B00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22]"
          >
            Back to Products
          </Link>

          <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] lg:gap-10">
            <ProductGallery
              productName={product.name}
              productImage={product.image}
              media={product.media}
            />

            <div className="min-w-0 rounded-[1.5rem] bg-[#FFF9E8] p-5 shadow-[0_18px_45px_rgba(90,46,14,0.1)] ring-1 ring-[#F2BC22]/35 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-black uppercase text-[#5A2E0E]/60">
                  {product.code}
                </p>
                <span
                  className={`inline-flex shrink-0 rounded-full px-3 py-1 text-sm font-black text-[#5A2E0E] ${
                    isInStock ? "bg-[#C9CE6A]" : "bg-[#F2A17F]"
                  }`}
                >
                  {isInStock ? "In Stock" : "Sold Out"}
                </span>
              </div>
              <h1 className="mt-3 max-w-3xl break-words font-sans text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
                {product.name}
              </h1>
              <p className="mt-6 text-3xl font-black text-[#D86F00]">
                {formatProductPrice(product)}
              </p>

              <AddToCartButton product={product} isInStock={isInStock} />

              <div className="mt-8 divide-y divide-[#5A2E0E]/12 border-y border-[#5A2E0E]/12">
                {product.description && (
                  <details className="group py-5" open>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-black marker:hidden [&::-webkit-details-marker]:hidden">
                      Product Description
                      <span className="text-3xl leading-none transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <div className="mt-4 space-y-4">
                      {product.description.map((paragraph, index) => (
                        <p
                          key={`description-${index}`}
                          className="break-words text-base font-semibold leading-7 text-[#5A2E0E]/76"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </details>
                )}

                <details className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-black marker:hidden [&::-webkit-details-marker]:hidden">
                    Product Specifications
                    <span className="text-3xl leading-none transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-[#FFF0A6]/75 p-4">
                      <dt className="text-sm font-black text-[#5A2E0E]/60">
                        Suitable Age
                      </dt>
                      <dd className="mt-1 text-base font-black">
                        {product.suitableAge ?? "Please contact Eva for advice"}
                      </dd>
                    </div>
                    <div className="rounded-2xl bg-[#FFF0A6]/75 p-4">
                      <dt className="text-sm font-black text-[#5A2E0E]/60">
                        Language
                      </dt>
                      <dd className="mt-1 text-base font-black">
                        {product.language ?? "Please contact Eva for details"}
                      </dd>
                    </div>
                  </dl>
                </details>

                {product.included && (
                  <details className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-black marker:hidden [&::-webkit-details-marker]:hidden">
                      What Is Included
                      <span className="text-3xl leading-none transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <div className="mt-4 space-y-5">
                      {product.included.map((group, groupIndex) => (
                        <div key={`${group.title ?? "included"}-${groupIndex}`}>
                          {group.title && (
                            <h3 className="text-lg font-black">
                              {group.title}
                            </h3>
                          )}
                          <ul className="mt-3 space-y-3">
                            {group.items.map((item, itemIndex) => (
                              <li
                                key={`${item}-${itemIndex}`}
                                className="flex gap-3 text-base font-semibold leading-7 text-[#5A2E0E]/76"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-3 w-3 shrink-0 rounded-full bg-[#F6A11A]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </details>
                )}
              </div>

            </div>
          </div>

          <ProductReviews
            productId={product.id}
            productOptions={
              product.variants?.map((variant) => variant.name) ?? [
                product.name,
              ]
            }
            initialReviews={product.reviews ?? []}
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}
