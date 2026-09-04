import { prisma } from "../../lib/db";
import {
  dbReviewsToConfig,
  normalizeHomepageReviewConfig,
} from "../../lib/store";

export const runtime = "nodejs";

export async function GET() {
  const reviews = await prisma.homepageReview.findMany({
    orderBy: { createdAt: "asc" },
  });

  return Response.json(dbReviewsToConfig(reviews));
}

export async function POST(request: Request) {
  const rows = normalizeHomepageReviewConfig(await request.json());
  const invalid = rows.find((row) => !row.name || !row.quote);

  if (invalid) {
    return Response.json({ error: "Reviewer name and quote are required." }, { status: 400 });
  }

  await prisma.$transaction(async (tx) => {
    await tx.homepageReview.deleteMany();
    for (const row of rows) {
      await tx.homepageReview.create({ data: row });
    }
  });

  const reviews = await prisma.homepageReview.findMany({
    orderBy: { createdAt: "asc" },
  });

  return Response.json(dbReviewsToConfig(reviews), { status: 201 });
}
