import type { SubjectCategory } from "./subject-data";

type CategoryNavigationProps = {
  categories: SubjectCategory[];
};

function getCategoryId(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function CategoryNavigation({
  categories,
}: CategoryNavigationProps) {
  return (
    <nav aria-label="Browse subjects by category">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <a
            key={category.name}
            href={`#${getCategoryId(category.name)}`}
            className="shrink-0 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950"
          >
            {category.name}
          </a>
        ))}
      </div>
    </nav>
  );
}