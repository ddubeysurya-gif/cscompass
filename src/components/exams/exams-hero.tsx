import Link from "next/link";

const benefits = [
  ["▣", "Exam-wise Syllabus"],
  ["✓", "Previous Year Questions"],
  ["◇", "Mock Tests & Practice"],
  ["▥", "Preparation Strategies"],
];

function HeroContent() {
  return (
    <div className="w-full max-w-[610px]">
      {/* Eyebrow */}
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-200 sm:text-xs sm:tracking-[0.22em] lg:text-sm">
        Competitive Exams (Computer Science)
      </p>

      {/* Main heading */}
      <h1 className="mt-2 max-w-[610px] text-[34px] font-extrabold leading-[1.04] tracking-tight text-white sm:text-[40px] lg:text-[46px]">
        Your Complete{" "}
        <span className="block text-sky-300">CS Exam Navigator</span>
      </h1>

      {/* Description */}
      <p className="mt-4 max-w-[410px] text-[13px] leading-5 text-slate-100 sm:text-sm sm:leading-6 lg:text-base">
        Explore exam-wise syllabus, PYQs, notes, mock tests and preparation
        strategies for all major Computer Science competitive exams — in one
        place. Learn systematically, practice effectively, and stay focused on
        your academic, teaching, and career goals in Computer Science.
      </p>

      {/* Four hero principles */}
      <div className="mt-5 grid max-w-[400px] grid-cols-2 gap-x-5 gap-y-2.5">
        {benefits.map(([icon, label]) => (
          <div
            key={label}
            className="flex min-w-0 items-center gap-2.5 text-sm font-semibold leading-5 text-white"
          >
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-500/20 text-sm font-bold text-sky-200"
            >
              {icon}
            </span>

            <span className="min-w-0">{label}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-5">
        <Link
          href="#examinations"
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg transition hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 focus:ring-offset-slate-950 sm:min-h-12 sm:px-6 sm:py-3 sm:text-base"
        >
          Start Exploring
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </Link>
      </div>
    </div>
  );
}

function HeroArtwork() {
  return (
    <img
      src="/assets/exams/exam-hero.png"
      alt="Competitive Computer Science examinations represented as destinations across the CS Compass ocean"
      className="block h-auto w-full"
    />
  );
}

export function ExamsHero() {
  return (
    <section className="bg-slate-950 text-white">
      {/* =========================================================
          DESKTOP — 1024px and above
          ========================================================= */}
      <div className="relative hidden min-h-[430px] overflow-hidden lg:block xl:aspect-[2048/744] xl:min-h-0">
        <HeroArtwork />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/35 to-transparent" />

        <div className="absolute inset-0">
          <div className="mx-auto flex h-full w-full max-w-7xl items-center px-6 sm:px-8 lg:px-10">
            <HeroContent />
          </div>
        </div>
      </div>

      {/* =========================================================
          TABLET — 768px to 1023px
          ========================================================= */}
      <div className="hidden md:block lg:hidden">
        <div className="relative w-full overflow-hidden">
          <HeroArtwork />
        </div>

        <div className="bg-slate-950 px-6 py-8 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <HeroContent />
          </div>
        </div>
      </div>

      {/* =========================================================
          MOBILE — below 768px
          ========================================================= */}
      <div className="md:hidden">
        <div className="relative w-full overflow-hidden bg-slate-950">
          <HeroArtwork />
        </div>

        <div className="bg-slate-950 px-4 py-6 sm:px-5 sm:py-7">
          <HeroContent />
        </div>
      </div>
    </section>
  );
}