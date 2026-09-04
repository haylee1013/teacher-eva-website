"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  defaultHomepageReview,
  type HomepageReviewConfig,
} from "../data/homepageReview";

type FeaturedProduct = {
  name: string;
  href: string;
  productImage: {
    src?: string;
    alt: string;
    label: string;
  };
  productVideo: {
    src?: string;
    poster?: string;
    label: string;
  };
};

const featuredProduct: FeaturedProduct = {
  name: "Chinese Preschool Literacy Sticker Cards",
  href: "/products/chinese-literacy-sticker-cards",
  productImage: {
    alt: "Teacher Eva learning materials arranged for a child-friendly lesson",
    label: "",
  },
  productVideo: {
    label: "",
  },
};

const intervalDuration = 5000;
const fadeDuration = 220;

export function CustomerReviews() {
  const [config, setConfig] = useState<HomepageReviewConfig>(defaultHomepageReview);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isReviewHovered, setIsReviewHovered] = useState(false);
  const fadeTimeoutRef = useRef<number | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reviews = useMemo(() => config.reviews.filter((review) => review.visible), [config.reviews]);
  const activeReview = reviews[Math.min(activeIndex, Math.max(reviews.length - 1, 0))];

  useEffect(() => {
    queueMicrotask(async () => {
      try {
        const response = await fetch("/api/homepage-reviews");
        if (response.ok) setConfig(await response.json() as HomepageReviewConfig);
      } catch {
        // Keep the default homepage content when database data is unavailable.
      }
    });
  }, []);

  const showReview = useCallback(
    (nextIndex: number) => {
      if (nextIndex === activeIndex || fadeTimeoutRef.current !== null) {
        return;
      }

      setIsFading(true);
      fadeTimeoutRef.current = window.setTimeout(() => {
        setActiveIndex(nextIndex);
        setIsFading(false);
        fadeTimeoutRef.current = null;
      }, fadeDuration);
    },
    [activeIndex],
  );

  const showPreviousReview = useCallback(() => {
    showReview(activeIndex === 0 ? reviews.length - 1 : activeIndex - 1);
  }, [activeIndex, reviews.length, showReview]);

  const showNextReview = useCallback(() => {
    showReview((activeIndex + 1) % reviews.length);
  }, [activeIndex, reviews.length, showReview]);

  useEffect(() => {
    if (isReviewHovered) {
      return;
    }

    const interval = window.setInterval(() => {
      showNextReview();
    }, intervalDuration);

    return () => window.clearInterval(interval);
  }, [isReviewHovered, showNextReview]);

  useEffect(() => {
    return () => {
      if (fadeTimeoutRef.current !== null) {
        window.clearTimeout(fadeTimeoutRef.current);
      }
    };
  }, []);

  if (reviews.length === 0) return null;

  return (
    <section
      id="customer-reviews"
      className="bg-[#FFF0A6] px-5 py-10 text-[#5A2E0E] sm:px-8 sm:py-12 lg:px-10"
      aria-labelledby="customer-reviews-heading"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="customer-reviews-heading"
            className="text-3xl font-black leading-tight sm:text-[2.35rem]"
          >
            Customer Reviews
          </h2>
          <p className="mt-2 text-base font-semibold leading-7 text-[#5A2E0E]/80">
            Real notes from families using one featured Teacher Eva learning pack.
          </p>
        </div>

        <div className="mt-7 rounded-[1.5rem] border border-[#F2C94C] bg-[#FFF9E8] p-6 shadow-[0_16px_36px_rgba(90,46,14,0.09)] sm:p-8 lg:p-10">
          <div className="grid items-center justify-center gap-7 md:grid-cols-[minmax(0,300px)_minmax(0,211px)] lg:grid-cols-[minmax(0,1.25fr)_300px_211px] lg:gap-8">
            <article className="flex w-full flex-col items-center justify-start px-2 sm:px-5 md:col-span-2 lg:col-span-1">
              <div
                className="group w-full overflow-hidden rounded-[1.15rem] border border-[#F2C94C]/45 bg-white/70 text-left shadow-[0_10px_24px_rgba(90,46,14,0.07)]"
                onMouseEnter={() => setIsReviewHovered(true)}
                onMouseLeave={() => setIsReviewHovered(false)}
              >
                <div className="relative px-10 py-6 sm:px-12 sm:py-7">
                  <button
                    type="button"
                    className="absolute left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-[#5A2E0E] opacity-100 transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22] md:opacity-45 md:group-hover:opacity-100"
                    aria-label="Show previous review"
                    onClick={showPreviousReview}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-6 w-6 fill-none stroke-current stroke-[2.5]"
                    >
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    className="absolute right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-[#5A2E0E] opacity-100 transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22] md:opacity-45 md:group-hover:opacity-100"
                    aria-label="Show next review"
                    onClick={showNextReview}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-6 w-6 fill-none stroke-current stroke-[2.5]"
                    >
                      <path d="m9 6 6 6-6 6" />
                    </svg>
                  </button>

                  <div
                    className={`transition-opacity duration-200 ease-out ${
                      isFading ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    <div
                      className="flex gap-1 text-[#F2BC22]"
                      aria-label={`${activeReview.rating} out of 5 stars`}
                    >
                      {Array.from({ length: activeReview.rating }).map((_, starIndex) => (
                        <svg
                          key={starIndex}
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          className="h-5 w-5 fill-current"
                        >
                          <path d="m12 2.4 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.4Z" />
                        </svg>
                      ))}
                    </div>
                    <p className="mt-4 max-w-xl text-lg font-black leading-snug sm:text-xl">
                      &ldquo;{activeReview.quote}&rdquo;
                    </p>
                    <p className="mt-5 text-base font-black sm:text-lg">
                      {activeReview.name}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-[#5A2E0E]/10 px-6 py-4">
                  <p className="text-center text-sm font-black text-[#5A2E0E]/80 sm:text-left sm:text-base">
                    {config.productName}
                  </p>
                  <a
                    href={config.productHref}
                    className="inline-flex min-h-10 min-w-[132px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#F2BC22] px-4 py-2.5 text-sm font-black leading-none text-[#5A2E0E] shadow-[0_4px_0_rgba(90,46,14,0.16)] transition-transform hover:-translate-y-0.5 hover:bg-[#F6D15B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22]"
                    aria-label={`View product details for ${config.productName}`}
                  >
                    View Product
                  </a>
                </div>
              </div>
            </article>

            <div className="flex items-center justify-center md:justify-self-end lg:justify-self-auto">
              <div className="relative aspect-[4/5] w-full max-w-[300px] overflow-hidden rounded-[1.15rem] border-2 border-[#F2C94C] bg-[#FFF9E8]/75">
              {config.imageSrc ? (
                <Image
                  src={config.imageSrc}
                  alt={featuredProduct.productImage.alt}
                  fill
                  sizes="(min-width: 1024px) 300px, 80vw"
                  className="object-contain"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-6 text-center">
                  <span className="sr-only">Product picture area</span>
                </div>
              )}
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-self-start lg:justify-self-auto">
              <div className="relative aspect-[9/16] w-full max-w-[211px] overflow-hidden rounded-[1.15rem] border-2 border-[#F2C94C] bg-[#FFF9E8]/75">
              {config.videoSrc ? (
                <video
                  ref={videoRef}
                  className="h-full w-full object-cover"
                  autoPlay
                  controls
                  loop
                  muted
                  playsInline
                  preload="auto"
                  poster={config.imageSrc || undefined}
                  aria-label={featuredProduct.productVideo.label || "Product video"}
                >
                  <source src={config.videoSrc} />
                  <track kind="captions" />
                </video>
              ) : (
                <div className="flex h-full w-full items-center justify-center p-5 text-center">
                  <span className="sr-only">Product video area</span>
                </div>
              )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
