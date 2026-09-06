export type Product = {
  id: string;
  code: string;
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  price: number;
  variants?: {
    id: string;
    name: string;
    price: number;
    description?: string;
  }[];
  stockStatus: "in-stock" | "sold-out";
  featuredPosition?: number | null;
  description?: string[];
  included?: {
    title?: string;
    items: string[];
  }[];
  suitableAge?: string;
  language?: string;
  media?: {
    type: "image" | "video";
    title: string;
    description: string;
    src?: string;
  }[];
  reviews?: {
    name: string;
    option?: string;
    rating: number;
    quote: string;
    createdAt: string;
  }[];
  image?: string;
};

export const products: Product[] = [];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-MY", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

export function formatProductPrice(product: Product) {
  const prices =
    product.variants && product.variants.length > 0
      ? product.variants.map((variant) => variant.price)
      : [product.price];
  const lowestPrice = Math.min(...prices);
  const highestPrice = Math.max(...prices);

  if (lowestPrice === highestPrice) {
    return `RM ${formatPrice(lowestPrice)}`;
  }

  return `RM ${formatPrice(lowestPrice)} ~ RM ${formatPrice(highestPrice)}`;
}

export function formatLowestProductPrice(product: Product) {
  const prices =
    product.variants && product.variants.length > 0
      ? product.variants.map((variant) => variant.price)
      : [product.price];

  return `RM ${formatPrice(Math.min(...prices))}`;
}
