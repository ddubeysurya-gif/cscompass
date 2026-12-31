import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { MarkdownMasterNote } from "@/components/subjects/knowledge/master-notes/markdown-master-note";

import {
  subjects,
  getSubjectBySlug,
} from "@/components/subjects/subject-data";



import {
  getChapterSlug,
  getSectionSlug,
  type NavigationChapter,
} from "@/components/subjects/knowledge/knowledge-navigation";

import { Breadcrumb } from "@/components/ui/breadcrumb";

import { chaptersBySlug } from "@/components/subjects/knowledge/knowledge-catalogue";
import { LearningActivityTracker } from "@/components/learning-activity/learning-activity-tracker";

type ChapterPageProps = {
  params: Promise<{
    slug: string;
    chapter: string;
  }>;
};



function getChapter(
  subjectSlug: string,
  chapterParam: string,
): NavigationChapter | undefined {
  const chapters = chaptersBySlug[subjectSlug];

  if (!chapters) {
    return undefined;
  }

  return chapters.find(
    (chapter) => getChapterSlug(chapter) === chapterParam,
  );
}

export function generateStaticParams() {
  return subjects.flatMap((subject) => {
    const chapters = chaptersBySlug[subject.slug] ?? [];

    return chapters.map((chapter) => ({
      slug: subject.slug,
      chapter: getChapterSlug(chapter),
    }));
  });
}

export async function generateMetadata({
  params,
}: ChapterPageProps): Promise<Metadata> {
  const { slug, chapter: chapterParam } = await params;

  const subject = getSubjectBySlug(slug);

  if (!subject) {
    return {};
  }

  const chapter = getChapter(subject.slug, chapterParam);

  if (!chapter) {
    return {};
  }

  return {
    title: `Chapter ${chapter.number}: ${chapter.title} | ${subject.name} | CS Compass`,
    description: `Study Chapter ${chapter.number} — ${chapter.title} in ${subject.name}. Explore structured Computer Science learning materials on CS Compass.`,
    alternates: {
      canonical: `/subjects/${subject.slug}/${getChapterSlug(chapter)}`,
    },
  };
}

export default async function SubjectChapterPage({
  params,
}: ChapterPageProps) {
  const { slug, chapter: chapterParam } = await params;

  const subject = getSubjectBySlug(slug);

  if (!subject) {
    notFound();
  }

  const chapter = getChapter(subject.slug, chapterParam);

  if (!chapter) {
    notFound();
  }

  const isChapterZero = String(chapter.number) === "0";

  const roadmapPath =
    isChapterZero &&
    subject.slug === "computer-science-fundamentals"
      ? path.join(
          process.cwd(),
          "src",
          "content",
          "guides",
          "computer-science-fundamentals",
          "an-outline-of-our-study.md",
        )
      : isChapterZero &&
          subject.slug === "web-technologies"
        ? path.join(
            process.cwd(),
            "src",
            "content",
            "guides",
            "web-technologies",
            "an-outline-of-our-study.md",
          )
        : null;

  const roadmapContent = roadmapPath
    ? await readFile(roadmapPath, "utf8")
    : null;

  return (
    <main className="min-h-screen bg-white">
      <LearningActivityTracker
  activity={{
    id: `chapter:${subject.slug}:${getChapterSlug(chapter)}`,
    type: "chapter",
    title: `${subject.name} — Chapter ${chapter.number}: ${chapter.title}`,
    href: `/subjects/${subject.slug}/${getChapterSlug(chapter)}`,
  }}
/>
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <Breadcrumb
            items={[
              {
                label: "Subjects",
                href: "/subjects",
              },
              {
                label: subject.name,
                href: `/subjects/${subject.slug}`,
              },
              {
                label: `Chapter ${chapter.number}`,
              },
            ]}
          />

          <div className="mt-8 max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
              {subject.name}
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Chapter {chapter.number} — {chapter.title}
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              Explore the sections of this chapter in a structured sequence.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-8">

        {isChapterZero && roadmapContent && (
          <div className="mb-12">
            <MarkdownMasterNote content={roadmapContent} />
          </div>
        )}


{subject.slug === "database-management-systems" &&
  String(chapter.number) === "7" && (
  <div className="mb-12 grid gap-5 md:grid-cols-2">
    <Link
      href="/subjects/database-management-systems/chapter-7-relational-database-design/master-notes/normalization"
      className="group block rounded-2xl border border-blue-200 bg-blue-50/60 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-md"
    >
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue-700">
        Master Note
      </p>

      <h2 className="mt-3 text-xl font-semibold text-slate-950">
        Normalization in Relational Databases
      </h2>

      <p className="mt-3 leading-7 text-slate-600">
        Learn functional dependencies, decomposition, 1NF, 2NF, 3NF and BCNF
        from the foundations.
      </p>

      <p className="mt-5 text-sm font-semibold text-blue-700">
        Study Normalization →
      </p>
    </Link>

    <Link
      href="/subjects/database-management-systems/chapter-7-relational-database-design/revision/last-minute"
      className="group block rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:shadow-md"
    >
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-slate-600">
        Quick Revision
      </p>

      <h2 className="mt-3 text-xl font-semibold text-slate-950">
        Chapter 7 — Last-Minute Revision
      </h2>

      <p className="mt-3 leading-7 text-slate-600">
        Review key definitions, normal-form conditions and decomposition
        properties before an exam.
      </p>

      <p className="mt-5 text-sm font-semibold text-blue-700">
        Revise Chapter 7 →
      </p>
    </Link>
          </div>
        )}

        {chapter.sections.length > 0 ? (
          <>
            <div className="mb-10">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
                Chapter Sections
              </p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                {chapter.title}
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {chapter.sections.map((section) => (
                <Link
                  key={String(section.number)}
                  href={`/subjects/${subject.slug}/${getChapterSlug(chapter)}/${getSectionSlug(section)}`}
                  className="group block rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:shadow-md"
                >
                  <p className="text-sm font-bold text-blue-700">
                    Section {section.number}
                  </p>

                  <h3 className="mt-3 text-lg font-medium leading-7 text-slate-950">
  {section.title}
</h3>

{section.subsections && section.subsections.length > 0 ? (
  <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4">
    {section.subsections.map((subsection) => (
      <li
        key={String(subsection.number)}
        className="text-sm leading-6 text-slate-600"
      >
        <span className="mr-2 font-semibold text-blue-700">
          {subsection.number}
        </span>
        {subsection.title}
      </li>
    ))}
  </ul>
) : null}

<p className="mt-5 text-sm font-semibold text-slate-600 transition-colors group-hover:text-blue-700">
  Explore Section →
</p>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <p className="text-sm text-slate-500">
              This chapter is currently represented at the chapter level in
              the selected source index.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
