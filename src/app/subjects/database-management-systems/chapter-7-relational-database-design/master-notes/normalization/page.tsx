
import Link from "next/link";
import { notFound } from "next/navigation";
import { normalizationMasterNote } from "@/components/subjects/knowledge/master-notes/normalization-data";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { LearningActivityTracker } from "@/components/learning-activity/learning-activity-tracker";

export default function NormalizationMasterNotePage() {
  const note = normalizationMasterNote;

  if (note.id !== "dbms-normalization") {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
            <LearningActivityTracker
        activity={{
          id: "master-note:database-management-systems:dbms-normalization",
          type: "master-note",
          title: "Database Management Systems — Normalization in Relational Databases",
          href: "/subjects/database-management-systems/chapter-7-relational-database-design/master-notes/normalization",
        }}
      />
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-10 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Subjects", href: "/subjects" },
              {
                label: "Database Management Systems",
                href: "/subjects/database-management-systems",
              },
              {
                label: "Chapter 7",
                href: "/subjects/database-management-systems/chapter-7-relational-database-design",
              },
              { label: "Normalization" },
            ]}
          />

          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
            {note.subject} · Master Note v{note.version}
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            {note.title}
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            {note.summary}
          </p>

          <p className="mt-4 text-sm text-slate-500">{note.chapter}</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:px-8">
        <article className="min-w-0">
          <section className="mb-10 rounded-2xl border border-blue-100 bg-blue-50/50 p-6">
            <h2 className="text-2xl font-bold text-slate-950">
              What You’ll Learn
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700">
              {note.learningOutcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-950">
              Prerequisites
            </h2>
            <p className="mt-2 leading-7 text-slate-600">
              Review these foundational concepts if they are unfamiliar.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700">
              {note.prerequisites.map((prerequisite) => (
                <li key={prerequisite}>{prerequisite}</li>
              ))}
            </ul>
          </section>

          <nav
            aria-label="On this page"
            className="mb-12 rounded-2xl border border-slate-200 p-6"
          >
            <h2 className="text-xl font-bold text-slate-950">
              On This Page
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-6">
              {note.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-blue-700 hover:underline"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {note.sections.map((section) => (
            <section
              id={section.id}
              key={section.id}
              className="mb-12 scroll-mt-8"
            >
              <h2 className="border-b border-slate-200 pb-3 text-2xl font-bold text-slate-950">
                {section.title}
              </h2>

              <div className="mt-5 space-y-5">
                {section.blocks.map((block, index) => {
                  if (block.type === "paragraph") {
                    return (
                      <p
                        key={`${section.id}-paragraph-${index}`}
                        className="leading-8 text-slate-700"
                      >
                        {block.text}
                      </p>
                    );
                  }

                  if (block.type === "definition") {
                    return (
                      <div
                        key={`${section.id}-definition-${index}`}
                        className="rounded-xl border-l-4 border-blue-600 bg-slate-50 p-5"
                      >
                        <h3 className="font-bold text-slate-950">
                          {block.term}
                        </h3>
                        <p className="mt-2 leading-7 text-slate-700">
                          {block.text}
                        </p>
                      </div>
                    );
                  }

                  if (block.type === "bullets") {
                    return (
                      <ul
                        key={`${section.id}-bullets-${index}`}
                        className="list-disc space-y-2 pl-6 leading-7 text-slate-700"
                      >
                        {block.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    );
                  }

                  if (block.type === "example") {
                    return (
                      <div
                        key={`${section.id}-example-${index}`}
                        className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5"
                      >
                        <h3 className="font-bold text-slate-950">
                          {block.title}
                        </h3>
                        <ul className="mt-3 space-y-2 leading-7 text-slate-700">
                          {block.content.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </div>
                    );
                  }

                  if (block.type === "table") {
                    return (
                      <div
                        key={`${section.id}-table-${index}`}
                        className="overflow-x-auto rounded-xl border border-slate-200"
                      >
                        <table className="w-full border-collapse text-left text-sm">
                          <thead className="bg-slate-100">
                            <tr>
                              {block.headers.map((header) => (
                                <th
                                  key={header}
                                  className="border-b border-slate-200 px-4 py-3 font-semibold text-slate-900"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {block.rows.map((row, rowIndex) => (
                              <tr key={`${section.id}-row-${rowIndex}`}>
                                {row.map((cell, cellIndex) => (
                                  <td
                                    key={`${rowIndex}-${cellIndex}`}
                                    className="border-b border-slate-100 px-4 py-3 align-top leading-6 text-slate-700 last:border-b-0"
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  }

                  return null;
                })}
              </div>
            </section>
          ))}

          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-bold text-slate-950">
              Source Traceability
            </h2>
            <p className="mt-3 leading-7 text-slate-700">
              {note.source.title} — {note.source.chapter}
            </p>
          </section>

          <div className="mt-10">
            <Link
              href="/subjects/database-management-systems/chapter-7-relational-database-design/revision/last-minute"
              className="font-semibold text-blue-700 hover:underline"
            >
              Go to Chapter 7 Last-Minute Revision →
            </Link>
          </div>
        </article>

        <aside className="h-fit rounded-2xl border border-slate-200 p-5 lg:sticky lg:top-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            Learning Resource
          </p>
          <h2 className="mt-2 text-lg font-bold text-slate-950">
            Normalization
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Beginner-first explanations of dependencies, decomposition and
            normal forms.
          </p>
          <Link
            href="/subjects/database-management-systems/chapter-7-relational-database-design"
            className="mt-5 inline-block text-sm font-semibold text-blue-700 hover:underline"
          >
            ← Back to Chapter 7
          </Link>
        </aside>
      </div>
    </main>
  );
}
