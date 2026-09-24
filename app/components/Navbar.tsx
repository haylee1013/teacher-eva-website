"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CartDrawer } from "./CartDrawer";
import { useCart } from "./CartProvider";
import logo from "./logo.png";

const navigationItems = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-[#5A2E0E]/10 bg-[#F3D35C]/95 backdrop-blur">
        <nav
          className="mx-auto flex min-w-0 max-w-7xl items-center justify-between gap-2 px-3 py-4 sm:gap-5 sm:px-8 sm:py-5 lg:px-10"
          aria-label="Main navigation"
        >
        <Link
          href="/"
          className="group inline-flex min-w-0 shrink items-center gap-2 font-[family-name:var(--font-brand)] leading-none text-[#5A2E0E] sm:gap-3"
          aria-label="Teacher Eva Official Store home"
        >
          <span className="relative flex h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[#FFF7D6] shadow-[4px_4px_0_#5A2E0E] transition-transform group-hover:-translate-y-0.5 sm:h-14 sm:w-14">
            <Image
              src={logo}
              alt=""
              className="h-full w-full object-contain"
              priority
            />
          </span>
          <span className="flex flex-col">
            <span className="truncate text-xl font-black drop-shadow-[2px_2px_0_#F2A17F] sm:text-3xl">
              Teacher Eva
            </span>
            <span className="hidden text-xs font-black uppercase leading-tight text-[#5A2E0E]/75 sm:block">
              Official Store
            </span>
          </span>
        </Link>

        <div
          className="absolute hidden items-center gap-10 md:flex"
          style={{ left: "50%", transform: "translateX(-50%)" }}
        >
          {navigationItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={
                item.href === "/products" && pathname.startsWith("/products")
                  ? "page"
                  : item.href === "/about" && pathname === "/about"
                    ? "page"
                  : item.href === "/contact" && pathname === "/contact"
                    ? "page"
                  : item.href === "/" && pathname === "/"
                    ? "page"
                    : undefined
              }
              className={`rounded-full px-3 py-2 text-lg font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF7B67] ${
                (item.href === "/products" && pathname.startsWith("/products")) ||
                (item.href === "/about" && pathname === "/about") ||
                (item.href === "/contact" && pathname === "/contact") ||
                (item.href === "/" && pathname === "/")
                  ? "text-[#EA6F00] drop-shadow-[0_2px_8px_rgba(255,249,232,0.9)] underline decoration-[#FFF9E8] decoration-4 underline-offset-8"
                  : "text-[#5A2E0E] hover:text-[#EF7B67]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EFE2A4] text-[#5A2E0E] shadow-sm transition-colors hover:bg-[#F3D35C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF7B67]"
            aria-label={`Open shopping cart with ${totalItems} items`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.2"
            >
              <circle cx="9" cy="20" r="1.6" />
              <circle cx="18" cy="20" r="1.6" />
              <path d="M3 4h2.2l2.1 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H7" />
            </svg>
            <span className="absolute -right-1 -top-1 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#EF7B67] px-1.5 text-sm font-black text-white">
              {totalItems}
            </span>
          </button>

          <details className="group relative md:hidden">
            <summary
              className="inline-flex h-12 w-12 cursor-pointer list-none items-center justify-center rounded-full bg-[#C9CE6A] text-[#5A2E0E] shadow-sm transition-colors marker:hidden hover:bg-[#F3D35C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF7B67] [&::-webkit-details-marker]:hidden"
              aria-label="Toggle mobile menu"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-7 w-7 group-open:hidden"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2.4"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="hidden h-7 w-7 group-open:block"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2.4"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </summary>
            <div className="absolute right-0 mt-4 w-[min(82vw,18rem)] rounded-[1.5rem] border border-[#5A2E0E]/10 bg-[#F3D35C] p-4 shadow-[0_18px_45px_rgba(90,46,14,0.16)]">
              <div className="flex flex-col gap-2">
                {navigationItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={
                      item.href === "/products" && pathname.startsWith("/products")
                        ? "page"
                        : item.href === "/about" && pathname === "/about"
                          ? "page"
                        : item.href === "/contact" && pathname === "/contact"
                          ? "page"
                        : item.href === "/" && pathname === "/"
                          ? "page"
                          : undefined
                    }
                    className={`rounded-2xl px-4 py-3 text-lg font-black transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF7B67] ${
                      (item.href === "/products" && pathname.startsWith("/products")) ||
                      (item.href === "/about" && pathname === "/about") ||
                      (item.href === "/contact" && pathname === "/contact") ||
                      (item.href === "/" && pathname === "/")
                        ? "text-[#EA6F00] drop-shadow-[0_2px_8px_rgba(255,249,232,0.9)] underline decoration-[#FFF9E8] decoration-4 underline-offset-8"
                        : "text-[#5A2E0E] hover:bg-[#EFE2A4]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </details>
        </div>
        </nav>
      </header>
      <CartDrawer />
    </>
  );
}
