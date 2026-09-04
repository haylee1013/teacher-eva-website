import { prisma } from "../../lib/db";
import { dbProductToAdminProduct, productInclude } from "../../lib/store";

export const runtime = "nodejs";

export async function PUT(request: Request) {
  const body = await request.json().catch(() => ({}));
  const productIds = Array.isArray(body.productIds)
    ? body.productIds.map(String).filter(Boolean).slice(0, 3)
    : [];

  await prisma.$transaction(async (tx) => {
    await tx.product.updateMany({
      data: { featuredPosition: null },
    });

    for (const [index, productId] of productIds.entries()) {
      await tx.product.update({
        where: { id: productId },
        data: { featuredPosition: index },
      });
    }
  });

  const products = await prisma.product.findMany({
    include: productInclude,
    orderBy: { createdAt: "desc" },
  });

  return Response.json(products.map(dbProductToAdminProduct));
}
