import Link from "next/link";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { PageContainer } from "@/components/ui/page-container";
import { PageShell } from "@/components/ui/page-shell";
import {
  discreteMathematicsChapters,
  type KnowledgeSection,
} from "@/components/subjects/knowledge/discrete-mathematics-data";

function SectionCard({
  section,
}: {
  section: KnowledgeSection;
}) {
  return (
    <Link
      href={`/subjects/discrete-mathematics/chapter-1/${section.slug}`}
      className="group block rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
    >
      <p className="text-sm font-semibold text-blue-700">
        Section {section.number}
      </p>

      <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">
        {section.title}
      </h2>

      <p className="mt-4 text-sm font-semibold text-slate-700 transition group-hover:text-blue-700">
        Explore Section →
      </p>
    </Link>
  );
}

export default function DiscreteMathematicsChapterOnePage() {
  const chapter = discreteMathematicsChapters.find(
    (item) => item.number === 1,
  );

  if (!chapter) {
    return null;
  }

  return (
    <PageShell>
      <PageContainer>
        <div className="py-8">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Subjects", href: "/subjects" },
              {
                label: "Discrete Mathematics",
                href: "/subjects/discrete-mathematics",
              },
              { label: `Chapter ${chapter.number}` },
            ]}
          />
        </div>

        <main className="pb-20">
          <section className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-12 sm:px-10 sm:py-16">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
              Discrete Mathematics
            </p>

            <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Chapter {chapter.number} — {chapter.title}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
              Explore the sections of this chapter systematically, from the
              foundational ideas through proof and reasoning.
            </p>
          </section>

          <section className="mt-12">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
                Chapter Sections
              </p>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                Foundations: Logic and Proofs
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {chapter.sections.map((section) => (
                <SectionCard key={section.number} section={section} />
              ))}
            </div>
          </section>
        </main>
      </PageContainer>
    </PageShell>
  );
}