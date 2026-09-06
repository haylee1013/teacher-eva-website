import Link from "next/link";

type AdminLoginPageProps = {
  searchParams: Promise<{
    error?: string;
    next?: string;
  }>;
};

export default async function AdminLoginPage({ searchParams }: AdminLoginPageProps) {
  const params = await searchParams;
  const nextPath = params.next?.startsWith("/admin") ? params.next : "/admin";
  const errorMessage =
    params.error === "missing-config"
      ? "Admin password is not configured yet. Add ADMIN_PASSWORD in Vercel."
      : params.error
        ? "Wrong password. Please try again."
        : "";

  return (
    <main className="min-h-screen bg-[#FFF7D6] px-5 py-12 text-[#5A2E0E] sm:px-8 lg:px-10">
      <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-md items-center justify-center">
        <section className="w-full rounded-[2rem] border border-[#F2C94C] bg-[#FFF9E8] p-7 shadow-[0_22px_60px_rgba(90,46,14,0.14)] sm:p-9">
          <Link href="/" className="inline-flex items-center gap-3" aria-label="Back to Teacher Eva store">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2BC22] font-[family-name:var(--font-brand)] text-2xl font-black text-[#5A2E0E] shadow-[6px_6px_0_rgba(90,46,14,0.12)]">
              E
            </span>
            <span>
              <strong className="block font-[family-name:var(--font-brand)] text-xl leading-none">
                Teacher Eva
              </strong>
              <small className="text-[10px] font-black uppercase tracking-[0.18em] text-[#A65E2E]">
                Store admin
              </small>
            </span>
          </Link>

          <div className="mt-10">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#A65E2E]">
              Protected area
            </p>
            <h1 className="mt-2 text-4xl font-black leading-tight">
              Admin login
            </h1>
            <p className="mt-3 text-base font-semibold leading-7 text-[#5A2E0E]/72">
              Enter the admin password to manage products, homepage content and uploads.
            </p>
          </div>

          <form action="/api/admin/login" method="post" className="mt-8 grid gap-5">
            <input type="hidden" name="next" value={nextPath} />
            <label className="grid gap-2 text-sm font-black">
              Password
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="h-12 rounded-2xl border border-[#5A2E0E]/15 bg-white/80 px-4 text-base font-semibold outline-none transition-colors focus:border-[#F2BC22] focus:ring-4 focus:ring-[#F2BC22]/25"
                placeholder="Enter admin password"
              />
            </label>

            {errorMessage && (
              <p className="rounded-2xl bg-[#F2A17F]/25 px-4 py-3 text-sm font-black text-[#8B2F12]">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              className="min-h-12 rounded-2xl bg-[#F2BC22] px-6 py-3 text-base font-black text-[#5A2E0E] shadow-[0_6px_0_rgba(90,46,14,0.14)] transition-transform hover:-translate-y-0.5"
            >
              Log in
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
