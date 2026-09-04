import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "../components/Footer";
import logo from "../components/logo.png";
import { Navbar } from "../components/Navbar";

export const metadata: Metadata = {
  title: "About Teacher Eva Official Store",
  description:
    "Learn about Teacher Eva Official Store preschool learning materials for language, thinking, and practical skills.",
};

const storeHighlights = [
  "Ready Stock in Malaysia",
  "100% Brand New and High Quality",
  "Designed by professional educators",
  "Based on Malaysian kindergarten to primary school curriculum",
];

const learningApproach = [
  {
    title: "See",
    cue: "Notice",
    description: "Children observe, notice and recognise learning details.",
  },
  {
    title: "Touch",
    cue: "Explore",
    description: "Hands-on activities help children match, sort and practise.",
  },
  {
    title: "Think",
    cue: "Connect",
    description: "Children connect ideas and build understanding step by step.",
  },
  {
    title: "Do",
    cue: "Practice",
    description: "Learning is applied through everyday practice and play.",
  },
];

const approachStyles = [
  {
    card: "bg-[#FFF7C8]",
    badge: "bg-[#FFE36E]",
    dot: "bg-[#F6A11A]",
    tilt: "lg:-rotate-1",
  },
  {
    card: "bg-[#FFF0A6]",
    badge: "bg-[#FFD95A]",
    dot: "bg-[#E8B600]",
    tilt: "lg:rotate-1",
  },
  {
    card: "bg-[#FFF9E8]",
    badge: "bg-[#FFE36E]",
    dot: "bg-[#D9A300]",
    tilt: "lg:-rotate-1",
  },
  {
    card: "bg-[#FFF4B8]",
    badge: "bg-[#FFD95A]",
    dot: "bg-[#F6A11A]",
    tilt: "lg:rotate-1",
  },
];

const learningSeries = [
  {
    title: "Language Learning Series",
    items: [
      "Chinese basic literacy",
      "English phonics and vocabulary",
      "Malay suku kata and simple sentences",
      "Trilingual learning",
    ],
  },
  {
    title: "Thinking and Skills Development Series",
    items: [
      "Time learning and clock recognition",
      "Money concept and grocery shopping simulation game",
      "Multiplication table and calculation skills training",
    ],
  },
];

const teacherEvaStarted = [
  {
    label: "A question",
    title: "An elder once asked me:",
    description: "\"Why do you want to become a teacher?\"",
    accent: "bg-[#FFD400]",
  },
  {
    label: "My answer",
    title: "My answer was simple:",
    description:
      "The world keeps moving forward, so why should children's learning methods stay the same?",
    accent: "bg-[#FFB800]",
  },
  {
    label: "My hope",
    title: "I hope every child can learn in a way that suits them.",
    description:
      "No matter their starting point, children deserve learning resources that are simpler, clearer and more effective for every family.",
    accent: "bg-[#FF8200]",
  },
  {
    label: "Teacher Eva",
    title: "That is why Teacher Eva started.",
    description:
      "Teacher Eva combines language, life experiences and interactive activities, helping children learn through observation, thinking, expression and practice.",
    accent: "bg-[#FF4D00]",
  },
];

function HighlightCard({ text, index }: { text: string; index: number }) {
  return (
    <li className="flex gap-4 rounded-[1.15rem] border border-[#F2C94C]/55 bg-[#FFF9E8] p-4 shadow-[0_8px_18px_rgba(121,91,24,0.06)]">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFE36E] text-base font-black text-[#5B4214] shadow-[4px_4px_0_rgba(121,91,24,0.1)]">
        {index + 1}
      </span>
      <span className="self-center text-left text-base font-black leading-6 text-[#5B4214] sm:text-lg">
        {text}
      </span>
    </li>
  );
}

function StartedReasonCard({
  label,
  title,
  description,
  accent,
  index,
}: {
  label: string;
  title: string;
  description: string;
  accent: string;
  index: number;
}) {
  return (
    <li className="grid gap-4 border-b border-dashed border-[#FFB800]/55 pb-5 last:border-b-0 last:pb-0 sm:grid-cols-[4rem_1fr]">
      <div className="flex items-start justify-center sm:justify-start">
        <span
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${accent} text-xl font-black text-[#5A2E0E] shadow-[5px_5px_0_rgba(255,130,0,0.18)]`}
        >
          {index + 1}
        </span>
      </div>
      <div className="text-center sm:text-left">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-[#FF6B00]">
          {label}
        </p>
        <h3 className="mt-1 text-xl font-black leading-snug text-[#5A2E0E] sm:text-2xl">
          {title}
        </h3>
        <p className="mt-2 text-base font-bold leading-7 text-[#5A2E0E]/76">
          {description}
        </p>
      </div>
    </li>
  );
}

function ApproachCard({
  title,
  cue,
  description,
  index,
}: {
  title: string;
  cue: string;
  description: string;
  index: number;
}) {
  const style = approachStyles[index % approachStyles.length];

  return (
    <article
      className={`${style.card} ${style.tilt} relative overflow-hidden rounded-[1.45rem] border-2 border-[#F2C94C]/45 p-6 shadow-[0_14px_0_rgba(246,161,26,0.08)] transition-transform hover:-translate-y-1 hover:rotate-0`}
    >
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/35"
      />
      <div className="relative flex items-center justify-between gap-4">
        <div
          className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full ${style.badge} text-xl font-black text-[#5B4214] shadow-[5px_5px_0_rgba(121,91,24,0.1)]`}
        >
          {index + 1}
        </div>
        <span className="rounded-full bg-white/65 px-4 py-2 text-sm font-black text-[#5B4214]/78">
          {cue}
        </span>
      </div>

      <h3 className="relative mt-8 font-[family-name:var(--font-fredoka)] text-4xl font-black leading-tight text-[#5B4214]">
        {title}
      </h3>
      <div className="relative mt-5 rounded-[1rem] bg-white/55 p-4">
        <span
          aria-hidden="true"
          className={`mb-3 block h-3 w-12 rounded-full ${style.dot}`}
        />
        <p className="text-base font-semibold leading-7 text-[#5B4214]/76">
          {description}
        </p>
      </div>
    </article>
  );
}

function SeriesCard({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="rounded-[1.35rem] bg-[#FFF9E8] p-6 shadow-[0_14px_30px_rgba(121,91,24,0.09)] ring-1 ring-[#E9C46A]/45">
      <h3 className="text-2xl font-black leading-tight text-[#5B4214]">
        {title}
      </h3>
      <ul className="mt-6 space-y-3">
        {items.map((item, index) => (
          <li
            key={`${item}-${index}`}
            className="flex gap-3 text-base font-semibold leading-7 text-[#5B4214]/78"
          >
            <span
              aria-hidden="true"
              className="mt-2 h-3 w-3 shrink-0 rounded-full bg-[#F6A11A]"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FFF9E8] text-[#5B4214]">
      <Navbar />

      <section className="relative overflow-hidden bg-[#FFF9E8] px-5 pb-24 pt-24 text-center sm:px-8 sm:pb-28 sm:pt-28 lg:px-10 lg:pb-32 lg:pt-32">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 14% 18%, rgba(255, 227, 110, 0.5), transparent 22%), radial-gradient(circle at 82% 20%, rgba(246, 161, 26, 0.16), transparent 24%), linear-gradient(180deg, #FFF9E8 0%, #FFF3BA 100%)",
          }}
        />
        <span
          aria-hidden="true"
          className="absolute left-[4%] top-14 rotate-[-12deg] text-4xl max-md:hidden"
        >
          🐝
        </span>
        <span
          aria-hidden="true"
          className="absolute right-[4%] top-16 rotate-12 text-3xl max-md:hidden"
        >
          🐝
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-8 right-[8%] rotate-[-8deg] text-2xl max-md:hidden"
        >
          🐝
        </span>
        <span
          aria-hidden="true"
          className="absolute left-[14%] top-24 rotate-12 text-2xl opacity-55 max-lg:hidden"
        >
          🐝
        </span>
        <span
          aria-hidden="true"
          className="absolute right-[15%] top-28 rotate-[-14deg] text-2xl opacity-50 max-lg:hidden"
        >
          🐝
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-24 left-[10%] rotate-6 text-2xl opacity-45 max-lg:hidden"
        >
          🐝
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-28 right-[20%] rotate-12 text-xl opacity-40 max-lg:hidden"
        >
          🐝
        </span>
        <span
          aria-hidden="true"
          className="absolute left-[27%] bottom-12 rotate-[-10deg] text-xl opacity-35 max-lg:hidden"
        >
          🐝
        </span>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent via-[#FFF4BD]/45 to-[#FFF0A6]"
        />

        <div className="relative mx-auto max-w-5xl">
          <h1 className="mx-auto max-w-4xl font-[family-name:var(--font-fredoka)] text-[2.55rem] font-black leading-[1.05] text-[#5B4214] drop-shadow-[0_5px_0_rgba(246,161,26,0.08)] sm:text-[4rem]">
            Sunny Learning Materials for Curious Little Minds
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg font-semibold leading-8 text-[#5B4214]/78 sm:text-xl">
            Our preschool learning materials are carefully designed by a team
            of professional educators, based on the Malaysian kindergarten to
            primary school curriculum. The content is rich, practical and easy
            for children to enjoy every day.
          </p>
        </div>
      </section>

      <section className="bg-[#FFF0A6] px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-16 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative mx-auto w-full max-w-[480px] rounded-[1.5rem] border-2 border-[#F2C94C]/55 bg-[#FFF9E8] p-5 shadow-[0_18px_0_rgba(246,161,26,0.1)]">
            <div className="overflow-hidden rounded-[1.1rem] bg-[#FFE36E] px-8 py-10">
              <Image
                src={logo}
                alt="Teacher Eva learning materials"
                className="mx-auto h-auto w-full max-w-[280px]"
                priority
              />
            </div>
          </div>

          <div className="text-center lg:text-left">
            <h2 className="font-[family-name:var(--font-fredoka)] text-4xl font-black leading-tight text-[#5B4214] sm:text-5xl">
              Why Parents Choose Us
            </h2>
            <p className="mt-4 max-w-2xl text-lg font-semibold leading-8 text-[#5B4214]/75 max-lg:mx-auto">
              Simple, useful materials made for everyday learning at home and in
              school.
            </p>

            <ul className="mt-8 grid gap-4">
              {storeHighlights.map((highlight, index) => (
                <HighlightCard key={`${highlight}-${index}`} text={highlight} index={index} />
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#FFF9E8] px-5 py-14 sm:px-8 sm:py-18 lg:px-10">
        <div
          aria-hidden="true"
          className="absolute left-0 top-10 h-2 w-full bg-[repeating-linear-gradient(90deg,rgba(246,161,26,0.16)_0_18px,transparent_18px_32px)] max-lg:hidden"
        />
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-5 inline-flex rounded-full bg-[#FFF0A6] px-5 py-2 text-sm font-black text-[#5B4214]/78 ring-1 ring-[#F2C94C]/45">
              See, touch, think and do
            </div>
            <h2 className="font-[family-name:var(--font-fredoka)] text-4xl font-black leading-tight sm:text-5xl">
              Children Learn Better When It Feels Clear and Fun
            </h2>
            <p className="mt-4 text-lg font-semibold leading-8 text-[#5B4214]/76">
              The Teacher Eva way keeps learning simple: see, touch, think and do.
            </p>
          </div>

          <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {learningApproach.map((item, index) => (
              <ApproachCard key={`${item.title}-${index}`} {...item} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-[#FFF0A6] via-[#FFF2B3] to-[#FFF2B3] px-5 py-14 sm:px-8 sm:py-18 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-[family-name:var(--font-fredoka)] text-4xl font-black leading-tight sm:text-5xl">
              Practical Learning Materials
            </h2>
            <p className="mt-4 text-lg font-semibold leading-8 text-[#5B4214]/76">
              Two clear series help children build language, thinking and
              everyday skills step by step.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {learningSeries.map((series, index) => (
              <SeriesCard key={`${series.title}-${index}`} {...series} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF2B3] via-[#FFF6C9] to-[#FFF9E8] px-5 py-14 sm:px-8 sm:py-18 lg:px-10">
        <div
          aria-hidden="true"
          className="absolute -left-20 top-12 h-44 w-44 rounded-full bg-[#FFD400]/45 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute -right-24 bottom-8 h-56 w-56 rounded-full bg-[#FFD400]/35 blur-2xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 rounded-[2rem] border border-[#FFB800]/45 bg-[#FFF8D8] p-5 shadow-[0_18px_45px_rgba(255,130,0,0.16)] sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#FF6B00]">
              Teacher Eva story
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-fredoka)] text-4xl font-black leading-tight text-[#5A2E0E] sm:text-5xl">
              Why <span className="text-[#FF8200]">Teacher Eva</span> Started
            </h2>
            <p className="mt-4 max-w-3xl text-lg font-semibold leading-8 text-[#5A2E0E]/76">
              Teacher Eva began with one simple belief: children should not
              only memorise, they should understand, express and enjoy learning.
            </p>

            <ul className="mt-8 space-y-5">
              {teacherEvaStarted.map((reason, index) => (
                <StartedReasonCard key={`${reason.label}-${index}`} {...reason} index={index} />
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[360px]">
            <div
              aria-hidden="true"
              className="absolute -right-6 -top-6 h-24 w-24 rounded-full border-4 border-dashed border-[#FFB800]/75"
            />
            <div
              aria-hidden="true"
              className="absolute -left-6 bottom-8 h-20 w-20 rounded-[1.5rem] bg-[#FFE680]/80"
            />
            <div className="relative rounded-[1.75rem] border-2 border-[#FFB800]/70 bg-[#FFD400] p-5 shadow-[10px_10px_0_rgba(255,212,0,0.2)]">
              <div className="rounded-[1.35rem] bg-[#FFF2B3] p-8 text-center">
                <Image
                  src={logo}
                  alt="Teacher Eva"
                  className="mx-auto h-auto w-full max-w-[220px]"
                />
                <div className="mt-7 rounded-[1rem] bg-white/80 p-4">
                  <p className="font-[family-name:var(--font-fredoka)] text-2xl font-black leading-tight text-[#5A2E0E]">
                    Observe, think, express and practise.
                  </p>
                  <p className="mt-2 text-sm font-bold leading-6 text-[#FF6B00]">
                    A clearer way for little learners to grow.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-[#FFF9E8] via-[#FFF9E8] to-[#FFFDF3] px-5 py-12 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-5 rounded-[1.25rem] bg-[#FFF9E8] px-6 py-6 text-center shadow-[0_14px_30px_rgba(121,91,24,0.09)] ring-1 ring-[#E9C46A]/45 md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-black leading-tight">
              Ready to choose learning materials?
            </h2>
            <p className="mt-2 text-base font-semibold leading-7 text-[#5B4214]/74">
              Browse the ready-stock collection or message Eva for guidance.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-[#F6A11A] px-7 py-3 text-base font-black text-white shadow-[0_7px_0_rgba(121,91,24,0.14)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6A11A]"
          >
            Browse Products
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
