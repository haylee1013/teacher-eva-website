import { prisma } from "../../../lib/db";

export const runtime = "nodejs";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = await request.json();

  try {
    const review = await prisma.homepageReview.update({
      where: { id },
      data: {
        name: typeof body.name === "string" ? body.name : undefined,
        rating: typeof body.rating === "number" ? Math.max(1, Math.min(5, body.rating)) : undefined,
        quote: typeof body.quote === "string" ? body.quote : undefined,
        visible: typeof body.visible === "boolean" ? body.visible : undefined,
        image: typeof body.image === "string" ? body.image : undefined,
        video: typeof body.video === "string" ? body.video : undefined,
        ctaLink: typeof body.ctaLink === "string" ? body.ctaLink : undefined,
        productName: typeof body.productName === "string" ? body.productName : undefined,
      },
    });

    return Response.json(review);
  } catch {
    return Response.json({ error: "Homepage review not found." }, { status: 404 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  try {
    await prisma.homepageReview.delete({ where: { id } });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Homepage review not found." }, { status: 404 });
  }
}
