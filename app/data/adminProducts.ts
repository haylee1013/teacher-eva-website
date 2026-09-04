import type { Product } from "./products";

export type AdminProductOption = {
  id: string;
  name: string;
  price: number;
  description: string;
};

export type AdminStoredProduct = {
  id: string;
  code: string;
  slug?: string;
  name: string;
  category: string;
  price: number;
  stockStatus: "in-stock" | "sold-out";
  suitableAge: string;
  language: string;
  shortDescription: string;
  description: string;
  options: AdminProductOption[];
  includedItems: string[];
  included?: string;
  media: string[];
  thumbnail?: string;
  video: string;
  featuredPosition?: number | null;
};

export const adminProductsStorageKey = "teacher-eva-admin-products";

function isMediaSource(value: string): boolean {
  return value.startsWith("data:") || value.startsWith("blob:") || value.startsWith("https://") || value.startsWith("http://") || value.startsWith("/");
}

function getMediaType(src: string): "image" | "video" {
  if (src.startsWith("data:video/")) return "video";

  const path = src.split("?")[0]?.toLowerCase() ?? src.toLowerCase();
  return /\.(mp4|webm|mov)$/.test(path) ? "video" : "image";
}

export function slugifyProductName(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "product";
}

export function createProductFromAdmin(saved: AdminStoredProduct): Product {
  return {
    id: saved.id,
    code: saved.code,
    name: saved.name,
    slug: saved.slug || slugifyProductName(saved.name || saved.id),
    category: saved.category,
    shortDescription: saved.shortDescription || saved.description,
    price: saved.price,
    stockStatus: saved.stockStatus,
    featuredPosition: saved.featuredPosition,
    image: (saved.thumbnail && isMediaSource(saved.thumbnail) ? saved.thumbnail : undefined) || saved.media.find(isMediaSource),
  };
}

export function applyAdminProduct(product: Product | undefined, saved: AdminStoredProduct): Product {
  const baseProduct = product ?? createProductFromAdmin(saved);

  return {
    ...baseProduct,
    code: saved.code || baseProduct.code,
    name: saved.name || baseProduct.name,
    slug: saved.slug || baseProduct.slug || slugifyProductName(saved.name || saved.id),
    category: saved.category || baseProduct.category,
    image: (saved.thumbnail && isMediaSource(saved.thumbnail) ? saved.thumbnail : undefined) || saved.media.find(isMediaSource) || baseProduct.image,
    price: saved.price,
    stockStatus: saved.stockStatus,
    featuredPosition: saved.featuredPosition,
    suitableAge: saved.suitableAge,
    language: saved.language,
    description: saved.description ? saved.description.split("\n\n").filter(Boolean) : baseProduct.description,
    variants: saved.options.map((option) => ({ ...option, description: option.description || undefined })),
    included: saved.includedItems.length > 0 ? [{ items: saved.includedItems }] : baseProduct.included,
    media: [
      ...saved.media.filter(isMediaSource).map((src, index) => {
        const type = getMediaType(src);

        return {
          type,
          title: type === "video" ? `Product video ${index + 1}` : `Product image ${index + 1}`,
          description: "",
          src,
        };
      }),
      ...(saved.video ? [{ type: "video" as const, title: "Product video", description: "", src: saved.video }] : []),
    ],
  };
}
