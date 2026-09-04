import { PrismaClient } from "@prisma/client";
import { products } from "../app/data/products";
import { defaultHomepageReview } from "../app/data/homepageReview";

const prisma = new PrismaClient();

async function main() {
  for (const product of products.slice(0, 2)) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: {},
      create: {
        id: product.id,
        code: product.code,
        slug: product.slug,
        name: product.name,
        category: product.category,
        price: product.price,
        stockStatus: product.stockStatus,
        suitableAge: product.suitableAge,
        language: product.language,
        shortDescription: product.shortDescription,
        fullDescription: product.description?.join("\n\n") ?? "",
        includedItems: product.included?.flatMap((group) => group.items).join("\n") ?? "",
        thumbnail: product.image ?? null,
        productVideo: product.media?.find((item) => item.type === "video" && item.src)?.src ?? null,
        variants: {
          create: (product.variants ?? []).map((variant, index) => ({
            id: variant.id,
            name: variant.name,
            price: variant.price,
            description: variant.description,
            position: index,
          })),
        },
        media: {
          create: (product.media ?? [])
            .filter((item) => item.src)
            .map((item, index) => ({
              id: `${product.id}-media-${index}`,
              type: item.type,
              title: item.title,
              description: item.description,
              src: item.src as string,
              position: index,
            })),
        },
      },
    });
  }

  for (const review of defaultHomepageReview.reviews) {
    await prisma.homepageReview.upsert({
      where: { id: review.id },
      update: {},
      create: {
        id: review.id,
        name: review.name,
        rating: review.rating,
        quote: review.quote,
        visible: review.visible,
        image: defaultHomepageReview.imageSrc || null,
        video: defaultHomepageReview.videoSrc || null,
        ctaLink: defaultHomepageReview.productHref,
        productName: defaultHomepageReview.productName,
      },
    });
  }
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  });
