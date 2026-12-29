import Image from "next/image";

export function PyqHero() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div className="relative min-h-[420px] w-full sm:min-h-[480px] lg:min-h-[560px]">
        <Image
          src="/assets/pyq/hero/pyq-library-hero.png"
          alt="CS Compass PYQ Library ocean world with examination islands"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/35 to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[420px] max-w-7xl items-center px-5 py-14 sm:min-h-[480px] sm:px-8 lg:min-h-[560px] lg:px-12">
          <div className="max-w-2xl text-white">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-200 sm:text-base">
              Previous Year Questions
            </p>

            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Find the Computer Science papers{" "}
              <span className="text-sky-300">you want to practice.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/90 sm:text-lg sm:leading-8">
              Explore original previous-year examination papers by examination,
              paper, and year — and use them to understand patterns, practice
              questions, and strengthen your preparation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}