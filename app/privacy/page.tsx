import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";

export const metadata: Metadata = {
  title: "Privacy Policy | Teacher Eva Official Store",
  description:
    "Privacy policy for Teacher Eva Official Store contact, cart and WhatsApp order information.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FFF7D6] text-[#5A2E0E]">
      <Navbar />

      <section className="px-5 py-14 sm:px-8 sm:py-18 lg:px-10">
        <div className="mx-auto max-w-4xl rounded-[1.5rem] bg-[#FFF9E8] p-6 shadow-[0_18px_45px_rgba(90,46,14,0.08)] ring-1 ring-[#F2BC22]/35 sm:p-9">
          <Link
            href="/"
            className="inline-flex rounded-full bg-[#FFF0A6] px-5 py-2 text-sm font-black text-[#5A2E0E] transition-colors hover:bg-[#FFE36E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22]"
          >
            Back to Home
          </Link>

          <h1 className="mt-7 font-[family-name:var(--font-fredoka)] text-4xl font-black leading-tight sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-base font-semibold leading-7 text-[#5A2E0E]/72">
            Teacher Eva Official Store only uses the information you provide to
            answer questions, prepare orders and contact you about learning
            materials.
          </p>

          <div className="mt-8 space-y-6 text-base font-semibold leading-7 text-[#5A2E0E]/76">
            <section>
              <h2 className="text-2xl font-black text-[#5A2E0E]">
                Information We Collect
              </h2>
              <p className="mt-2">
                When you contact us or send an order through WhatsApp, we may
                receive your name, phone number, delivery address, selected
                products, payment preference and message notes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-[#5A2E0E]">
                How We Use It
              </h2>
              <p className="mt-2">
                We use your details to confirm product availability, arrange
                payment and delivery, answer questions and provide customer
                support.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-[#5A2E0E]">
                Third-Party Services
              </h2>
              <p className="mt-2">
                Orders and messages may be sent through WhatsApp. Social media
                links may open Facebook or RedNote. Those services have their
                own privacy practices.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-[#5A2E0E]">Contact</h2>
              <p className="mt-2">
                For privacy questions, contact Teacher Eva at{" "}
                <a
                  href="mailto:homiesecret1188@gmail.com"
                  className="font-black text-[#D86F00] underline underline-offset-4"
                >
                  homiesecret1188@gmail.com
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
