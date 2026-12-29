
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import { PageShell } from "@/components/ui/page-shell";
import { CollegeStudiesHero } from "@/components/college-studies/college-studies-hero";

import {
  academicPeriods,
  courses,
  curricula,
  ignouSourceReferences,
  programmes,
} from "@/lib/college-studies";

type ProgrammePageProps = {
  params: Promise<{ programme: string }>;
};

export function generateStaticParams() {
  return programmes
    .filter((programme) => programme.universityId === "ignou")
    .map((programme) => ({
      programme: programme.slug,
    }));
}

export async function generateMetadata({
  params,
}: ProgrammePageProps) {
  const { programme: slug } = await params;

  const programme = programmes.find(
    (item) => item.slug === slug && item.universityId === "ignou",
  );

  if (!programme) {
    return { title: "Programme Not Found | CS Compass" };
  }

  return {
    title: `${programme.slug.toUpperCase()} | IGNOU | CS Compass`,
    description: `Explore ${programme.name}, its curriculum, semesters and courses.`,
  };
}

export default async function ProgrammePage({
  params,
}: ProgrammePageProps) {
  const { programme: slug } = await params;

  const programme = programmes.find(
    (item) => item.slug === slug && item.universityId === "ignou",
  );

  if (!programme) notFound();

  const curriculum = curricula.find(
    (item) => item.programmeId === programme.id,
  );

  if (!curriculum) notFound();

  const source = ignouSourceReferences.find(
    (item) => item.id === curriculum.sourceReferenceId,
  );

  const periods = academicPeriods
    .filter((item) => item.curriculumId === curriculum.id)
    .sort((a, b) => a.order - b.order);

  const programmeCourses = courses.filter(
    (item) => item.curriculumId === curriculum.id,
  );

  return (
    <PageShell>
      <CollegeStudiesHero
        eyebrow={`College Studies / IGNOU / ${programme.code}`}
        title={programme.name}
        description={programme.description ?? ""}
      />

      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "College Studies", href: "/college-studies" },
            { label: "IGNOU", href: "/college-studies/ignou" },
            { label: programme.slug.toUpperCase() },
          ]}
        />

        {/* Programme Overview */}
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
                {programme.code}
              </p>

              <h2 className="mt-2 text-2xl font-bold text-slate-950">
                Programme Overview
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                Indira Gandhi National Open University · {programme.deliveryMode}
              </p>
            </div>

            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
              Curriculum under review
            </span>
          </div>

          <div className="mt-6 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-sm text-slate-500">Curriculum version</p>
              <p className="mt-1 font-semibold text-slate-900">
                {curriculum.version}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Academic session</p>
              <p className="mt-1 font-semibold text-slate-900">
                {curriculum.academicSession}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Academic periods</p>
              <p className="mt-1 font-semibold text-slate-900">
                {periods.length} {curriculum.structureType}
                {periods.length === 1 ? "" : "s"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Total credits</p>
              <p className="mt-1 font-semibold text-slate-900">
                {curriculum.totalCredits}
              </p>
            </div>
          </div>

          {source && (
            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="text-sm font-semibold text-slate-900">
                Official source document
              </p>

              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex text-sm font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900"
              >
                {source.title}
              </a>

              <p className="mt-2 text-xs leading-5 text-slate-500">
                Published: {source.publishedAt ?? "Not specified"} ·
                Last accessed: {source.accessedAt}
              </p>
            </div>
          )}
        </section>

        {/* Programme Structure */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">
            Programme Structure
          </h2>

          <p className="mt-2 mb-6 text-sm leading-6 text-slate-600">
            Explore the academic periods and courses in this curriculum.
            Select a course to view its details and syllabus.
          </p>

          <div className="space-y-6">
            {periods.map((period) => {
              const periodCourses = programmeCourses
                .filter((course) => course.academicPeriodId === period.id)
                .sort((a, b) => a.order - b.order);

              const periodCredits = periodCourses.reduce(
                (total, course) => total + course.credits,
                0,
              );

              return (
                <section
                  key={period.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-5 py-4">
                    <div>
                      <h3 className="font-bold text-slate-950">
                        {period.label}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        {periodCourses.length} courses
                      </p>
                    </div>

                    <p className="text-sm font-semibold text-slate-700">
                      {periodCredits} credits
                    </p>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {periodCourses.map((course) => (
                      <Link
                        key={course.id}
                        href={`/college-studies/ignou/${programme.slug}/courses/${course.code.toLowerCase()}`}
                        className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-blue-50/60"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-blue-700">
                            {course.code}
                          </p>

                          <h4 className="mt-1 font-medium text-slate-900">
                            {course.title}
                          </h4>

                          <p className="mt-1 text-xs capitalize text-slate-500">
                            {course.courseType}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                            {course.credits} credits
                          </span>

                          <span
                            className="text-slate-400"
                            aria-hidden="true"
                          >
                            →
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </section>

        {/* Syllabus Information */}
        <section className="mt-12 rounded-2xl border border-blue-100 bg-blue-50/50 p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Syllabus and Learning Resources
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Detailed syllabus units, topics and links to existing CS Compass
            resources will be populated and verified progressively.
          </p>
        </section>

        <div className="mt-10">
          <Link
            href="/college-studies/ignou"
            className="text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            ← Back to IGNOU programmes
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
