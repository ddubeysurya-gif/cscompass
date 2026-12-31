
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
  type NavigationSection,
} from "@/components/subjects/knowledge/knowledge-navigation";

import { Breadcrumb } from "@/components/ui/breadcrumb";

import { chaptersBySlug } from "@/components/subjects/knowledge/knowledge-catalogue";
import { LearningActivityTracker } from "@/components/learning-activity/learning-activity-tracker";

type SectionPageProps = {
  params: Promise<{
    slug: string;
    chapter: string;
    section: string;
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

function getSection(
  chapter: NavigationChapter,
  sectionParam: string,
): NavigationSection | undefined {
  return chapter.sections.find(
    (section) => getSectionSlug(section) === sectionParam,
  );
}

export function generateStaticParams() {
  return subjects.flatMap((subject) => {
    const chapters = chaptersBySlug[subject.slug] ?? [];

    return chapters.flatMap((chapter) =>
      chapter.sections.map((section) => ({
        slug: subject.slug,
        chapter: getChapterSlug(chapter),
        section: getSectionSlug(section),
      })),
    );
  });
}

export async function generateMetadata({
  params,
}: SectionPageProps): Promise<Metadata> {
  const {
    slug,
    chapter: chapterParam,
    section: sectionParam,
  } = await params;

  const subject = getSubjectBySlug(slug);

  if (!subject) {
    return {};
  }

  const chapter = getChapter(subject.slug, chapterParam);

  if (!chapter) {
    return {};
  }

  const section = getSection(chapter, sectionParam);

  if (!section) {
    return {};
  }

  return {
    title: `${section.number}: ${section.title} | ${subject.name} | CS Compass`,
    description: `Study ${section.number} — ${section.title} in ${subject.name}. Explore structured Computer Science learning materials and master notes on CS Compass.`,
    alternates: {
      canonical: `/subjects/${subject.slug}/${getChapterSlug(chapter)}/${getSectionSlug(section)}`,
    },
  };
}

export default async function SubjectSectionPage({
  params,
}: SectionPageProps) {
  const {
    slug,
    chapter: chapterParam,
    section: sectionParam,
  } = await params;

  const subject = getSubjectBySlug(slug);

  if (!subject) {
    notFound();
  }

  const chapter = getChapter(subject.slug, chapterParam);

  if (!chapter) {
    notFound();
  }

  const section = getSection(chapter, sectionParam);

  if (!section) {
    notFound();
  }

  // Existing subsection data; no notes or routes are created here.
  const subsections = section.subsections ?? [];
  const readingGroups = section.readingGroups ?? [];

  // Keep navigation in the subject's existing syllabus order.
  const subjectChapters = chaptersBySlug[subject.slug] ?? [];

  const orderedSections = subjectChapters.flatMap((currentChapter) =>
    currentChapter.sections.map((currentSection) => ({
      chapter: currentChapter,
      section: currentSection,
    })),
  );

  const currentSectionIndex = orderedSections.findIndex(
    (item) =>
      getChapterSlug(item.chapter) === chapterParam &&
      getSectionSlug(item.section) === sectionParam,
  );

  const previousSection =
    currentSectionIndex > 0
      ? orderedSections[currentSectionIndex - 1]
      : null;

  const nextSection =
    currentSectionIndex >= 0 &&
    currentSectionIndex < orderedSections.length - 1
      ? orderedSections[currentSectionIndex + 1]
      : null;

  // Identify the pilot topic for its Related Concepts cards.
  const isCsfTopic =
    slug === "computer-science-fundamentals" &&
    String(section.number) === "1.1" &&
    section.title ===
      "Meaning, scope and objectives of computer science";

  // Load a Master Note by its stable section ID.
  // Missing note files show the existing preparation state.
  const masterNoteContent = section.id
    ? await readFile(
        path.join(
          process.cwd(),
          "src",
          "content",
          "master-notes",
          subject.slug,
          `${section.id}.md`,
        ),
        "utf8",
      ).catch((error: NodeJS.ErrnoException) => {
        if (error.code === "ENOENT") {
          return null;
        }

        throw error;
      })
    : null;

  // Chapter 0 guide content.
  // All six Web Technologies sections use the same approved guide.
  const isCsfRoadmap =
    slug === "computer-science-fundamentals" &&
    String(chapter.number) === "0" &&
    String(section.number) === "0.1" &&
    section.title === "An Outline of Our Study";

  const isWebTechnologiesRoadmap =
    slug === "web-technologies" &&
    String(chapter.number) === "0";

  const isChapterZeroRoadmap =
    isCsfRoadmap || isWebTechnologiesRoadmap;

  const roadmapPath = isCsfRoadmap
    ? path.join(
        process.cwd(),
        "src",
        "content",
        "guides",
        "computer-science-fundamentals",
        "an-outline-of-our-study.md",
      )
    : isWebTechnologiesRoadmap
      ? path.join(
          process.cwd(),
          "src",
          "content",
          "guides",
          "web-technologies",
          "an-outline-of-our-study.md",
        )
      : null;

  const guideContent = roadmapPath
    ? await readFile(roadmapPath, "utf8")
    : null;

  let roadmapContent: string | null = guideContent;

  if (isWebTechnologiesRoadmap && guideContent) {
    const guideLines = guideContent.split(/\r?\n/);

    const escapedSectionNumber = String(section.number).replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&",
    );

    const sectionHeadingIndex = guideLines.findIndex((line) =>
      new RegExp(
        `^##\\s+${escapedSectionNumber}(?:\\s|$)`,
      ).test(line),
    );

    if (sectionHeadingIndex === -1) {
      throw new Error(
        `Chapter 0 guide heading not found for section ${section.number}`,
      );
    }

    const nextSectionHeadingIndex = guideLines.findIndex(
      (line, index) =>
        index > sectionHeadingIndex &&
        /^##\s+0\.\d+\b/.test(line),
    );

    const sectionEndIndex =
      nextSectionHeadingIndex === -1
        ? guideLines.length
        : nextSectionHeadingIndex;

    roadmapContent = guideLines
      .slice(sectionHeadingIndex, sectionEndIndex)
      .join("\n")
      .trim();
  }

  const isMasterNoteActivity =
    Boolean(masterNoteContent) && !isChapterZeroRoadmap;

  const sectionActivity = {
    id: isMasterNoteActivity
      ? `master-note:${subject.slug}:${section.id}`
      : `section:${subject.slug}:${chapterParam}:${sectionParam}`,
    type: isMasterNoteActivity
      ? ("master-note" as const)
      : ("section" as const),
    title: isMasterNoteActivity
      ? `${subject.name} — ${section.title}`
      : `${subject.name} — Section ${section.number}: ${section.title}`,
    href: `/subjects/${subject.slug}/${chapterParam}/${sectionParam}`,
  };

  // Keep the existing Related Concepts selection for CSF01-T01.
  const relatedConceptNumbers = ["1.2", "1.5", "1.6"];

  const relatedConcepts = isCsfTopic
    ? chapter.sections.filter((item) =>
        relatedConceptNumbers.includes(String(item.number)),
      )
    : [];

  const sectionNavigation = (
    <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
      <div className="flex flex-wrap gap-4">
        <Link
          href={`/subjects/${subject.slug}/${getChapterSlug(chapter)}`}
          className="inline-flex items-center text-sm font-semibold text-slate-600 transition hover:text-blue-700"
        >
          ← Back to Chapter {chapter.number}
        </Link>

        <Link
          href={`/subjects/${subject.slug}`}
          className="inline-flex items-center text-sm font-semibold text-slate-600 transition hover:text-blue-700"
        >
          {subject.name}
        </Link>
      </div>

      <div className="flex flex-wrap gap-3">
        {previousSection ? (
          <Link
            href={`/subjects/${subject.slug}/${getChapterSlug(previousSection.chapter)}/${getSectionSlug(previousSection.section)}`}
            className="inline-flex items-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-700"
          >
            ← Previous
          </Link>
        ) : null}

        {nextSection ? (
          <Link
            href={`/subjects/${subject.slug}/${getChapterSlug(nextSection.chapter)}/${getSectionSlug(nextSection.section)}`}
            className="inline-flex items-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Next →
          </Link>
        ) : null}
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-white">
      <LearningActivityTracker activity={sectionActivity} />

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
                href: `/subjects/${subject.slug}/${getChapterSlug(chapter)}`,
              },
              {
                label: `Section ${section.number}`,
              },
            ]}
          />

          <div className="mt-8 max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
              Section {section.number}
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              {section.title}
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              This is the canonical CS Compass learning section for{" "}
              {section.number} {section.title}.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        {readingGroups.length > 0 ? (
          <section
            aria-labelledby="reading-groups-heading"
            className="mb-12"
          >
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
                Detailed Master Index
              </p>

              <h2
                id="reading-groups-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-slate-950"
              >
                Reading groups and source mapping
              </h2>

              <p className="mt-3 max-w-3xl leading-7 text-slate-600">
                This consolidated reading unit is organized into the
                reading groups below. Coverage and source references
                are reproduced from the approved DAA Consolidated
                Master Index.
              </p>
            </div>

            <div className="space-y-4">
              {readingGroups.map((group, index) => (
                <article
                  key={`${group.groupNumber ?? index + 1}-${group.name}`}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex flex-wrap items-start gap-3">
                    <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-blue-50 px-2 text-sm font-bold text-blue-700">
                      {group.groupNumber ?? index + 1}
                    </span>

                    <h3 className="pt-1 text-lg font-semibold leading-7 text-slate-950">
                      {group.name}
                    </h3>
                  </div>

                  <div className="mt-4 grid gap-4 border-t border-slate-100 pt-4 md:grid-cols-2">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                        Subtopics / Coverage
                      </p>

                      <p className="mt-2 text-sm leading-7 text-slate-700">
                        {group.coverage}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                        Source Mapping
                      </p>

                      <p className="mt-2 text-sm leading-7 text-slate-700">
                        {group.sourceMapping}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {slug === "design-analysis-of-algorithms" ? (
              <p className="mt-5 rounded-xl bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
                Source audit status: Pending. The mappings shown here
                are the approved index mappings and have not yet been
                certified by the detailed source audit.
              </p>
            ) : null}
          </section>
        ) : null}

        {/* Subsection index: only renders when subsection data exists. */}
        {subsections.length > 0 ? (
          <section
            aria-labelledby="subsections-heading"
            className="mb-10 rounded-2xl border border-slate-200 bg-slate-50 p-6"
          >
            <h2
              id="subsections-heading"
              className="text-xl font-bold text-slate-950"
            >
              In this section
            </h2>

            <ol className="mt-4 space-y-3">
              {subsections.map((subsection) => (
                <li
                  key={String(subsection.number)}
                  className="flex gap-3 text-sm leading-6 text-slate-700"
                >
                  <span className="shrink-0 font-semibold text-blue-700">
                    {subsection.number}
                  </span>

                  <span>{subsection.title}</span>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {roadmapContent ? (
          <div className="min-w-0">
            <MarkdownMasterNote content={roadmapContent} />
            {sectionNavigation}
          </div>
        ) : masterNoteContent ? (
          <div className="min-w-0">
            <MarkdownMasterNote content={masterNoteContent} />

            {relatedConcepts.length > 0 ? (
              <section
                aria-labelledby="related-concepts-heading"
                className="mt-14 border-t border-slate-200 pt-8"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">
                  Continue Exploring
                </p>

                <h2
                  id="related-concepts-heading"
                  className="mt-2 text-2xl font-bold tracking-tight text-slate-950"
                >
                  Related concepts
                </h2>

                <p className="mt-3 leading-7 text-slate-600">
                  Explore connected topics to build a broader understanding of
                  computer science.
                </p>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {relatedConcepts.map((item) => (
                    <Link
                      key={String(item.number)}
                      href={`/subjects/${subject.slug}/${getChapterSlug(chapter)}/${getSectionSlug(item)}`}
                      className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      <p className="text-sm font-semibold text-blue-700">
                        Topic {item.number}
                      </p>

                      <h3 className="mt-2 font-semibold leading-6 text-slate-950 group-hover:text-blue-700">
                        {item.title}
                      </h3>

                      <p className="mt-4 text-sm font-semibold text-blue-700">
                        Explore topic →
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}

            {sectionNavigation}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
              Master Note
            </p>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
              Content is being prepared
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              The structured Master Note for this section will be developed
              here using the approved CS Compass knowledge framework.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={`/subjects/${subject.slug}/${getChapterSlug(chapter)}`}
                className="inline-flex items-center text-sm font-semibold text-slate-950 transition hover:text-blue-700"
              >
                ← Back to Chapter {chapter.number}
              </Link>

              <Link
                href={`/subjects/${subject.slug}`}
                className="inline-flex items-center text-sm font-semibold text-slate-600 transition hover:text-blue-700"
              >
                {subject.name}
              </Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
