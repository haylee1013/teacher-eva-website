import { Hero } from "./components/Hero";
import { FeaturedProducts } from "./components/FeaturedProducts";
import { Navbar } from "./components/Navbar";
import { CustomerReviews } from "./components/CustomerReviews";
import { WhatsAppHelp } from "./components/WhatsAppHelp";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FFF7D6] text-[#5A2E0E]">
      <Navbar />
      <Hero />
      <FeaturedProducts />
      <CustomerReviews />
      <WhatsAppHelp />
      <Footer />
    </main>
  );
}
