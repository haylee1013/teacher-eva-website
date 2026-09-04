"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { formatLowestProductPrice, type Product } from "../data/products";
import { applyAdminProduct, type AdminStoredProduct } from "../data/adminProducts";

type ProductCatalogueProps = {
  products: Product[];
};

export function ProductCatalogue({ products }: ProductCatalogueProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [categorySearch, setCategorySearch] = useState("");
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [visibleProducts, setVisibleProducts] = useState(() => products.slice(0, 2));

  useEffect(() => {
    queueMicrotask(async () => {
      try {
        const response = await fetch("/api/products");
        if (!response.ok) return;
        const savedProducts = await response.json() as AdminStoredProduct[];
        if (savedProducts.length > 0) {
          const uniqueSaved = Array.from(new Map(savedProducts.map((s) => [s.id, s])).values());
          setVisibleProducts(uniqueSaved.map((saved) => applyAdminProduct(products.find((product) => product.id === saved.id), saved)));
        }
      } catch {
        // Keep catalogue defaults when database data is unavailable.
      }
    });
  }, [products]);

  const categories = useMemo(
    () => [
      "All Categories",
      ...Array.from(new Set(visibleProducts.map((product) => product.category))).sort(
        (firstCategory, secondCategory) =>
          firstCategory.localeCompare(secondCategory),
      ),
    ],
    [visibleProducts],
  );

  const visibleCategories = useMemo(() => {
    const normalizedSearch = categorySearch.trim().toLowerCase();

    if (normalizedSearch.length === 0) {
      return categories;
    }

    return categories.filter((category) =>
      category.toLowerCase().includes(normalizedSearch),
    );
  }, [categories, categorySearch]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return visibleProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === "All Categories" ||
        product.category === selectedCategory;
      const matchesSearch =
        normalizedSearch.length === 0 ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.code.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [visibleProducts, searchTerm, selectedCategory]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All Categories");
    setCategorySearch("");
    setIsCategoryOpen(false);
  };

  return (
    <div className="mt-8">
      <div className="rounded-[1.5rem] border border-[#5A2E0E]/10 bg-[#FFF7D6]/80 p-4 shadow-[0_12px_30px_rgba(90,46,14,0.08)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="relative w-full lg:flex-[1_1_70%]">
            <label htmlFor="product-search" className="sr-only">
              Search by product name or code
            </label>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 fill-none stroke-[#5A2E0E]/50 stroke-2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16.5 16.5 4 4" />
            </svg>
            <input
              id="product-search"
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by product name or code..."
              className="min-h-12 w-full rounded-full border border-[#5A2E0E]/15 bg-white/80 py-3 pl-12 pr-12 text-base font-semibold text-[#5A2E0E] outline-none transition-colors placeholder:text-[#5A2E0E]/45 focus:border-[#F2BC22] focus:ring-4 focus:ring-[#F2BC22]/22"
            />
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#5A2E0E]/45 transition-colors hover:bg-[#EFE2A4] hover:text-[#5A2E0E]/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2BC22]"
              aria-label="Clear product search"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-none stroke-current stroke-2"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div
            className="relative w-full lg:flex-[0_0_18rem]"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setIsCategoryOpen(false);
              }
            }}
          >
            <button
              type="button"
              className="flex min-h-12 w-full items-center justify-between gap-3 rounded-full border border-[#5A2E0E]/15 bg-white/80 px-5 py-3 text-left text-base font-black text-[#5A2E0E] transition-colors hover:border-[#C9CE6A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22]"
              aria-haspopup="listbox"
              aria-expanded={isCategoryOpen}
              onClick={() => setIsCategoryOpen((isOpen) => !isOpen)}
            >
              <span className="truncate">{selectedCategory}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className={`h-5 w-5 shrink-0 fill-none stroke-current stroke-[2.5] transition-transform ${
                  isCategoryOpen ? "rotate-180" : ""
                }`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {isCategoryOpen && (
              <div className="absolute right-0 z-30 mt-2 w-full overflow-hidden rounded-[1.25rem] border border-[#5A2E0E]/12 bg-[#FFF7D6] p-3 shadow-[0_18px_36px_rgba(90,46,14,0.14)]">
                <label htmlFor="category-search" className="sr-only">
                  Search categories
                </label>
                <input
                  id="category-search"
                  type="search"
                  value={categorySearch}
                  onChange={(event) => setCategorySearch(event.target.value)}
                  placeholder="Search categories..."
                  className="min-h-10 w-full rounded-full border border-[#5A2E0E]/12 bg-white/80 px-4 text-sm font-semibold text-[#5A2E0E] outline-none placeholder:text-[#5A2E0E]/45 focus:border-[#F2BC22] focus:ring-4 focus:ring-[#F2BC22]/18"
                />

                <div
                  className="mt-2 max-h-56 overflow-y-auto py-1"
                  role="listbox"
                  aria-label="Product categories"
                >
                  {visibleCategories.length > 0 ? (
                    visibleCategories.map((category) => (
                      <button
                        key={category}
                        type="button"
                        role="option"
                        aria-selected={selectedCategory === category}
                        onClick={() => {
                          setSelectedCategory(category);
                          setCategorySearch("");
                          setIsCategoryOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-full px-4 py-2 text-left text-sm font-black transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2BC22] ${
                          selectedCategory === category
                            ? "bg-[#F2BC22] text-[#5A2E0E]"
                            : "text-[#5A2E0E]/78 hover:bg-[#C9CE6A]/35"
                        }`}
                      >
                        <span>{category}</span>
                        {selectedCategory === category && (
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            className="h-4 w-4 fill-none stroke-current stroke-[3]"
                          >
                            <path d="m5 12 4 4L19 6" />
                          </svg>
                        )}
                      </button>
                    ))
                  ) : (
                    <p className="px-4 py-3 text-sm font-bold text-[#5A2E0E]/65">
                      No categories found.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm font-black text-[#5A2E0E]/70">
        Showing {filteredProducts.length}{" "}
        {filteredProducts.length === 1 ? "product" : "products"}
      </p>

      {filteredProducts.length > 0 ? (
        <div className="mt-6 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group flex h-full rounded-[1.75rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22]"
              aria-label={`View product details for ${product.name}`}
            >
              <article className="flex h-full w-full flex-col overflow-hidden rounded-[1.75rem] border border-[#5A2E0E]/10 bg-white/75 shadow-[0_14px_34px_rgba(90,46,14,0.1)] transition-[box-shadow,transform] group-hover:-translate-y-1 group-hover:shadow-[0_20px_42px_rgba(90,46,14,0.14)]">
                <div className="bg-[#F3D35C] p-5">
                  <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[1.25rem] bg-[#FFF7D6] p-6 text-center">
                    <span
                      className={`absolute right-3 top-3 z-10 rounded-full px-3 py-1 text-xs font-black text-[#5A2E0E] ${
                        product.stockStatus === "in-stock"
                          ? "bg-[#C9CE6A]"
                          : "bg-[#F2A17F]"
                      }`}
                    >
                      {product.stockStatus === "in-stock" ? "In Stock" : "Sold Out"}
                    </span>
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-contain p-5"
                        unoptimized
                      />
                    ) : (
                      <div>
                        <span className="mx-auto mb-4 block h-14 w-14 rounded-2xl bg-white shadow-[8px_8px_0_rgba(90,46,14,0.16)]" />
                        <p className="text-xl font-black leading-tight">
                          Product Image
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm font-black text-[#5A2E0E]/58">
                    {product.code}
                  </p>
                  <h2 className="mt-2 text-2xl font-black leading-tight">
                    {product.name}
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.suitableAge && (
                      <span className="rounded-full bg-[#FFF0A6] px-3 py-1 text-xs font-black text-[#5A2E0E]/78">
                        {product.suitableAge}
                      </span>
                    )}
                    {product.language && (
                      <span className="rounded-full bg-[#FFE36E]/75 px-3 py-1 text-xs font-black text-[#5A2E0E]/78">
                        {product.language}
                      </span>
                    )}
                  </div>
                  <div className="mt-auto pt-6">
                    <p className="text-xl font-black leading-tight">
                      {formatLowestProductPrice(product)}
                    </p>
                    <span className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#F2BC22] px-6 py-3 text-base font-black text-[#5A2E0E] transition-colors group-hover:bg-[#F2BC22]">
                      View Product
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-[1.5rem] border border-[#5A2E0E]/10 bg-white/65 px-6 py-10 text-center">
          <p className="text-2xl font-black">No products found.</p>
          <p className="mt-2 text-base font-semibold text-[#5A2E0E]/72">
            Try a different product name, code or category.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#F2BC22] px-6 py-2 text-sm font-black text-[#5A2E0E] transition-colors hover:bg-[#F2BC22] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22]"
          >
            Clear Search and Filters
          </button>
        </div>
      )}
    </div>
  );
}
