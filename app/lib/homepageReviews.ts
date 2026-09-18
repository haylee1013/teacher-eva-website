import { maxHomepageReviews, type HomepageReviewConfig } from "../data/homepageReview";

type ReviewRow = { id: string; name: string; image: string; position: number };

export function dbReviewsToConfig(rows: ReviewRow[]): HomepageReviewConfig {
  return {
    reviews: [...rows].sort((a, b) => a.position - b.position || a.id.localeCompare(b.id))
      .map(({ id, name, image }) => ({ id, name, imageSrc: image })),
  };
}

function isImageSource(value: string) {
  if (/^\/uploads\/[a-zA-Z0-9._-]+$/.test(value)) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function normalizeHomepageReviewConfig(input: unknown): ReviewRow[] {
  if (!input || typeof input !== "object" || !("reviews" in input) || !Array.isArray(input.reviews)) {
    throw new Error("Please provide a list of review slides.");
  }
  if (input.reviews.length > maxHomepageReviews) throw new Error("Add up to 10 review slides.");
  const ids = new Set<string>();
  return input.reviews.map((review: unknown, position) => {
    if (!review || typeof review !== "object") throw new Error(`Slide ${position + 1} is invalid.`);
    const row = review as Record<string, unknown>;
    const id = typeof row.id === "string" ? row.id.trim() : "";
    const name = typeof row.name === "string" ? row.name.trim() : "";
    const image = typeof row.imageSrc === "string" ? row.imageSrc.trim() : "";
    if (!id || id.length > 100 || ids.has(id)) throw new Error("Every slide must have a unique ID.");
    if (!name || name.length > 100) throw new Error(`Slide ${position + 1} needs a name (up to 100 characters).`);
    if (!isImageSource(image)) throw new Error(`Upload a picture for slide ${position + 1}.`);
    ids.add(id);
    return { id, name, image, position };
  });
}
