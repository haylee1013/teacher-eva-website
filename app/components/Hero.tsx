import Image from "next/image";
import homepageHero from "../../public/homepage-hero.png";
import styles from "./Hero.module.css";

const heroContent = {
  heading: "Happy Learning Starts with Play",
  description:
    "Say No to Criticism-Based Education. Give Your Child the Head Start They Deserve. Discover engaging books and hands-on learning materials that help young children explore, practise and grow through play.",
  primaryAction: "Explore Products",
  secondaryAction: "Chat on WhatsApp",
};

export function Hero() {
  return (
    <section className={`${styles.heroShell} relative overflow-hidden`}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[3%] top-[12%] z-0 rotate-[-12deg] text-3xl opacity-15 max-md:hidden"
      >
        {"\uD83D\uDC1D"}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[17%] top-[5%] z-0 rotate-12 text-2xl opacity-12 max-md:hidden"
      >
        {"\uD83D\uDC1D"}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[46%] top-[8%] z-0 rotate-6 text-2xl opacity-15 max-md:hidden"
      >
        {"\uD83D\uDC1D"}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-[12%] z-0 rotate-12 text-3xl opacity-15 max-md:hidden"
      >
        {"\uD83D\uDC1D"}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[50%] bottom-[12%] z-0 rotate-[-8deg] text-2xl opacity-12 max-lg:hidden"
      >
        {"\uD83D\uDC1D"}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[5%] bottom-[10%] z-0 rotate-[-6deg] text-2xl opacity-12 max-lg:hidden"
      >
        {"\uD83D\uDC1D"}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[2%] bottom-[18%] z-0 rotate-[-14deg] text-2xl opacity-12 max-lg:hidden"
      >
        {"\uD83D\uDC1D"}
      </span>
      <div className="mx-auto grid min-w-0 max-w-7xl items-center gap-10 px-4 py-12 sm:gap-12 sm:px-8 sm:py-20 lg:grid-cols-[1fr_0.92fr] lg:gap-16 lg:px-10 lg:py-13">
        <div className="relative z-10 min-w-0 max-w-3xl">
          <h1 className="max-w-4xl break-words font-[family-name:var(--font-fredoka)] text-[2.35rem] font-black leading-[1.05] text-[#5A2E0E] drop-shadow-[0_6px_0_rgba(246,161,26,0.08)] sm:text-[3.5rem] lg:text-[4.45rem]">
            {heroContent.heading}
          </h1>
          <p className="mt-6 max-w-2xl break-words text-base font-semibold leading-8 text-[#5A2E0E]/85 sm:text-lg lg:text-xl">
            {heroContent.description}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#products"
              className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#F6A11A] px-8 py-4 text-lg font-black text-white shadow-[0_7px_0_rgba(90,46,14,0.1)] transition-transform hover:-translate-y-0.5 hover:bg-[#EA8F00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6A11A]"
            >
              {heroContent.primaryAction}
            </a>
            <a
              href="https://wa.me/60187644117"
              className="inline-flex min-h-14 items-center justify-center rounded-full border-2 border-[#5A2E0E] bg-white/55 px-8 py-4 text-lg font-black text-[#5A2E0E] transition-colors hover:bg-[#EFE2A4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF7B67]"
            >
              {heroContent.secondaryAction}
            </a>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full min-w-0 max-w-md lg:max-w-lg">
          <div className="relative w-fit max-w-full rotate-1 rounded-[1.75rem] border-4 border-white bg-[#FFE36E] p-2 shadow-[0_24px_60px_rgba(90,46,14,0.16)] sm:rounded-[2rem] sm:p-3">
            <div className="relative w-fit max-w-full overflow-hidden rounded-[1.25rem] border-2 border-dashed border-[#5A2E0E]/28 bg-[#FFF9E8] text-center sm:rounded-[1.5rem]">
              <Image
                src={homepageHero}
                alt="Teacher Eva learning materials"
                width={homepageHero.width}
                height={homepageHero.height}
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="block h-auto max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
