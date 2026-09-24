import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";

export const metadata: Metadata = {
  title: "Contact Teacher Eva Official Store",
  description:
    "Contact Teacher Eva Official Store for preschool learning materials, WhatsApp support, email, phone, and social media details.",
};

const contactCards = [
  {
    label: "Email",
    title: "homiesecret1188@gmail.com",
    href: "mailto:homiesecret1188@gmail.com",
    note: "Send product questions, order details or learning material requests.",
    icon: "M4 6h16v12H4z M4 7l8 6 8-6",
  },
  {
    label: "Phone",
    title: "018-764 4117",
    href: "tel:+60187644117",
    note: "Call us when you need quick help choosing materials.",
    icon: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9Z",
  },
  {
    label: "WhatsApp",
    title: "Message Teacher Eva",
    href: "https://wa.me/60187644117",
    note: "Fastest way to ask about ready stock and suitable sets.",
    icon: "M12.04 2a9.86 9.86 0 0 0-8.52 14.8L2.2 21.72l5.04-1.32A9.86 9.86 0 1 0 12.04 2Zm0 1.75a8.12 8.12 0 1 1-4.1 15.13l-.35-.2-2.84.74.76-2.77-.23-.37a8.12 8.12 0 0 1 6.76-12.53Z",
  },
];

const socials = [
  {
    label: "Facebook",
    title: "Teacher Eva",
    href: "https://www.facebook.com/share/1EMN1Sov5V/?mibextid=wwXIfr",
    note: "Follow Teacher Eva updates, product posts and learning ideas.",
    iconSrc: "/facebook.svg",
    iconClassName: "h-14 w-14",
  },
  {
    label: "RedNote",
    title: "e_vava_",
    href: "https://xhslink.cn/m/1dLh2jOrYqDon",
    note: "See more Teacher Eva sharing and product content on RedNote.",
    iconSrc: "/rednote.svg",
    iconClassName: "h-16 w-16",
  },
];

function BeeDot({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute h-9 w-12 opacity-45 ${className}`}
    >
      <span className="absolute left-1 top-4 h-4 w-4 rounded-full bg-[#5B4214]/70" />
      <span className="absolute left-4 top-3 h-6 w-8 rounded-full border border-[#5B4214]/35 bg-[repeating-linear-gradient(90deg,#F6A11A_0_7px,#5B4214_7px_11px,#FFE36E_11px_17px)] shadow-[0_3px_0_rgba(121,91,24,0.1)]" />
      <span className="absolute left-5 top-0 h-5 w-6 -rotate-12 rounded-full bg-[#B6DDF4]/70" />
      <span className="absolute left-7 top-1 h-5 w-6 rotate-12 rounded-full bg-[#B6DDF4]/60" />
      <span className="absolute left-0 top-1 h-4 w-4 rounded-full border-l-2 border-t-2 border-[#5B4214]/45" />
      <span className="absolute -right-1 top-5 h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-[#5B4214]/50" />
    </span>
  );
}

function ContactCard({
  label,
  title,
  href,
  note,
  icon,
}: {
  label: string;
  title: string;
  href: string;
  note: string;
  icon: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="group relative min-w-0 overflow-hidden rounded-[1.35rem] border border-[#F6A11A]/35 bg-[#FFF9E8] p-5 shadow-[0_14px_30px_rgba(121,91,24,0.08)] transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6A11A] sm:p-6"
    >
      <span
        aria-hidden="true"
        className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#FFE36E]/35"
      />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFE36E] text-[#5B4214] shadow-[5px_5px_0_rgba(121,91,24,0.1)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-7 w-7 fill-none stroke-current stroke-2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={icon} />
        </svg>
      </span>
      <p className="relative mt-5 text-sm font-black uppercase tracking-[0.08em] text-[#F6A11A]">
        {label}
      </p>
      <h2 className="relative mt-2 break-words text-2xl font-black leading-tight text-[#5B4214]">
        {title}
      </h2>
      <p className="relative mt-3 text-base font-semibold leading-7 text-[#5B4214]/72">
        {note}
      </p>
      <span className="relative mt-5 inline-flex text-sm font-black text-[#EA8A00] group-hover:text-[#F6A11A]">
        Tap to connect
      </span>
    </a>
  );
}

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FFF9E8] text-[#5B4214]">
      <Navbar />

      <section className="relative min-w-0 overflow-hidden px-4 py-12 sm:px-8 sm:py-20 lg:px-10">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 16%, rgba(255, 227, 110, 0.44), transparent 21rem), radial-gradient(circle at 88% 20%, rgba(246, 161, 26, 0.18), transparent 23rem), linear-gradient(180deg, #FFF9E8 0%, #FFF6CE 48%, #FFF0A6 100%)",
          }}
        />
        <BeeDot className="left-[5%] top-24 rotate-[-12deg] max-md:hidden" />
        <BeeDot className="right-[6%] top-24 rotate-12 max-md:hidden" />
        <BeeDot className="bottom-16 left-[11%] rotate-6 max-lg:hidden" />
        <BeeDot className="bottom-20 right-[12%] rotate-[-10deg] max-lg:hidden" />
        <div className="relative mx-auto min-w-0 max-w-5xl text-center">
          <h1 className="mx-auto max-w-4xl break-words font-[family-name:var(--font-fredoka)] text-[2.35rem] font-black leading-[1.02] text-[#5B4214] drop-shadow-[0_5px_0_rgba(246,161,26,0.09)] sm:text-[4.8rem]">
            Need Help Choosing Learning Materials?
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg font-semibold leading-8 text-[#5B4214]/76 sm:text-xl">
            Message Eva for product details, ready-stock questions and help
            choosing the right set for your child, class or preschool.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/60187644117"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#21C866] px-8 py-4 text-base font-black text-white shadow-[0_8px_0_rgba(90,46,14,0.12)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#21C866]"
            >
              Chat on WhatsApp
            </a>
            <Link
              href="/products"
              className="inline-flex min-h-14 items-center justify-center rounded-full border-2 border-[#5A2E0E] bg-[#FFF9E8] px-8 py-4 text-base font-black text-[#5A2E0E] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6A11A]"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-[#FFF0A6] via-[#FFF0A6] to-[#FFF2B8] px-4 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto min-w-0 max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-[family-name:var(--font-fredoka)] text-4xl font-black leading-tight text-[#5B4214] sm:text-5xl">
              Contact Information
            </h2>
            <p className="mt-4 text-lg font-semibold leading-8 text-[#5B4214]/74">
              Choose the way that is easiest for you.
            </p>
          </div>

          <div className="mt-8 grid min-w-0 gap-5 lg:grid-cols-3">
            {contactCards.map((card) => (
              <ContactCard key={card.label} {...card} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-[#FFF2B8] via-[#FFF5CA] via-70% to-[#FFF9E8] px-4 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto min-w-0 max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-[family-name:var(--font-fredoka)] text-4xl font-black leading-tight text-[#5B4214] sm:text-5xl">
              Social Media
            </h2>
            <p className="mt-4 text-lg font-semibold leading-8 text-[#5B4214]/74">
              Follow Teacher Eva updates, learning ideas and product posts.
            </p>
          </div>

          <div className="mt-8 flex min-w-0 flex-wrap justify-center gap-6 lg:gap-15">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative min-w-0 w-full overflow-hidden rounded-[1.35rem] border border-[#F6A11A]/35 bg-[#FFF9E8] p-5 shadow-[0_14px_30px_rgba(121,91,24,0.08)] transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6A11A] sm:w-[calc((100%-1.25rem)/2)] sm:p-6 lg:w-[calc((100%-2.5rem)/3)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#FFE36E]/35"
                />
                <span className="relative flex h-16 w-16 items-center justify-center">
                  <Image
                    src={social.iconSrc}
                    alt=""
                    width={64}
                    height={64}
                    unoptimized
                    className={`${social.iconClassName} object-contain drop-shadow-[5px_5px_0_rgba(121,91,24,0.1)]`}
                  />
                </span>
                <p className="relative mt-5 text-sm font-black uppercase tracking-[0.08em] text-[#F6A11A]">
                  {social.label}
                </p>
                <h3 className="relative mt-2 break-words text-2xl font-black leading-tight text-[#5B4214]">
                  {social.title}
                </h3>
                <p className="relative mt-3 text-base font-semibold leading-7 text-[#5B4214]/72">
                  {social.note}
                </p>
                <span className="relative mt-5 inline-flex text-sm font-black text-[#EA8A00] group-hover:text-[#F6A11A]">
                  Tap to connect
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
