import { notFound } from "next/navigation";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import { PageShell } from "@/components/ui/page-shell";
import { CollegeStudiesHero } from "@/components/college-studies/college-studies-hero";
import { ProgrammeCard } from "@/components/college-studies/programme-card";

import {
  academicPeriods,
  curricula,
  programmes,
  universities,
} from "@/lib/college-studies";

export const metadata = {
  title: "IGNOU Programmes | College Studies | CS Compass",
  description:
    "Explore IGNOU BCA and MCA programmes, curricula, semesters, courses and learning resources.",
};

export default function IgnouPage() {
  const university = universities.find(
    (item) => item.slug === "ignou",
  );

  if (!university) {
    notFound();
  }

  const universityProgrammes = programmes.filter(
    (programme) => programme.universityId === university.id,
  );

  return (
    <PageShell>
      <CollegeStudiesHero
        eyebrow="College Studies / IGNOU"
        title="Indira Gandhi National Open University"
        description="Choose your programme to explore its curriculum, academic structure, courses, syllabus and connected learning resources."
      />

      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "College Studies", href: "/college-studies" },
            { label: "IGNOU" },
          ]}
        />

        <section className="mt-10">
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950">
              Choose Your Programme
            </h2>

            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
              Select BCA or MCA to explore the corresponding IGNOU programme
              structure. Both programmes are presented under Open and
              Distance Learning (ODL).
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {universityProgrammes.map((programme) => {
              const curriculum = curricula.find(
                (item) => item.programmeId === programme.id,
              );

              if (!curriculum) {
                return null;
              }

              const programmePeriods = academicPeriods.filter(
                (period) => period.curriculumId === curriculum.id,
              );

              return (
                <ProgrammeCard
                  key={programme.id}
                  programme={programme}
                  curriculum={curriculum}
                  academicPeriods={programmePeriods}
                />
              );
            })}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            About This University Catalogue
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Programme information is maintained against official IGNOU source
            documents. Curriculum versions and verification status are shown
            separately so that older and newer academic structures are not
            silently mixed.
          </p>
        </section>
      </div>
    </PageShell>
  );
}