import { prisma } from "../../../lib/db";
import {
  dbProductToAdminProduct,
  normalizeProductInput,
  productInclude,
  validateProductInput,
} from "../../../lib/store";

export const runtime = "nodejs";

function productUpdateErrorMessage(error: unknown) {
  const message = error instanceof Error ? error.message : "";

  if (message.includes("Record to update not found")) {
    return "Product not found.";
  }

  if (message.includes("readonly database") || message.includes("unable to open database file")) {
    return "The database is not writable on Vercel. Please connect a hosted database before saving products.";
  }

  return "Product could not be updated.";
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: productInclude,
  });

  if (!product) {
    return Response.json({ error: "Product not found." }, { status: 404 });
  }

  return Response.json(dbProductToAdminProduct(product));
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  try {
    const input = normalizeProductInput({ ...(await request.json()), id });
    const validationError = validateProductInput(input);
    if (validationError) {
      return Response.json({ error: validationError }, { status: 400 });
    }

    const existingCode = await prisma.product.findFirst({
      where: {
        code: input.code,
        NOT: { id },
      },
      select: { id: true },
    });

    if (existingCode) {
      return Response.json({ error: `Product code ${input.code} already exists.` }, { status: 400 });
    }

    const existingSlug = await prisma.product.findFirst({
      where: {
        slug: input.slug,
        NOT: { id },
      },
      select: { id: true },
    });

    if (existingSlug) {
      return Response.json({
        error: `Product code ${input.code} is too similar to another code. Please use a different product code.`,
      }, { status: 400 });
    }

    const product = await prisma.$transaction(async (tx) => {
      await tx.productVariant.deleteMany({ where: { productId: id } });
      await tx.productMedia.deleteMany({ where: { productId: id } });

      return tx.product.update({
        where: { id },
        data: {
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
    });

    return Response.json(dbProductToAdminProduct(product));
  } catch (error) {
    console.error("Product update failed:", error);
    const message = productUpdateErrorMessage(error);
    return Response.json({ error: message }, { status: message === "Product not found." ? 404 : 400 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  try {
    await prisma.product.delete({ where: { id } });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Product not found." }, { status: 404 });
  }
}
