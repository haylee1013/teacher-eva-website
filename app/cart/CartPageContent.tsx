"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";
import { useCart } from "../components/CartProvider";
import { formatPrice } from "../data/products";

export function CartPageContent() {
  const { items, totalItems, subtotal, updateQuantity, removeItem, clearCart } =
    useCart();
  const [checkoutStep, setCheckoutStep] = useState<"review" | "details">(
    "review",
  );
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Online transfer");
  const [orderNote, setOrderNote] = useState("");

  const shippingFee = subtotal >= 100 ? 0 : 8;
  const tax = 0;
  const orderTotal = subtotal + shippingFee + tax;
  const formatMoney = (amount: number) => `RM ${formatPrice(amount)}`;
  const cartLines = items
    .map((item, index) => {
      const optionLine = item.selectedOption
        ? `   Option: ${item.selectedOption}\n`
        : "";

      return `${index + 1}. ${item.name}\n${optionLine}   Qty: ${
        item.quantity
      }\n   Amount: ${formatMoney(item.price * item.quantity)}`;
    })
    .join("\n");

  const handleSendOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = encodeURIComponent(
      [
        "Hi Teacher Eva, I would like to place an order.",
        "",
        "ORDER ITEMS",
        cartLines,
        "",
        "ORDER SUMMARY",
        `Subtotal: ${formatMoney(subtotal)}`,
        `Shipping: ${formatMoney(shippingFee)}`,
        `Tax: ${formatMoney(tax)}`,
        `Total: ${formatMoney(orderTotal)}`,
        "",
        "CUSTOMER DETAILS",
        `Name: ${customerName}`,
        `Phone: ${customerPhone}`,
        `Address: ${deliveryAddress}`,
        `Payment method: ${paymentMethod}`,
        `Note: ${orderNote || "-"}`,
      ].join("\n"),
    );

    window.open(`https://wa.me/60187644117?text=${message}`, "_blank");
  };

  return (
    <section className="bg-[#FFF0A6] px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-[family-name:var(--font-fredoka)] text-5xl font-black leading-tight text-[#5A2E0E] sm:text-6xl">
            Your Cart
          </h1>
          <p className="mt-4 text-lg font-semibold leading-8 text-[#5A2E0E]/74">
            Review your learning materials before sending your order to Eva.
          </p>
        </div>

        {items.length > 0 ? (
          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_24rem]">
            <div className="rounded-[1.5rem] bg-[#FFF9E8] p-4 shadow-[0_18px_45px_rgba(90,46,14,0.1)] ring-1 ring-[#F6A11A]/25 sm:p-6">
              {checkoutStep === "details" && (
                <button
                  type="button"
                  onClick={() => setCheckoutStep("review")}
                  className="mb-5 inline-flex min-h-10 items-center justify-center rounded-full border border-[#5A2E0E]/25 bg-white/70 px-5 py-2 text-sm font-black text-[#5A2E0E] transition-colors hover:border-[#F6A11A]"
                >
                  Back to Cart
                </button>
              )}

              {checkoutStep === "review" ? (
                <CartItemList
                  canEdit
                  items={items}
                  updateQuantity={updateQuantity}
                  removeItem={removeItem}
                />
              ) : (
                <form onSubmit={handleSendOrder}>
                  <h2 className="text-3xl font-black">Delivery Details</h2>
                  <p className="mt-2 text-base font-semibold leading-7 text-[#5A2E0E]/68">
                    Fill in your details so Eva can confirm payment and delivery
                    through WhatsApp.
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-black text-[#5A2E0E]/70">
                      Name
                      <input
                        required
                        value={customerName}
                        onChange={(event) => setCustomerName(event.target.value)}
                        className="mt-2 min-h-12 w-full rounded-2xl border border-[#F6A11A]/35 bg-white/85 px-4 text-base font-semibold outline-none focus:border-[#F6A11A] focus:ring-4 focus:ring-[#F6A11A]/15"
                        placeholder="Your name"
                      />
                    </label>
                    <label className="block text-sm font-black text-[#5A2E0E]/70">
                      Phone number
                      <input
                        required
                        value={customerPhone}
                        onChange={(event) =>
                          setCustomerPhone(event.target.value)
                        }
                        className="mt-2 min-h-12 w-full rounded-2xl border border-[#F6A11A]/35 bg-white/85 px-4 text-base font-semibold outline-none focus:border-[#F6A11A] focus:ring-4 focus:ring-[#F6A11A]/15"
                        placeholder="Your phone number"
                      />
                    </label>
                  </div>

                  <label className="mt-4 block text-sm font-black text-[#5A2E0E]/70">
                    Delivery address
                    <textarea
                      required
                      value={deliveryAddress}
                      onChange={(event) => setDeliveryAddress(event.target.value)}
                      className="mt-2 min-h-32 w-full resize-none rounded-2xl border border-[#F6A11A]/35 bg-white/85 px-4 py-3 text-base font-semibold outline-none focus:border-[#F6A11A] focus:ring-4 focus:ring-[#F6A11A]/15"
                      placeholder="Full delivery address"
                    />
                  </label>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-black text-[#5A2E0E]/70">
                      Payment method
                      <select
                        value={paymentMethod}
                        onChange={(event) =>
                          setPaymentMethod(event.target.value)
                        }
                        className="mt-2 min-h-12 w-full rounded-2xl border border-[#F6A11A]/35 bg-white/85 px-4 text-base font-black outline-none focus:border-[#F6A11A] focus:ring-4 focus:ring-[#F6A11A]/15"
                      >
                        <option>Online transfer</option>
                        <option>Touch &apos;n Go eWallet</option>
                        <option>Cash on delivery</option>
                        <option>Confirm with Eva</option>
                      </select>
                    </label>
                    <label className="block text-sm font-black text-[#5A2E0E]/70">
                      Order note
                      <input
                        value={orderNote}
                        onChange={(event) => setOrderNote(event.target.value)}
                        className="mt-2 min-h-12 w-full rounded-2xl border border-[#F6A11A]/35 bg-white/85 px-4 text-base font-semibold outline-none focus:border-[#F6A11A] focus:ring-4 focus:ring-[#F6A11A]/15"
                        placeholder="Any message for Eva"
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="mt-7 inline-flex min-h-13 w-full items-center justify-center rounded-full bg-[#21C866] px-6 py-3 text-base font-black text-white shadow-[0_7px_0_rgba(90,46,14,0.1)] transition-transform hover:-translate-y-0.5 sm:w-fit"
                  >
                    Send Order on WhatsApp
                  </button>
                </form>
              )}
            </div>

            <aside className="h-fit rounded-[1.5rem] bg-[#FFF9E8] p-6 shadow-[0_18px_45px_rgba(90,46,14,0.1)] ring-1 ring-[#F6A11A]/25 lg:sticky lg:top-32">
              <h2 className="text-2xl font-black">Order Summary</h2>

              {checkoutStep === "details" && (
                <div className="mt-5 max-h-72 space-y-3 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div
                      key={item.cartId}
                      className="flex gap-3 rounded-2xl bg-white/70 p-3"
                    >
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#FFE36E]/75">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt=""
                            fill
                            sizes="56px"
                            className="object-contain p-1"
                          />
                        ) : (
                          <span className="absolute inset-3 rounded-lg bg-[#F6A11A]" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-black">
                          {item.name}
                        </p>
                        <p className="text-xs font-bold text-[#5A2E0E]/60">
                          {item.selectedOption ?? item.code} x{item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-5 space-y-3 border-b border-[#F6A11A]/25 pb-5 text-base font-bold text-[#5A2E0E]/72">
                <div className="flex justify-between">
                  <span>Items</span>
                  <span>{totalItems}</span>
                </div>
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>RM {formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping fee</span>
                  <span>
                    {shippingFee === 0 ? "Free" : `RM ${formatPrice(shippingFee)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>RM {formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between pt-2 text-xl font-black text-[#5A2E0E]">
                  <span>Total</span>
                  <span>RM {formatPrice(orderTotal)}</span>
                </div>
              </div>

              {checkoutStep === "review" ? (
                <>
                  <p className="mt-5 rounded-2xl bg-[#FFF0A6]/75 p-4 text-sm font-bold leading-6 text-[#5A2E0E]/72">
                    Payment is not collected on this website. After confirming,
                    your order will be sent to Teacher Eva through WhatsApp for
                    payment and delivery confirmation.
                  </p>
                  <button
                    type="button"
                    onClick={() => setCheckoutStep("details")}
                    className="mt-5 inline-flex min-h-13 w-full items-center justify-center rounded-full bg-[#F6A11A] px-6 py-3 text-base font-black text-white shadow-[0_7px_0_rgba(90,46,14,0.1)] transition-transform hover:-translate-y-0.5"
                  >
                    Confirm Order
                  </button>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-[#5A2E0E] bg-[#FFF9E8] px-6 py-3 text-base font-black text-[#5A2E0E]"
                  >
                    Clear Cart
                  </button>
                </>
              ) : (
                <p className="mt-5 rounded-2xl bg-[#FFF0A6]/75 p-4 text-sm font-bold leading-6 text-[#5A2E0E]/72">
                  This summary stays here while you fill in your details.
                </p>
              )}
            </aside>
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-xl rounded-[1.5rem] bg-[#FFF9E8] p-8 text-center shadow-[0_18px_45px_rgba(90,46,14,0.1)] ring-1 ring-[#F6A11A]/25">
            <span className="mx-auto block h-20 w-20 rounded-[1.3rem] bg-[#FFE36E] shadow-[8px_8px_0_rgba(90,46,14,0.12)]" />
            <h2 className="mt-6 text-3xl font-black">Your cart is empty</h2>
            <p className="mt-3 text-base font-semibold leading-7 text-[#5A2E0E]/72">
              Choose a product and tap Add to Cart to see it here.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#F6A11A] px-7 py-3 text-base font-black text-white shadow-[0_7px_0_rgba(90,46,14,0.1)]"
            >
              Browse Products
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

function CartItemList({
  canEdit,
  items,
  updateQuantity,
  removeItem,
}: {
  canEdit: boolean;
  items: ReturnType<typeof useCart>["items"];
  updateQuantity: ReturnType<typeof useCart>["updateQuantity"];
  removeItem: ReturnType<typeof useCart>["removeItem"];
}) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li
          key={item.cartId}
          className="grid gap-4 rounded-[1.25rem] border border-[#F6A11A]/25 bg-white/72 p-4 sm:grid-cols-[6rem_1fr_auto] sm:items-center"
        >
          <Link
            href={`/products/${item.slug}`}
            className="relative flex aspect-square w-24 items-center justify-center overflow-hidden rounded-2xl bg-[#FFE36E]/75"
          >
            {item.image ? (
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="96px"
                className="object-contain p-2"
              />
            ) : (
              <span className="h-10 w-10 rounded-xl bg-[#F6A11A] shadow-[5px_5px_0_rgba(90,46,14,0.14)]" />
            )}
          </Link>
          <div>
            <p className="text-sm font-black text-[#5A2E0E]/55">
              {item.code}
            </p>
            <h2 className="mt-1 text-2xl font-black leading-tight">
              {item.name}
            </h2>
            {item.selectedOption && (
              <p className="mt-2 text-base font-black text-[#B94B00]">
                {item.selectedOption}
              </p>
            )}
            <p className="mt-2 text-lg font-black">
              RM {formatPrice(item.price)}
            </p>
          </div>
          {canEdit && (
            <div className="flex flex-wrap items-center gap-3 sm:justify-end">
              <div className="flex items-center rounded-full border border-[#F6A11A]/35 bg-[#FFF7D6] p-1">
                <button
                  type="button"
                  onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full font-black hover:bg-[#FFE36E]"
                  aria-label={`Decrease quantity for ${item.name}`}
                >
                  -
                </button>
                <span className="min-w-10 text-center text-base font-black">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full font-black hover:bg-[#FFE36E]"
                  aria-label={`Increase quantity for ${item.name}`}
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() => removeItem(item.cartId)}
                className="rounded-full px-3 py-2 text-sm font-black text-[#B94B00] hover:bg-[#FFF0A6]"
              >
                Remove
              </button>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
