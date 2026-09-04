"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import type { Product } from "../../data/products";

type ProductReview = NonNullable<Product["reviews"]>[number];

type StoredReview = ProductReview & {
  id: string;
};

type ProductReviewsProps = {
  productId: string;
  productOptions: string[];
  initialReviews: ProductReview[];
};

function getRelativeDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Just now";
  }

  const days = Math.max(
    0,
    Math.round((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24)),
  );

  if (days === 0) {
    return "Today";
  }

  if (days < 30) {
    return `${days} day${days === 1 ? "" : "s"} ago`;
  }

  const months = Math.round(days / 30);
  return `${months} month${months === 1 ? "" : "s"} ago`;
}

export function ProductReviews({
  productId,
  productOptions,
  initialReviews,
}: ProductReviewsProps) {
  const reviews = useMemo<StoredReview[]>(
    () =>
      initialReviews.map((review, index) => ({
        ...review,
        id: `initial-${index}`,
      })),
    [initialReviews],
  );
  const [sortBy, setSortBy] = useState("newest");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [name, setName] = useState("");
  const [rating, setRating] = useState("5");
  const [selectedOption, setSelectedOption] = useState(productOptions[0] ?? "");
  const [quote, setQuote] = useState("");

  const sortedReviews = useMemo(() => {
    return [...reviews].sort((firstReview, secondReview) => {
      const firstTime = new Date(firstReview.createdAt).getTime();
      const secondTime = new Date(secondReview.createdAt).getTime();

      return sortBy === "newest"
        ? secondTime - firstTime
        : firstTime - secondTime;
    });
  }, [reviews, sortBy]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedQuote = quote.trim();

    if (!trimmedName || !trimmedQuote) {
      return;
    }

    const message = encodeURIComponent(
      `Hi Teacher Eva, I want to submit a product review.\n\nProduct ID: ${productId}\nOption: ${
        selectedOption || "-"
      }\nName: ${trimmedName}\nRating: ${rating} stars\nReview: ${trimmedQuote}`,
    );

    window.open(`https://wa.me/60187644117?text=${message}`, "_blank");
    setName("");
    setRating("5");
    setSelectedOption(productOptions[0] ?? "");
    setQuote("");
    setIsFormOpen(false);
  };

  return (
    <section className="mt-14 rounded-[1.5rem] bg-[#FFF9E8] p-5 shadow-[0_16px_36px_rgba(90,46,14,0.07)] ring-1 ring-[#F2BC22]/35 sm:p-8 lg:mt-16">
      <div className="flex flex-col gap-4 border-b border-[#5A2E0E]/12 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-sans text-2xl font-extrabold leading-tight sm:text-3xl">
            Review List
          </h2>
          <p className="mt-2 text-sm font-semibold text-[#5A2E0E]/62">
            Showing {sortedReviews.length} review
            {sortedReviews.length === 1 ? "" : "s"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex w-fit items-center gap-2 text-sm font-bold text-[#5A2E0E]/66">
            Sort by
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="rounded-full border border-[#F2BC22]/65 bg-white px-4 py-2 text-sm font-black text-[#5A2E0E] outline-none focus:border-[#F6A11A] focus:ring-4 focus:ring-[#F6A11A]/15"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </label>

          <button
            type="button"
            onClick={() => setIsFormOpen(true)}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#F6A11A] px-6 py-2 text-sm font-black text-white shadow-[0_5px_0_rgba(90,46,14,0.1)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6A11A]"
          >
            Send Review
          </button>
        </div>
      </div>

      <div className="space-y-6 py-7">
        {sortedReviews.map((review) => (
          <article
            key={review.id}
            className="border-b border-[#5A2E0E]/10 pb-6 last:border-b-0 last:pb-0"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFE36E] text-base font-black">
                  {review.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-black">{review.name}</p>
                  <p className="text-xs font-bold text-[#5A2E0E]/52">
                    Verified buyer
                  </p>
                </div>
              </div>
              <p className="shrink-0 text-xs font-bold text-[#5A2E0E]/50">
                {getRelativeDate(review.createdAt)}
              </p>
            </div>

            <div
              className="mt-4 flex gap-1"
              aria-label={`${review.rating} out of 5 stars`}
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  aria-hidden="true"
                  className={`text-lg leading-none ${
                    star <= review.rating
                      ? "text-[#F6A11A]"
                      : "text-[#5A2E0E]/18"
                  }`}
                >
                  &#9733;
                </span>
              ))}
            </div>

            <p className="mt-3 text-base font-semibold leading-7 text-[#5A2E0E]/78">
              {review.quote}
            </p>
            {review.option && (
              <p className="mt-3 text-xs font-black uppercase tracking-[0.08em] text-[#B94B00]">
                {review.option}
              </p>
            )}
          </article>
        ))}
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#5A2E0E]/28 px-4 py-6 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[1.5rem] bg-[#FFF9E8] p-5 shadow-[0_24px_70px_rgba(90,46,14,0.24)] ring-1 ring-[#F6A11A]/35 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-black">Send a Review</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="flex h-10 w-10 shrink-0 items-center justify-center self-center rounded-full bg-transparent text-3xl font-black leading-none text-[#E94B35] transition-colors hover:text-[#C92918] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E94B35]"
                aria-label="Close review form"
              >
                x
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5">
              {productOptions.length > 0 && (
                <label className="block text-sm font-black text-[#5A2E0E]/70">
                  Product option
                  <select
                    value={selectedOption}
                    onChange={(event) => setSelectedOption(event.target.value)}
                    className="mt-2 min-h-11 w-full rounded-2xl border border-[#F2BC22]/55 bg-white/90 px-4 text-base font-black outline-none focus:border-[#F6A11A] focus:ring-4 focus:ring-[#F6A11A]/15"
                  >
                    {productOptions.map((option, index) => (
                      <option key={`${option}-${index}`} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <label className="mt-4 block text-sm font-black text-[#5A2E0E]/70">
                Your name
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="mt-2 min-h-11 w-full rounded-2xl border border-[#F2BC22]/55 bg-white/90 px-4 text-base font-semibold outline-none focus:border-[#F6A11A] focus:ring-4 focus:ring-[#F6A11A]/15"
                  placeholder="Name"
                />
              </label>

              <div className="mt-4">
                <p className="text-sm font-black text-[#5A2E0E]/70">Rating</p>
                <div className="mt-1 flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(String(star))}
                      aria-label={`${star} star${star === 1 ? "" : "s"}`}
                      className={`flex h-11 w-9 items-center justify-center text-4xl leading-none transition-transform hover:-translate-y-0.5 focus-visible:rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6A11A] ${
                        star <= Number(rating)
                          ? "text-[#F6A11A] drop-shadow-[0_3px_0_rgba(90,46,14,0.12)]"
                          : "text-[#D8C69D] hover:text-[#F6A11A]/70"
                      }`}
                    >
                      &#9733;
                    </button>
                  ))}
                </div>
              </div>

              <label className="mt-4 block text-sm font-black text-[#5A2E0E]/70">
                Review
                <textarea
                  value={quote}
                  onChange={(event) => setQuote(event.target.value)}
                  className="mt-2 min-h-28 w-full resize-none rounded-2xl border border-[#F2BC22]/55 bg-white/90 px-4 py-3 text-base font-semibold outline-none focus:border-[#F6A11A] focus:ring-4 focus:ring-[#F6A11A]/15"
                  placeholder="Share what you think..."
                />
              </label>

              <button
                type="submit"
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#F6A11A] px-5 py-2 text-base font-black text-white shadow-[0_5px_0_rgba(90,46,14,0.12)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6A11A]"
              >
                Send Review on WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
