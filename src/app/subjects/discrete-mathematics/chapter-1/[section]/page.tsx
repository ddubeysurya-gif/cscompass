import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { PageContainer } from "@/components/ui/page-container";
import { PageShell } from "@/components/ui/page-shell";
import {
  discreteMathematicsChapters,
  type KnowledgeSection,
} from "@/components/subjects/knowledge/discrete-mathematics-data";

type SectionPageProps = {
  params: Promise<{
    section: string;
  }>;
};

const chapter = discreteMathematicsChapters.find(
  (item) => item.number === 1,
);

export function generateStaticParams() {
  if (!chapter) {
    return [];
  }

  return chapter.sections.map((section) => ({
    section: section.slug,
  }));
}

function getSection(slug: string): KnowledgeSection | undefined {
  return chapter?.sections.find((section) => section.slug === slug);
}

export default async function DiscreteMathematicsSectionPage({
  params,
}: SectionPageProps) {
  const { section: sectionSlug } = await params;

  if (!chapter) {
    notFound();
  }

  const section = getSection(sectionSlug);

  if (!section) {
    notFound();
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
              {
                label: "Chapter 1",
                href: "/subjects/discrete-mathematics/chapter-1",
              },
              { label: section.title },
            ]}
          />
        </div>

        <main className="pb-20">
          <section className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-12 sm:px-10 sm:py-16">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
              Section {section.number}
            </p>

            <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              {section.title}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
              This is the canonical CS Compass learning section for{" "}
              {section.number} {section.title}.
            </p>
          </section>

          <section className="mt-10 max-w-4xl">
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
                  href="/subjects/discrete-mathematics/chapter-1"
                  className="inline-flex items-center text-sm font-semibold text-slate-950 transition hover:text-blue-700"
                >
                  ← Back to Chapter 1
                </Link>

                <Link
                  href="/subjects/discrete-mathematics"
                  className="inline-flex items-center text-sm font-semibold text-slate-600 transition hover:text-blue-700"
                >
                  Discrete Mathematics
                </Link>
              </div>
            </div>
          </section>
        </main>
      </PageContainer>
    </PageShell>
  );
}