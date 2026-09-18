import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { dbReviewsToConfig, normalizeHomepageReviewConfig } from "./homepageReviews";

// Local development only. Hosted deployments continue to use PostgreSQL.
export function isLocalReviewStorageEnabled() {
  return process.env.NODE_ENV === "development" && !process.env.VERCEL && process.env.DATABASE_URL?.startsWith("file:");
}

export function createLocalReviewStore(directory = path.join(process.cwd(), ".data")) {
  const filename = path.join(directory, "homepage-reviews.json");
  return {
    async read() {
      try {
        return normalizeHomepageReviewConfig(JSON.parse(await readFile(filename, "utf8")));
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
        // A damaged file must surface as an error, never as an empty review list.
        throw error;
      }
    },
    async write(rows: ReturnType<typeof normalizeHomepageReviewConfig>) {
      await mkdir(directory, { recursive: true });
      const temporaryFile = path.join(directory, `homepage-reviews-${randomUUID()}.tmp`);
      try {
        await writeFile(temporaryFile, JSON.stringify(dbReviewsToConfig(rows), null, 2), { flag: "wx", flush: true });
        await rename(temporaryFile, filename);
      } finally {
        await unlink(temporaryFile).catch((error: NodeJS.ErrnoException) => {
          if (error.code !== "ENOENT") throw error;
        });
      }
      return rows;
    },
  };
}
