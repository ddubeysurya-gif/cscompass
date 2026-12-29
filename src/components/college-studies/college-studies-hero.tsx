type CollegeStudiesHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export function CollegeStudiesHero({
  eyebrow = "College Studies",
  title,
  description,
}: CollegeStudiesHeroProps) {
  return (
    <section className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
            {eyebrow}
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            {title}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}