const steps = [
  {
    number: "01",
    title: "Choose",
    description: "Choose the direction that matches your goal.",
  },
  {
    number: "02",
    title: "Understand",
    description: "Understand the subject, roadmap, and learning requirements.",
  },
  {
    number: "03",
    title: "Learn",
    description: "Build knowledge through structured concepts and resources.",
  },
  {
    number: "04",
    title: "Practice",
    description: "Apply what you learn through questions and practice.",
  },
  {
    number: "05",
    title: "Master",
    description: "Strengthen your understanding through revision and depth.",
  },
  {
    number: "06",
    title: "Progress",
    description: "Continue learning, revisit concepts, and choose your next learning goal.",
  },
];

export function MethodSection() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-600">
            The CS Compass Method
          </p>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            A clear journey from learning to progress
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            CS Compass connects the important stages of your Computer Science
            journey instead of treating them as separate pieces.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <span className="text-sm font-bold text-sky-600">
                {step.number}
              </span>

              <h3 className="mt-4 text-xl font-bold text-slate-900">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}