import { Breadcrumb } from "@/components/ui/breadcrumb";
import { PageContainer } from "@/components/ui/page-container";
import { PageShell } from "@/components/ui/page-shell";
import { CategoryNavigation } from "@/components/subjects/category-navigation";
import { SubjectCategorySection } from "@/components/subjects/subject-category-section";
import { SubjectSearch } from "@/components/subjects/subject-search";
import { SubjectsHero } from "@/components/subjects/subjects-hero";
import { subjectCategories, subjects } from "@/components/subjects/subject-data";

export default function SubjectsPage() {
  return (
    <PageShell>
      <SubjectsHero />

      <PageContainer>
        <div className="py-8">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Subjects" },
            ]}
          />
        </div>

        <div className="pb-20">
          <SubjectSearch subjects={subjects} />

          <div className="mt-12">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                Browse by Category
              </h2>

              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                Explore subjects through broad areas of Computer Science.
              </p>
            </div>

            <CategoryNavigation categories={subjectCategories} />
          </div>

          <div className="mt-14 space-y-16">
            {subjectCategories.map((category) => (
              <SubjectCategorySection
                key={category.name}
                category={category}
              />
            ))}
          </div>
        </div>
      </PageContainer>
    </PageShell>
  );
}