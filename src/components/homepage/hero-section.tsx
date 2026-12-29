
import Link from "next/link";

const benefits = [
  ["▣", "Structured Learning"],
  ["✓", "Exam-focused Preparation"],
  ["◇", "Concept Clarity"],
  ["▥", "Practice & Progress"],
];

function HeroContent() {
  return (
    <div className="w-full max-w-[610px]">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-200 sm:text-xs sm:tracking-[0.22em] lg:text-sm">
        Small Steps. Bigger Horizons.
      </p>

      <h1 className="mt-2 max-w-[610px] text-[34px] font-extrabold leading-[1.04] tracking-tight text-white sm:text-[40px] lg:text-[46px]">
        Your Personal Navigator Through the{" "}
        <span className="text-sky-300">CS Ocean</span>
      </h1>

      <p className="mt-3 text-base font-medium leading-5 text-white sm:text-lg sm:leading-6 lg:text-xl">
        Explore. Learn. Practice. Master Computer Science.
      </p>

      <p className="mt-3 max-w-[540px] text-[13px] leading-5 text-slate-100 sm:text-sm sm:leading-6 lg:text-base">
        Navigate Computer Science from college studies to competitive exams,
        programming, and beyond — with a clear path for every stage of your
        journey.
      </p>

      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
        <Link
          href="#choose-your-direction"
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg transition hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 focus:ring-offset-slate-950 sm:min-h-12 sm:px-6 sm:py-3 sm:text-base"
        >
          Start Learning
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </Link>

        <Link
          href="/subjects"
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/50 bg-slate-950/35 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-slate-950/55 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-950 sm:min-h-12 sm:px-6 sm:py-3 sm:text-base"
        >
          Explore Subjects
        </Link>
      </div>

      <div className="mt-4 grid max-w-[300px] grid-cols-2 gap-x-2 gap-y-2 lg:mt-4 lg:gap-y-2">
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
    </div>
  );
}

function HeroArtwork() {
  return (
    <img
      src="/assets/homepage/hero/cs-compass-ocean-hero.png"
      alt="CS Compass ocean of Computer Science subjects"
      className="block h-auto w-full"
    />
  );
}

export function HeroSection() {
  return (
    <section className="bg-slate-950 text-white">
      {/* DESKTOP — 1024px and above */}
      <div className="relative hidden min-h-[430px] overflow-hidden lg:block xl:aspect-[2048/744] xl:min-h-0">
        <HeroArtwork />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/25 to-transparent" />

        <div className="absolute inset-0">
          <div className="mx-auto flex h-full w-full max-w-7xl items-center px-6 sm:px-8 lg:px-10">
            <HeroContent />
          </div>
        </div>
      </div>

      {/* TABLET — 768px to 1023px */}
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

      {/* MOBILE — below 768px */}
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
