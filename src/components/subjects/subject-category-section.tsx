import { SubjectCard } from "./subject-card";
import type { SubjectCategory } from "./subject-data";

type SubjectCategorySectionProps = {
  category: SubjectCategory;
};

export function SubjectCategorySection({
  category,
}: SubjectCategorySectionProps) {
  return (
    <section
      id={category.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")}
      className="scroll-mt-28"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          {category.name}
        </h2>

        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
          {category.description}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {category.subjects.map((subject) => (
          <SubjectCard key={subject.slug} subject={subject} />
        ))}
      </div>
    </section>
  );
}