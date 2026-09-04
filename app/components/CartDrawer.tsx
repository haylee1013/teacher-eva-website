"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "../data/products";
import { useCart } from "./CartProvider";

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();

  return (
    <div
      className={`fixed inset-0 z-40 transition ${
        isCartOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!isCartOpen}
    >
      <button
        type="button"
        aria-label="Close cart"
        onClick={closeCart}
        className={`absolute inset-0 bg-[#5A2E0E]/32 transition-opacity ${
          isCartOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        className={`absolute right-0 top-0 flex h-full w-[min(92vw,28rem)] flex-col overflow-hidden bg-[#FFF9E8] text-[#5A2E0E] shadow-[-18px_0_45px_rgba(90,46,14,0.18)] transition-transform duration-300 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Shopping cart"
      >
        <div className="border-b border-[#F6A11A]/25 bg-[#FFF0A6] px-6 py-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.08em] text-[#B94B00]">
                Mini Cart
              </p>
              <h2 className="font-[family-name:var(--font-fredoka)] text-3xl font-black">
                {totalItems} {totalItems === 1 ? "Item" : "Items"}
              </h2>
            </div>
            <button
              type="button"
              onClick={closeCart}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF9E8] text-[#5A2E0E] shadow-[0_5px_0_rgba(90,46,14,0.1)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6A11A]"
              aria-label="Close cart"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-6 w-6 fill-none stroke-current stroke-[2.6]"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length > 0 ? (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.cartId}
                  className="rounded-[1.25rem] border border-[#F6A11A]/25 bg-white/72 p-4 shadow-[0_10px_22px_rgba(121,91,24,0.07)]"
                >
                  <div className="flex gap-4">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeCart}
                      className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#FFE36E]/75 text-center"
                    >
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-contain p-2"
                        />
                      ) : (
                        <span className="h-8 w-8 rounded-xl bg-[#F6A11A] shadow-[5px_5px_0_rgba(90,46,14,0.14)]" />
                      )}
                    </Link>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-black text-[#5A2E0E]/55">
                        {item.code}
                      </p>
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={closeCart}
                        className="mt-1 block text-lg font-black leading-tight hover:text-[#B94B00]"
                      >
                        {item.name}
                      </Link>
                      {item.selectedOption && (
                        <p className="mt-1 text-sm font-black text-[#B94B00]">
                          {item.selectedOption}
                        </p>
                      )}
                      <p className="mt-1 text-base font-black">
                        RM {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="flex items-center rounded-full border border-[#F6A11A]/35 bg-[#FFF7D6] p-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.cartId, item.quantity - 1)
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full font-black hover:bg-[#FFE36E]"
                        aria-label={`Decrease quantity for ${item.name}`}
                      >
                        -
                      </button>
                      <span className="min-w-9 text-center text-sm font-black">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.cartId, item.quantity + 1)
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full font-black hover:bg-[#FFE36E]"
                        aria-label={`Increase quantity for ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.cartId)}
                      className="text-sm font-black text-[#B94B00] hover:text-[#EA6F00]"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex min-h-[22rem] flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-[#F6A11A]/45 bg-[#FFF7D6]/65 p-6 text-center">
              <span className="h-16 w-16 rounded-2xl bg-[#FFE36E] shadow-[8px_8px_0_rgba(90,46,14,0.12)]" />
              <h3 className="mt-5 text-2xl font-black">Your cart is empty</h3>
              <p className="mt-2 text-base font-semibold leading-7 text-[#5A2E0E]/72">
                Add a learning pack and it will appear here first.
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-[#F6A11A]/25 bg-[#FFF0A6] px-6 py-5">
          <div className="flex items-center justify-between text-lg font-black">
            <span>Subtotal</span>
            <span>RM {formatPrice(subtotal)}</span>
          </div>
          <Link
            href="/cart"
            onClick={closeCart}
            className="mt-4 inline-flex min-h-13 w-full items-center justify-center rounded-full bg-[#F6A11A] px-6 py-3 text-base font-black text-white shadow-[0_7px_0_rgba(90,46,14,0.1)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6A11A]"
          >
            View Full Cart
          </Link>
        </div>
      </aside>
    </div>
  );
}
