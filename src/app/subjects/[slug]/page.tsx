
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getSubjectBySlug,
  subjects,
} from "@/components/subjects/subject-data";

import {
  chaptersBySlug,
} from "@/components/subjects/knowledge/knowledge-catalogue";

import {
  getChapterSlug,
  getSectionSlug,
} from "@/components/subjects/knowledge/knowledge-navigation";

type SubjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return subjects.map((subject) => ({
    slug: subject.slug,
  }));
}

export default async function SubjectPage({
  params,
}: SubjectPageProps) {
  const { slug } = await params;

  const subject = getSubjectBySlug(slug);

  if (!subject) {
    notFound();
  }

  const chapters = chaptersBySlug[subject.slug];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="mb-6 text-sm text-slate-500">
            <Link
              href="/subjects"
              className="transition-colors hover:text-slate-900"
            >
              Computer Science Subjects
            </Link>

            <span className="mx-2">/</span>

            <span>{subject.name}</span>
          </div>

          <div className="max-w-4xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
              {subject.category}
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              {subject.name}
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              {subject.description}
            </p>
          </div>
        </div>
      </section>

      {/* Computer Science Fundamentals learning journey */}
      {subject.slug === "computer-science-fundamentals" && (
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
            <div className="max-w-4xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
                Your Learning Journey
              </p>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                Before You Dive Into the Ocean
              </h2>

              <p className="mt-4 text-base leading-7 text-slate-600">
                Computer Science is a vast ocean of ideas, discoveries, and
                possibilities. Before you begin exploring its depths, take a
                moment to discover the waters ahead, understand how its
                different regions connect, and find your bearings for the
                journey.
              </p>

              <p className="mt-3 text-base leading-7 text-slate-600">
                Your voyage starts here.{" "}
                <Link
                  href="/subjects/computer-science-fundamentals/an-outline-of-our-study"
                  className="font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900"
                >
                  Begin with Chapter 0 — An Outline of Our Study
                </Link>
                , then explore the concepts and destinations that make up the
                wider world of Computer Science.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Subject Index */}
      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        {chapters ? (
          <>
            <div className="mb-12">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
                Subject Index
              </p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                {subject.name}
              </h2>

              <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
                Explore the chapters and sections of this subject in a
                structured learning sequence.
              </p>
            </div>

            <div className="space-y-16">
              {chapters.map((chapter) => (
                <section key={chapter.number}>
                  {/* Chapter heading */}
                  <div className="mb-7">
                    <Link
                      href={`/subjects/${subject.slug}/${getChapterSlug(
                        chapter,
                      )}`}
                      className="group block"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
                            Chapter {chapter.number}
                          </p>

                          <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 transition-colors group-hover:text-blue-700">
                            {chapter.title}
                          </h3>
                        </div>

                        <span className="mt-2 text-xl text-slate-400 transition-transform group-hover:translate-x-1">
                          →
                        </span>
                      </div>
                    </Link>
                  </div>

                  {/* Compact Section Cards */}
                  {chapter.sections.length > 0 ? (
                    <div className="grid gap-5 md:grid-cols-2">
                      {chapter.sections.map((section) => (
                        <Link
                          key={section.number}
                          href={`/subjects/${subject.slug}/${getChapterSlug(
                            chapter,
                          )}/${getSectionSlug(section)}`}
                          className="group block"
                        >
                          <article className="flex h-full items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 px-6 py-5 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-blue-200 group-hover:bg-white group-hover:shadow-md">
                            <div>
                              <p className="text-sm font-bold text-blue-700">
                                {section.number}
                              </p>

                              <h4 className="mt-2 text-base font-medium leading-7 text-slate-950 transition-colors group-hover:text-blue-700">
                                {section.title}
                              </h4>
                            </div>

                            <span className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-1">
                              →
                            </span>
                          </article>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                      <p className="text-sm text-slate-500">
                        This chapter is currently represented at the
                        chapter level in the selected source index.
                      </p>
                    </div>
                  )}
                </section>
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">
              In Development
            </p>

            <h2 className="mt-3 text-2xl font-bold text-slate-950">
              {subject.name}
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              The structured subject index for this subject is being
              developed as part of the CS Compass knowledge architecture.
            </p>

            <Link
              href="/subjects"
              className="mt-6 inline-flex items-center rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              ← Back to Subjects
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
