import type { Metadata } from "next";
import "./globals.css";
import { Baloo_2, Fredoka, Geist_Mono } from "next/font/google";
import { CartProvider } from "./components/CartProvider";


const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const brand = Baloo_2({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["800"],
});

export const metadata: Metadata = {
  title: "Teacher Eva Official Store",
  description: "Fun books and hands-on learning materials for young children.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${geistMono.variable} ${brand.variable} h-full antialiased`}    >
      <body className="min-h-full flex flex-col">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
