import { prisma } from "../../lib/db";
import {
  dbReviewsToConfig,
  normalizeHomepageReviewConfig,
} from "../../lib/homepageReviews";
import { createLocalReviewStore, isLocalReviewStorageEnabled } from "../../lib/localReviewStore";

export const runtime = "nodejs";

export async function GET() {
  const reviews = isLocalReviewStorageEnabled() ? await createLocalReviewStore().read() : await prisma.homepageReview.findMany({
    orderBy: [{ position: "asc" }, { id: "asc" }],
  });

  return Response.json(dbReviewsToConfig(reviews), { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  let rows: ReturnType<typeof normalizeHomepageReviewConfig>;
  try {
    rows = normalizeHomepageReviewConfig(await request.json());
  } catch (error) {
    return Response.json({ error: error instanceof SyntaxError ? "Invalid JSON." : error instanceof Error ? error.message : "Invalid review slides." }, { status: 400 });
  }

  const reviews = isLocalReviewStorageEnabled() ? await createLocalReviewStore().write(rows) : await prisma.$transaction(async (tx) => {
    await tx.homepageReview.deleteMany();
    for (const row of rows) {
      await tx.homepageReview.create({ data: row });
    }
    return tx.homepageReview.findMany({ orderBy: [{ position: "asc" }, { id: "asc" }] });
  });

  return Response.json(dbReviewsToConfig(reviews), { status: 201 });
}
