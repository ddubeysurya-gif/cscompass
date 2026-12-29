import { Breadcrumb } from "@/components/ui/breadcrumb";
import { PageShell } from "@/components/ui/page-shell";
import { CollegeStudiesHero } from "@/components/college-studies/college-studies-hero";
import { UniversityCard } from "@/components/college-studies/university-card";
import { universities } from "@/lib/college-studies";

export const metadata = {
  title: "College Studies | CS Compass",
  description:
    "Explore university programmes, curricula and Computer Science learning resources on CS Compass.",
};

export default function CollegeStudiesPage() {
  return (
    <PageShell>
      <CollegeStudiesHero
        title="Your University Learning Journey Starts Here"
        description="Explore university programmes through structured curricula, courses, syllabus topics and connected learning resources."
      />

      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "College Studies" },
          ]}
        />

        <section className="mt-10">
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950">
              Choose Your University
            </h2>

            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
              Start by selecting your university. You can then explore the
              programmes and their academic structures.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {universities.map((university) => (
              <UniversityCard
                key={university.id}
                university={university}
              />
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            How College Studies Works
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Choose a university, select your programme, explore its curriculum
            and courses, and connect syllabus topics with relevant CS Compass
            learning resources.
          </p>
        </section>
      </div>
    </PageShell>
  );
}