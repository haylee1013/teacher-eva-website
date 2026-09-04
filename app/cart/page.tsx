import type { Metadata } from "next";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { CartPageContent } from "./CartPageContent";

export const metadata: Metadata = {
  title: "Cart | Teacher Eva Official Store",
  description:
    "Review Teacher Eva learning materials in your cart and send your order through WhatsApp.",
};

export default function CartPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FFF0A6] text-[#5A2E0E]">
      <Navbar />
      <CartPageContent />
      <Footer />
    </main>
  );
}
