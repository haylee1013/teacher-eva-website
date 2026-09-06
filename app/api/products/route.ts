import { prisma } from "../../lib/db";
import {
  dbProductToAdminProduct,
  normalizeProductInput,
  productInclude,
  validateProductInput,
} from "../../lib/store";

export const runtime = "nodejs";

function productWriteErrorMessage(error: unknown, action: "created" | "updated") {
  const message = error instanceof Error ? error.message : "";

  if (message.includes("readonly database") || message.includes("unable to open database file")) {
    return "The database is not writable on Vercel. Please connect a hosted database before saving products.";
  }

  if (message.includes("Unique constraint")) {
    return "A saved product field already exists. Please check the product code and try again.";
  }

  return `Product could not be ${action}.`;
}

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
    console.error("Product create failed:", error);
    return Response.json({ error: productWriteErrorMessage(error, "created") }, { status: 400 });
  }
}
