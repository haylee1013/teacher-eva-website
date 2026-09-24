import Image from "next/image";
import Link from "next/link";
import logo from "./logo.png";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-[#5A2E0E] px-5 py-8 text-[#FFF7D6] sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-8 text-center md:grid-cols-[1.2fr_0.8fr_1fr]">
          <div className="flex flex-col items-center">
            <Link
              href="/"
              className="inline-flex rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22]"
              aria-label="Teacher Eva home"
            >
              <span className="flex h-16 w-16 overflow-hidden rounded-full bg-[#FFF7D6]">
                <Image
                  src={logo}
                  alt="Teacher Eva"
                  className="h-full w-full object-contain"
                />
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm font-semibold leading-6 text-[#FFF7D6]/82">
              Playful learning materials created to help children learn with confidence.
            </p>
          </div>

          <nav aria-label="Footer quick links">
            <h2 className="text-base font-black text-[#F2BC22]">Quick Links</h2>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm font-bold text-[#FFF7D6]/84 transition-colors hover:text-[#C9CE6A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-base font-black text-[#F2BC22]">Connect</h2>
            <ul className="mt-4 space-y-3 text-sm font-bold text-[#FFF7D6]/84">
              <li className="flex justify-center">
                <a
                  href="mailto:homiesecret1188@gmail.com"
                  className="flex min-w-0 items-center justify-center gap-2 text-center transition-colors hover:text-[#C9CE6A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-none stroke-[#C9CE6A] stroke-2"
                  >
                    <path d="M4 6h16v12H4z" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                  homiesecret1188@gmail.com
                </a>
              </li>
              <li className="flex justify-center">
                <a
                  href="tel:+60187644117"
                  className="flex min-w-0 items-center justify-center gap-2 text-center transition-colors hover:text-[#C9CE6A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-none stroke-[#C9CE6A] stroke-2"
                  >
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9Z" />
                  </svg>
                  018-764 4117
                </a>
              </li>
              <li className="flex justify-center">
                <a
                  href="https://wa.me/60187644117"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center justify-center gap-2 text-center transition-colors hover:text-[#C9CE6A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current text-[#C9CE6A]"
                  >
                    <path d="M12.04 2a9.86 9.86 0 0 0-8.52 14.8L2.2 21.72l5.04-1.32A9.86 9.86 0 1 0 12.04 2Zm0 1.75a8.12 8.12 0 1 1-4.1 15.13l-.35-.2-2.84.74.76-2.77-.23-.37a8.12 8.12 0 0 1 6.76-12.53Zm-3.43 3.9c-.16 0-.42.06-.64.3-.22.25-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.66 2.66 4.1 3.62 2.03.8 2.44.64 2.88.6.44-.04 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.42-1.34-1.66-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.39-.41-.54-.42h-.46Z" />
                  </svg>
                  WhatsApp
                </a>
              </li>
              <li className="flex justify-center gap-2">
                <span className="mx-auto inline-flex w-fit max-w-full items-center gap-2">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="mt-0.5 h-4 w-4 shrink-0 fill-current text-[#C9CE6A]"
                  >
                    <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v2H6v4h3v7h4v-7h3.2l.8-4h-4V9c0-.7.3-1 1-1Z" />
                  </svg>
                  <span className="max-w-[15rem] text-center">Facebook: Teacher Eva / Comma&amp;Ink Official</span>
                </span>
              </li>
              <li className="flex justify-center gap-2">
                <span className="mx-auto inline-flex w-fit items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm bg-[#C9CE6A] text-[10px] font-black text-[#5A2E0E]"
                  >
                    R
                  </span>
                  <span className="text-center">Xiaohongshu: e_vava_</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 pt-5 text-center text-sm font-semibold text-[#FFF7D6]/72 md:flex-row md:text-left">
          <p>© {currentYear} Eva Learning Materials. All rights reserved.</p>
          <Link
            href="/privacy"
            className="transition-colors hover:text-[#C9CE6A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22]"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
