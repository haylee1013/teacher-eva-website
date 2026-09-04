import type { Product } from "../data/products";
import type { AdminStoredProduct } from "../data/adminProducts";
import type { HomepageReviewConfig } from "../data/homepageReview";

type ProductWithRelations = {
  id: string;
  code: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  stockStatus: string;
  suitableAge: string | null;
  language: string | null;
  shortDescription: string;
  fullDescription: string;
  includedItems: string;
  thumbnail: string | null;
  productVideo: string | null;
  featuredPosition: number | null;
  variants: {
    id: string;
    name: string;
    price: number;
    description: string | null;
    position: number;
  }[];
  media: {
    id: string;
    type: string;
    title: string;
    description: string;
    src: string;
    position: number;
  }[];
};

type HomepageReviewRow = {
  id: string;
  name: string;
  rating: number;
  quote: string;
  visible: boolean;
  image: string | null;
  video: string | null;
  ctaLink: string | null;
  productName: string | null;
};

export const productInclude = {
  variants: { orderBy: { position: "asc" as const } },
  media: { orderBy: { position: "asc" as const } },
};

export function dbProductToProduct(product: ProductWithRelations): Product {
  const media = product.media.map((item) => ({
    type: item.type === "video" ? ("video" as const) : ("image" as const),
    title: item.title,
    description: item.description,
    src: item.src,
  }));

  return {
    id: product.id,
    code: product.code,
    slug: product.slug,
    name: product.name,
    category: product.category,
    shortDescription: product.shortDescription,
    price: product.price,
    stockStatus: product.stockStatus === "sold-out" ? "sold-out" : "in-stock",
    featuredPosition: product.featuredPosition,
    suitableAge: product.suitableAge ?? undefined,
    language: product.language ?? undefined,
    description: product.fullDescription.split("\n\n").map((item) => item.trim()).filter(Boolean),
    included: product.includedItems
      ? [{ items: product.includedItems.split("\n").map((item) => item.trim()).filter(Boolean) }]
      : undefined,
    variants: product.variants.map((variant) => ({
      id: variant.id,
      name: variant.name,
      price: variant.price,
      description: variant.description ?? undefined,
    })),
    media,
    image: product.thumbnail ?? media.find((item) => item.type === "image")?.src,
  };
}

export function dbProductToAdminProduct(product: ProductWithRelations): AdminStoredProduct {
  return {
    id: product.id,
    code: product.code,
    slug: product.slug,
    name: product.name,
    category: product.category,
    price: product.price,
    stockStatus: product.stockStatus === "sold-out" ? "sold-out" : "in-stock",
    featuredPosition: product.featuredPosition,
    suitableAge: product.suitableAge ?? "",
    language: product.language ?? "",
    shortDescription: product.shortDescription,
    description: product.fullDescription,
    options: product.variants.map((variant) => ({
      id: variant.id,
      name: variant.name,
      price: variant.price,
      description: variant.description ?? "",
    })),
    includedItems: product.includedItems.split("\n").map((item) => item.trim()).filter(Boolean),
    included: product.includedItems,
    media: product.media.filter((item) => item.type === "image").map((item) => item.src),
    thumbnail: product.thumbnail ?? "",
    video: product.productVideo ?? product.media.find((item) => item.type === "video")?.src ?? "",
  };
}

export function normalizeProductInput(input: Partial<AdminStoredProduct>) {
  const id = String(input.id || `prod-${Date.now()}`);
  const name = String(input.name || "").trim();
  const media = Array.isArray(input.media) ? input.media.filter(Boolean).map(String) : [];
  const video = String(input.video || "");
  const thumbnail = String(input.thumbnail || media[0] || "");
  const fullDescription = String(input.description || "").trim();
  const fallbackDescription = fullDescription.split("\n").find(Boolean)?.trim() || name;

  return {
    id,
    code: String(input.code || "").trim(),
    slug: String(input.code || id).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || id,
    name,
    category: String(input.category || "Learning Materials").trim(),
    price: Number(input.price || 0),
    stockStatus: input.stockStatus === "sold-out" ? "sold-out" : "in-stock",
    suitableAge: String(input.suitableAge || "").trim() || null,
    language: String(input.language || "").trim() || null,
    shortDescription: String(input.shortDescription || fallbackDescription).trim(),
    fullDescription,
    includedItems: Array.isArray(input.includedItems)
      ? input.includedItems.map(String).join("\n")
      : String(input.included || ""),
    thumbnail: thumbnail || null,
    productVideo: video || null,
    featuredPosition: typeof input.featuredPosition === "number" ? input.featuredPosition : null,
    variants: (input.options ?? []).map((option, index) => ({
      id: `${id}-variant-${index}`,
      name: option.name,
      price: Number(option.price || 0),
      description: option.description || null,
      position: index,
    })),
    media: [
      ...media.map((src, index) => ({
        id: `${id}-image-${index}`,
        type: "image",
        title: `Product image ${index + 1}`,
        description: "",
        src,
        position: index,
      })),
      ...(video
        ? [{
            id: `${id}-video-0`,
            type: "video",
            title: "Product video",
            description: "",
            src: video,
            position: media.length,
          }]
        : []),
    ],
  };
}

export function validateProductInput(input: ReturnType<typeof normalizeProductInput>) {
  if (!input.name) return "Product name is required.";
  if (!input.code) return "Product code is required.";
  if (Number.isNaN(input.price) || input.price < 0) return "Product price must be zero or more.";
  return null;
}

export function dbReviewsToConfig(rows: HomepageReviewRow[]): HomepageReviewConfig {
  const first = rows[0];

  return {
    reviews: rows.map((review) => ({
      id: review.id,
      name: review.name,
      rating: review.rating,
      quote: review.quote,
      visible: review.visible,
    })),
    imageSrc: first?.image ?? "",
    videoSrc: first?.video ?? "",
    productName: first?.productName ?? "Chinese Preschool Literacy Sticker Cards",
    productHref: first?.ctaLink ?? "/products/chinese-literacy-sticker-cards",
  };
}

export function normalizeHomepageReviewConfig(input: HomepageReviewConfig) {
  return input.reviews.map((review, index) => ({
    id: review.id || `homepage-review-${index}`,
    name: review.name.trim(),
    rating: Math.max(1, Math.min(5, Number(review.rating || 5))),
    quote: review.quote.trim(),
    visible: Boolean(review.visible),
    image: input.imageSrc || null,
    video: input.videoSrc || null,
    ctaLink: input.productHref || null,
    productName: input.productName || null,
  }));
}
