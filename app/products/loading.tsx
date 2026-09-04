import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";

export default function ProductsLoading() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FFF7D6] text-[#5A2E0E]">
      <Navbar />
      <section className="bg-[#FFF7D6] px-5 py-12 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mx-auto mb-4 block h-3 w-16 rounded-full bg-[#C9CE6A]" />
            <div className="mx-auto h-12 w-64 rounded-full bg-[#EFE2A4]" />
            <div className="mx-auto mt-4 h-6 max-w-xl rounded-full bg-[#EFE2A4]" />
          </div>

          <div className="mt-8 rounded-[1.5rem] border border-[#5A2E0E]/10 bg-[#FFF7D6]/80 p-4 shadow-[0_12px_30px_rgba(90,46,14,0.08)]">
            <div className="h-12 rounded-full bg-white/80" />
          </div>

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[1.75rem] border border-[#5A2E0E]/10 bg-white/75 shadow-[0_14px_34px_rgba(90,46,14,0.1)]"
              >
                <div className="bg-[#F3D35C] p-5">
                  <div className="aspect-square rounded-[1.25rem] bg-[#FFF7D6]" />
                </div>
                <div className="space-y-4 p-6">
                  <div className="h-4 w-28 rounded-full bg-[#EFE2A4]" />
                  <div className="h-7 w-3/4 rounded-full bg-[#EFE2A4]" />
                  <div className="space-y-2">
                    <div className="h-4 rounded-full bg-[#EFE2A4]" />
                    <div className="h-4 w-5/6 rounded-full bg-[#EFE2A4]" />
                  </div>
                  <div className="h-7 w-24 rounded-full bg-[#EFE2A4]" />
                  <div className="h-12 rounded-full bg-[#F2BC22]/70" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
