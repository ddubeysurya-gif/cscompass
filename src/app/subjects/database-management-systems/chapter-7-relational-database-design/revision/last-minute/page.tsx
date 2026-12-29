
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { normalizationLastMinuteRevision } from "@/components/subjects/knowledge/master-notes/normalization-data";

export default function LastMinuteRevisionPage() {
  const revision = normalizationLastMinuteRevision;

  return (
    <main className="min-h-screen bg-white">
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
              { label: "Last-Minute Revision" },
            ]}
          />

          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
            Database Management Systems · Quick Revision
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Chapter 7 — Last-Minute Revision
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Review the key definitions, normal-form conditions, functional
            dependencies, and decomposition properties from relational
            database design.
          </p>

          <p className="mt-4 text-sm text-slate-500">
            Use this revision after studying the full Normalization Master Note.
            It supports recall; it does not replace detailed learning.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 py-12 lg:px-8">
        <section className="mb-10 rounded-2xl border border-blue-100 bg-blue-50/50 p-6">
          <h2 className="text-2xl font-bold text-slate-950">
            Core Concepts to Remember
          </h2>

          <div className="mt-5 space-y-5">
            {revision.items.map((item, index) => (
              <div
                key={`${index}-${item}`}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <p className="font-semibold leading-7 text-slate-950">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10 rounded-2xl border border-amber-200 bg-amber-50/50 p-6">
          <h2 className="text-2xl font-bold text-slate-950">
            Before the Exam
          </h2>

          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-slate-700">
            <li>
              Distinguish a functional dependency from a multivalued
              dependency.
            </li>
            <li>
              Calculate attribute closure carefully before deciding whether a
              set of attributes is a superkey or candidate key.
            </li>
            <li>
              Check the formal conditions for 3NF and BCNF rather than relying
              only on informal descriptions.
            </li>
            <li>
              Remember that lossless decomposition and dependency preservation
              are different properties.
            </li>
            <li>
              Do not assume every BCNF decomposition preserves all functional
              dependencies.
            </li>
            <li>
              Practise the steps of the 3NF synthesis and BCNF decomposition
              algorithms.
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-950">
            Continue Learning
          </h2>

          <p className="mt-3 leading-7 text-slate-600">
            Return to the complete Master Note whenever you need the
            definitions, worked examples, or reasoning behind a rule.
          </p>

          <div className="mt-5 flex flex-col items-start gap-4">
            <Link
              href="/subjects/database-management-systems/chapter-7-relational-database-design/master-notes/normalization"
              className="font-semibold text-blue-700 hover:underline"
            >
              ← Study the Normalization Master Note
            </Link>

            <Link
              href="/subjects/database-management-systems/chapter-7-relational-database-design"
              className="font-semibold text-blue-700 hover:underline"
            >
              ← Back to Chapter 7
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
