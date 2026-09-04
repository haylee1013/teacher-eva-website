import { prisma } from "../../lib/db";
import {
  dbProductToAdminProduct,
  normalizeProductInput,
  productInclude,
  validateProductInput,
} from "../../lib/store";

export const runtime = "nodejs";

export async function GET() {
  const products = await prisma.product.findMany({
    include: productInclude,
    orderBy: { createdAt: "desc" },
  });

  return Response.json(products.map(dbProductToAdminProduct));
}

export async function POST(request: Request) {
  try {
    const input = normalizeProductInput(await request.json());
    const validationError = validateProductInput(input);
    if (validationError) {
      return Response.json({ error: validationError }, { status: 400 });
    }

    const existingCode = await prisma.product.findFirst({
      where: { code: input.code },
      select: { id: true },
    });

    if (existingCode) {
      return Response.json({ error: `Product code ${input.code} already exists.` }, { status: 400 });
    }

    const existingSlug = await prisma.product.findUnique({
      where: { slug: input.slug },
      select: { id: true },
    });

    if (existingSlug) {
      return Response.json({
        error: `Product code ${input.code} is too similar to another code. Please use a different product code.`,
      }, { status: 400 });
    }

    const product = await prisma.product.create({
      data: {
        id: input.id,
        code: input.code,
        slug: input.slug,
        name: input.name,
        category: input.category,
        price: input.price,
        stockStatus: input.stockStatus,
        suitableAge: input.suitableAge,
        language: input.language,
        shortDescription: input.shortDescription,
        fullDescription: input.fullDescription,
        includedItems: input.includedItems,
        thumbnail: input.thumbnail,
        productVideo: input.productVideo,
        featuredPosition: input.featuredPosition,
        variants: { create: input.variants },
        media: { create: input.media },
      },
      include: productInclude,
    });

    return Response.json(dbProductToAdminProduct(product), { status: 201 });
  } catch (error) {
    const message = error instanceof Error && error.message.includes("Unique constraint")
      ? "A saved product field already exists. Please check the product code and try again."
      : "Product could not be created.";
    return Response.json({ error: message }, { status: 400 });
  }
}
