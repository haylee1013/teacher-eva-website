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
- `PUT /api/homepage-reviews/[id]`
- `DELETE /api/homepage-reviews/[id]`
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
