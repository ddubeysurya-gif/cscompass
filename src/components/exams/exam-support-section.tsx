const steps = [
  {
    title: "Understand",
    description: "Understand the examination, its structure and requirements.",
  },
  {
    title: "Analyze",
    description: "Study syllabus, PYQs and available examination patterns.",
  },
  {
    title: "Build Knowledge",
    description:
      "Connect examination requirements with reusable Computer Science knowledge.",
  },
  {
    title: "Apply",
    description:
      "Use an exam-specific lens to approach concepts in the right context.",
  },
  {
    title: "Practice",
    description:
      "Apply what you learn through focused examination practice.",
  },
];

export function ExamSupportSection() {
  return (
    <section className="bg-slate-950 px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-300">
            How CS Compass Supports Exam Preparation
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Understand. Analyze. Build Knowledge. Apply. Practice.
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-300">
            The competitive exam experience connects examination information,
            analysis, canonical Computer Science knowledge, exam-specific
            context and practice.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
            >
              <p className="text-xs font-bold text-sky-300">
                {String(index + 1).padStart(2, "0")}
              </p>

              <h3 className="mt-3 text-lg font-bold">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}