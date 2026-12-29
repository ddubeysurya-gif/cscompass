
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import { PageShell } from "@/components/ui/page-shell";
import { CollegeStudiesHero } from "@/components/college-studies/college-studies-hero";

import {
  academicPeriods,
  courses,
  curricula,
  getCourseStudyNotes,
  ignouSourceReferences,
  programmes,
  syllabusTopics,
  syllabusUnits,
} from "@/lib/college-studies";

type CoursePageProps = {
  params: Promise<{
    programme: string;
    courseCode: string;
  }>;
};

function normalizeCourseCode(code: string) {
  return code.toLowerCase();
}

export function generateStaticParams() {
  return programmes
    .filter((programme) => programme.universityId === "ignou")
    .flatMap((programme) => {
      const curriculum = curricula.find(
        (item) => item.programmeId === programme.id
      );

      if (!curriculum) return [];

      return courses
        .filter((course) => course.curriculumId === curriculum.id)
        .map((course) => ({
          programme: programme.slug,
          courseCode: normalizeCourseCode(course.code),
        }));
    });
}

export async function generateMetadata({ params }: CoursePageProps) {
  const { programme: programmeSlug, courseCode } = await params;

  const programme = programmes.find(
    (item) =>
      item.slug === programmeSlug &&
      item.universityId === "ignou"
  );

  if (!programme) {
    return { title: "Course Not Found | CS Compass" };
  }

  const curriculum = curricula.find(
    (item) => item.programmeId === programme.id
  );

  const course = courses.find(
    (item) =>
      item.curriculumId === curriculum?.id &&
      normalizeCourseCode(item.code) === courseCode
  );

  if (!course) {
    return { title: "Course Not Found | CS Compass" };
  }

  return {
    title: `${course.code} - ${course.title} | CS Compass`,
    description: `Explore the ${course.code} official IGNOU syllabus and course-specific study notes.`,
  };
}

export default async function CoursePage({
  params,
}: CoursePageProps) {
  const {
    programme: programmeSlug,
    courseCode,
  } = await params;

  const programme = programmes.find(
    (item) =>
      item.slug === programmeSlug &&
      item.universityId === "ignou"
  );

  if (!programme) notFound();

  const curriculum = curricula.find(
    (item) => item.programmeId === programme.id
  );

  if (!curriculum) notFound();

  const course = courses.find(
    (item) =>
      item.curriculumId === curriculum.id &&
      normalizeCourseCode(item.code) === courseCode
  );

  if (!course) notFound();

  const period = academicPeriods.find(
    (item) => item.id === course.academicPeriodId
  );

  const source = ignouSourceReferences.find(
    (item) =>
      item.id === course.sourceReferenceId ||
      item.id === curriculum.sourceReferenceId
  );

  const units = syllabusUnits
    .filter((item) => item.courseId === course.id)
    .sort((a, b) => a.order - b.order);

  const studyNotes = getCourseStudyNotes(course.id);

  return (
    <PageShell>
      <CollegeStudiesHero
        eyebrow={`College Studies / IGNOU / ${programme.code} / ${course.code}`}
        title={course.title}
        description={`${course.code} · ${course.credits} credits · ${course.courseType}`}
      />

      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "College Studies", href: "/college-studies" },
            { label: "IGNOU", href: "/college-studies/ignou" },
            {
              label: programme.slug.toUpperCase(),
              href: `/college-studies/ignou/${programme.slug}`,
            },
            { label: course.code },
          ]}
        />

        {/* Course Overview */}
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
                {course.code}
              </p>

              <h2 className="mt-2 text-2xl font-bold text-slate-950">
                Course Overview
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                IGNOU · {programme.name} · {programme.deliveryMode}
              </p>
            </div>

            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
              Syllabus verification pending
            </span>
          </div>

          <div className="mt-6 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-sm text-slate-500">Course code</p>
              <p className="mt-1 font-semibold text-slate-900">
                {course.code}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Credits</p>
              <p className="mt-1 font-semibold text-slate-900">
                {course.credits}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Course type</p>
              <p className="mt-1 font-semibold capitalize text-slate-900">
                {course.courseType}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Academic period</p>
              <p className="mt-1 font-semibold text-slate-900">
                {period?.label ?? "Not specified"}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5">
            <p className="text-sm text-slate-500">
              Curriculum version
            </p>

            <p className="mt-1 font-semibold text-slate-900">
              {curriculum.version}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Academic session: {curriculum.academicSession}
            </p>
          </div>

          {source && (
            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="text-sm font-semibold text-slate-900">
                Official programme source
              </p>

              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex text-sm font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900"
              >
                {source.title}
              </a>

              <p className="mt-2 text-xs text-slate-500">
                Published: {source.publishedAt ?? "Not specified"} ·
                Accessed: {source.accessedAt}
              </p>
            </div>
          )}
        </section>

        {/* Official IGNOU Syllabus */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold text-slate-950">
            Official IGNOU Syllabus
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            The syllabus is organised according to the official IGNOU
            course structure. Unit and topic details will be published
            after verification against the applicable study material.
          </p>

          {units.length > 0 ? (
            <div className="mt-6 space-y-5">
              {units.map((unit) => {
                const topics = syllabusTopics
                  .filter((topic) => topic.unitId === unit.id)
                  .sort((a, b) => a.order - b.order);

                return (
                  <section
                    key={unit.id}
                    className="rounded-2xl border border-slate-200 bg-white p-6"
                  >
                    <h3 className="text-lg font-bold text-slate-950">
                      {unit.code ? `${unit.code} — ` : ""}
                      {unit.title}
                    </h3>

                    {topics.length > 0 ? (
                      <ol className="mt-5 list-decimal space-y-2 pl-6 text-sm leading-6 text-slate-700">
                        {topics.map((topic) => (
                          <li key={topic.id}>
                            {topic.title}
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <p className="mt-4 text-sm text-slate-500">
                        Detailed topic information is not yet available.
                      </p>
                    )}
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8">
              <p className="font-semibold text-slate-800">
                Official syllabus not yet added
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                The course syllabus will be added after checking the
                applicable IGNOU source document.
              </p>
            </div>
          )}
        </section>

        {/* IGNOU Study Notes */}
        <section className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
                Course-specific learning resources
              </p>

              <h2 className="mt-2 text-2xl font-bold text-slate-950">
                IGNOU Study Notes
              </h2>
            </div>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-700">
              {studyNotes?.status.replaceAll("-", " ") ??
                "Not started"}
            </span>
          </div>

          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
            These notes are developed separately using official IGNOU
            study material. Their structure will follow the prescribed
            blocks, units and topics of this course.
          </p>

          {studyNotes && studyNotes.blocks.length > 0 ? (
            <div className="mt-6 space-y-6">
              {studyNotes.blocks.map((block) => (
                <section
                  key={block.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <h3 className="text-xl font-bold text-slate-950">
                    {block.title}
                  </h3>

                  <div className="mt-5 space-y-4">
                    {block.units.map((unit) => (
                      <div
                        key={unit.id}
                        className="rounded-xl border border-slate-100 p-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <h4 className="font-semibold text-slate-900">
                              {unit.code
                                ? `${unit.code} — `
                                : ""}
                              {unit.title}
                            </h4>

                            <p className="mt-1 text-xs text-slate-500">
                              {unit.topics.length} syllabus topics
                            </p>
                          </div>

                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium capitalize text-slate-700">
                            {unit.status.replaceAll("-", " ")}
                          </span>
                        </div>

                        {unit.topics.length > 0 && (
                          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
                            {unit.topics.map((topic) => (
                              <li key={topic.id}>
                                {topic.title}
                              </li>
                            ))}
                          </ul>
                        )}

                        {unit.noteFilePath ? (
                          <p className="mt-3 text-sm text-blue-700">
                            Study note file: {unit.noteFilePath}
                          </p>
                        ) : (
                          <p className="mt-3 text-xs text-slate-500">
                            Notes not prepared yet.
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8">
              <h3 className="font-semibold text-slate-900">
                Study notes are not available yet
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Notes will be added after reviewing the official IGNOU
                study material for this course.
              </p>
            </div>
          )}
        </section>

        {/* Back Navigation */}
        <div className="mt-10">
          <Link
            href={`/college-studies/ignou/${programme.slug}`}
            className="text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            ← Back to {programme.slug.toUpperCase()} programme
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
