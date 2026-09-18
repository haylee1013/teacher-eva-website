-- Preserve existing names and images, and give every slide a stable order.
ALTER TABLE "HomepageReview" ADD COLUMN "position" INTEGER NOT NULL DEFAULT 0;
WITH ordered AS (
  SELECT "id", ROW_NUMBER() OVER (ORDER BY "createdAt", "id") - 1 AS position
  FROM "HomepageReview"
)
UPDATE "HomepageReview" AS review
SET "position" = ordered.position FROM ordered WHERE review."id" = ordered."id";

UPDATE "HomepageReview" SET "image" = '' WHERE "image" IS NULL;
ALTER TABLE "HomepageReview" ALTER COLUMN "image" SET NOT NULL;
ALTER TABLE "HomepageReview"
  DROP COLUMN "rating",
  DROP COLUMN "quote",
  DROP COLUMN "visible",
  DROP COLUMN "video",
  DROP COLUMN "ctaLink",
  DROP COLUMN "productName";
