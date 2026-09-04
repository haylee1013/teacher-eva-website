Teacher Eva store built with Next.js App Router, Prisma, and SQLite for local development.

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
npm run prisma:seed
```

If Prisma migrate fails on a local Windows engine issue, the checked-in migration can be applied directly:

```powershell
sqlite3 prisma\dev.db ".read prisma/migrations/20260829150000_init/migration.sql"
npx tsx prisma/seed.ts
```

Run the development server:

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Backend

Products and homepage reviews are stored in SQLite through Prisma. Uploaded PNG, JPG, WEBP, MP4, WEBM, and MOV files are saved under `public/uploads`, and the public `/uploads/...` URL is stored in the database.

Available APIs:

- `GET /api/products`
- `GET /api/products/[id]`
- `POST /api/products`
- `PUT /api/products/[id]`
- `DELETE /api/products/[id]`
- `GET /api/homepage-reviews`
- `POST /api/homepage-reviews`
- `PUT /api/homepage-reviews/[id]`
- `DELETE /api/homepage-reviews/[id]`
- `POST /api/upload`

The admin page reads and writes product/review content through these APIs. Product and homepage public views fetch from the API instead of product/review `localStorage`.

## Production Notes

SQLite and local uploads are simple for development or a small single-server deployment. For hosted production, move `DATABASE_URL` to a managed database and replace `POST /api/upload` with Cloudinary or another durable media store.
