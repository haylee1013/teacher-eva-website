"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Product } from "../../data/products";

type GalleryItem = NonNullable<Product["media"]>[number];

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 fill-none stroke-current stroke-[3]"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={direction === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

export function ProductGallery({
  productName,
  productImage,
  media = [],
}: {
  productName: string;
  productImage?: string;
  media?: GalleryItem[];
}) {
  const galleryItems: GalleryItem[] =
    media.length > 0
      ? media
      : [
          {
            type: "image",
            title: "Product Image",
            description: "",
            src: productImage,
          },
        ];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedItem = galleryItems[selectedIndex];
  const thumbnailRowRef = useRef<HTMLDivElement>(null);

  const scrollThumbnails = (direction: "left" | "right") => {
    thumbnailRowRef.current?.scrollBy({
      left: direction === "left" ? -140 : 140,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-w-0 lg:sticky lg:top-32">
      <div className="relative flex aspect-[1.05/1] items-center justify-center overflow-hidden rounded-[1.5rem] bg-[#FFF9E8] p-6 text-center shadow-[0_14px_34px_rgba(90,46,14,0.1)] ring-1 ring-[#F2BC22]/35">
        {selectedItem.src ? (
          selectedItem.type === "image" ? (
            <Image
              src={selectedItem.src}
              alt={selectedItem.title}
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-contain p-6"
              priority
              unoptimized
            />
          ) : (
            <video
              src={selectedItem.src}
              className="h-full w-full rounded-[1rem] object-cover"
              autoPlay
              muted
              playsInline
              loop
              controls
            />
          )
        ) : (
          <div className="mx-auto max-w-xs">
            <span className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-white text-lg font-black shadow-[9px_9px_0_rgba(90,46,14,0.13)]">
              {selectedItem.type === "video" ? "Play" : "Pic"}
            </span>
            <h2 className="text-3xl font-black leading-tight text-[#5A2E0E]">
              {selectedItem.title}
            </h2>
            {selectedItem.description && (
              <p className="mt-3 text-base font-semibold leading-7 text-[#5A2E0E]/70">
                {selectedItem.description}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="group relative mt-7">
        <button
          type="button"
          onClick={() => scrollThumbnails("left")}
          className="absolute -left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#7A4A22]/25 bg-[#FFF9E8]/90 text-[#7A4A22] opacity-0 shadow-[0_10px_22px_rgba(90,46,14,0.1)] backdrop-blur-sm transition-all hover:-translate-y-[55%] hover:border-[#F6A11A]/55 hover:bg-white hover:text-[#D86F00] group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22] sm:-left-5"
          aria-label="Scroll media thumbnails left"
        >
          <ChevronIcon direction="left" />
        </button>

        <div
          ref={thumbnailRowRef}
          className="media-thumbnail-row flex gap-4 overflow-x-auto scroll-smooth px-0 py-2"
        >
          {galleryItems.map((item, index) => {
            const isSelected = index === selectedIndex;

            return (
              <button
                key={`${item.title}-${index}`}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className={`relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-[1rem] border-2 bg-[#FFF9E8] text-center transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22] ${
                  isSelected
                    ? "border-[#7A4A22] shadow-[0_6px_0_rgba(122,74,34,0.12)]"
                    : "border-[#F2BC22]/45"
                }`}
                aria-label={`Show ${item.title} for ${productName}`}
              >
                {item.src && item.type === "image" ? (
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover"
                    unoptimized
                  />
                ) : item.src && item.type === "video" ? (
                  <video
                    src={item.src}
                    className="h-full w-full object-cover"
                    muted
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <span className="px-2 text-xs font-black leading-tight text-[#5A2E0E]/75">
                    {item.type === "video" ? "Video" : item.title}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollThumbnails("right")}
          className="absolute -right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#7A4A22]/25 bg-[#FFF9E8]/90 text-[#7A4A22] opacity-0 shadow-[0_10px_22px_rgba(90,46,14,0.1)] backdrop-blur-sm transition-all hover:-translate-y-[55%] hover:border-[#F6A11A]/55 hover:bg-white hover:text-[#D86F00] group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22] sm:-right-5"
          aria-label="Scroll media thumbnails right"
        >
          <ChevronIcon direction="right" />
        </button>
      </div>
    </div>
  );
}
