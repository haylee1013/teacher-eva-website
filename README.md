Teacher Eva store built with Next.js App Router, Prisma, Postgres, and Cloudinary uploads.

## Getting Started

Create a local environment file:

```powershell
Copy-Item .env.example .env
```

Install dependencies and prepare the database:

```powershell
npm install
npm run prisma:generate
npm run prisma:migrate
```

Run the development server:

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Backend

Products and homepage reviews are stored in Postgres through Prisma. When Cloudinary environment variables are available, admin image/video uploads are sent directly to Cloudinary and the Cloudinary URL is stored in the database. Without Cloudinary keys, uploads fall back to local development storage under `public/uploads`.

Available APIs:

- `GET /api/products`
- `GET /api/products/[id]`
- `POST /api/products`
- `PUT /api/products/[id]`
- `DELETE /api/products/[id]`
- `GET /api/homepage-reviews`
- `POST /api/homepage-reviews`
- `POST /api/cloudinary-signature`
- `POST /api/upload`

The admin page reads and writes product/review content through these APIs. Product and homepage public views fetch from the API instead of product/review `localStorage`.

## Production Notes

For hosted production on Vercel, `DATABASE_URL` must point to the Neon/Postgres database. The production build runs Prisma migrations automatically. Products and homepage reviews should be managed from the admin page.

Database environment variable:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require"
```

Admin login environment variables:

```env
ADMIN_PASSWORD="choose-a-strong-admin-password"
ADMIN_SESSION_SECRET="choose-a-long-random-secret"
```

Cloudinary environment variables:

```env
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""
CLOUDINARY_UPLOAD_FOLDER="teacher-eva"
```

## Homepage review slider

When running `npm run dev` with a local `file:` database URL, reviews are saved to `.data/homepage-reviews.json` and uploaded pictures to `public/uploads`. Both persist across refreshes and server restarts and are excluded from Git. Back up both folders to preserve your local content. This review-only development storage does not modify the existing SQLite database or import old reviews.

Hosted deployments use PostgreSQL and Cloudinary. Local files are not automatically transferred to the hosted site; add reviews through the hosted admin page after configuring those services. File-based review storage is never enabled in production.

In Admin > Reviews, upload a picture and enter a name for each slide. Use Move earlier / Move later to set the order, then Save reviews. The entire list (up to 10 slides) is saved atomically, including deletions and order. Aim for 5 to 10 real reviews; smaller lists are allowed while preparing content, and an empty list hides the section. No sample reviews are published.

After pulling this update, run `npx prisma migrate deploy` and `npm run prisma:generate` before `npm run dev`. This migration preserves existing review names and images and removes the obsolete rating, quote, visibility, video, and product-link fields.

Run `npm run test:reviews` for isolated review tests. These exercise the real route handlers with a PGlite PostgreSQL transport and the React components in jsdom, including uploads, editing, deletion, reordering, validation, carousel controls, and persistence across a database restart. They never load `.env` or write reviews to the configured database; temporary uploads are removed afterward. These checks do not replace a visual browser check or verification against the deployed Prisma/Postgres connection.
