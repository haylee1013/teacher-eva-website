import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { products } from "../data/products";
import { ProductCatalogue } from "./ProductCatalogue";

export default function ProductsPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FFF7D6] text-[#5A2E0E]">
      <Navbar />
      <section className="bg-[#FFF7D6] px-5 py-12 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-black leading-tight text-[#5A2E0E] sm:text-5xl">
              Our Products
            </h1>
            <p className="mt-4 text-lg font-semibold leading-8 text-[#5A2E0E]/80">
              Explore playful learning materials created to help children learn with confidence.
            </p>
          </div>

          <ProductCatalogue products={products} />
        </div>
      </section>
      <Footer />
    </main>
  );
}
