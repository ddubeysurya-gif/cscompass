
import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type MarkdownMasterNoteProps = {
  content: string;
};

type TocItem = {
  id: string;
  title: string;
  level: 2 | 3;
};

function getHeadingId(title: string, level: 2 | 3): string {
  if (level === 3) {
    const moduleMatch = title.match(/^(\d{2})\.\s/);

    if (moduleMatch) {
      return `csf${moduleMatch[1]}`;
    }
  }

  return `heading-${title
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-")}`;
}

export function MarkdownMasterNote({
  content,
}: MarkdownMasterNoteProps) {
  const normalizedContent = content
    .replace(/^---\s*\r?\n[\s\S]*?\r?\n---\s*(?:\r?\n|$)/, "")
    .replace(/^\s*<section id="csf(\d{2})">\s*$/gm, "")
    .replace(/^\s*<\/section>\s*$/gm, "");


    const tocItems: TocItem[] = [];
  const headingPattern = /^(#{2,3})\s+(.+?)\s*#*\s*$/gm;

  for (const match of normalizedContent.matchAll(headingPattern)) {
    const level = match[1].length as 2 | 3;
    const title = match[2].trim();

    tocItems.push({
      id: getHeadingId(title, level),
      title,
      level,
    });
  }

  return (
    <article className="min-w-0 text-slate-700">
      {tocItems.length > 0 ? (
        <nav
          aria-label="Table of contents"
          className="mb-10 rounded-2xl border border-slate-200 bg-slate-50 p-6"
        >
          <h2 className="text-lg font-bold text-slate-950">
            On this page
          </h2>

          <ol className="mt-4 space-y-2">
            {tocItems.map((item) => (
              <li
                key={`${item.level}-${item.id}`}
                className={item.level === 3 ? "pl-5" : ""}
              >
                <a
                  href={`#${item.id}`}
                  className="text-sm leading-6 text-blue-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}

      <div className="space-y-6 leading-8">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }: { children?: ReactNode }) => (
              <h1 className="mb-6 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {children}
              </h1>
            ),
            h2: ({ children }: { children?: ReactNode }) => {
              const title = String(children ?? "");

              return (
                <h2
                  id={getHeadingId(title, 2)}
                  className="mb-4 mt-12 scroll-mt-24 border-b border-slate-200 pb-3 text-2xl font-bold text-slate-950"
                >
                  {children}
                </h2>
              );
            },
            h3: ({ children }: { children?: ReactNode }) => {
              const headingText = String(children ?? "");
              const moduleMatch = headingText.match(/^(\d{2})\.\s/);
              const moduleId = moduleMatch
                ? `csf${moduleMatch[1]}`
                : getHeadingId(headingText, 3);

              return (
                <h3
                  id={moduleId}
                  className="mb-3 mt-8 scroll-mt-24 text-xl font-semibold text-slate-900"
                >
                  {children}
                </h3>
              );
            },
            h4: ({ children }: { children?: ReactNode }) => (
              <h4 className="mb-2 mt-6 text-lg font-semibold text-slate-900">
                {children}
              </h4>
            ),
            p: ({ children }: { children?: ReactNode }) => (
              <p className="my-4 leading-8 text-slate-700">
                {children}
              </p>
            ),
            ul: ({ children }: { children?: ReactNode }) => (
              <ul className="my-4 list-disc space-y-2 pl-7 marker:text-blue-700">
                {children}
              </ul>
            ),
            ol: ({ children }: { children?: ReactNode }) => (
              <ol className="my-4 list-decimal space-y-2 pl-7 marker:font-semibold marker:text-blue-700">
                {children}
              </ol>
            ),
            li: ({ children }: { children?: ReactNode }) => (
              <li className="pl-1 leading-7">{children}</li>
            ),
            strong: ({ children }: { children?: ReactNode }) => (
              <strong className="font-semibold text-slate-950">
                {children}
              </strong>
            ),
            blockquote: ({ children }: { children?: ReactNode }) => (
              <blockquote className="my-6 border-l-4 border-blue-600 bg-blue-50/50 px-5 py-3 text-slate-700">
                {children}
              </blockquote>
            ),
            table: ({ children }: { children?: ReactNode }) => (
              <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-sm">
                  {children}
                </table>
              </div>
            ),
            thead: ({ children }: { children?: ReactNode }) => (
              <thead className="bg-slate-100 text-slate-900">
                {children}
              </thead>
            ),
            th: ({ children }: { children?: ReactNode }) => (
              <th className="border-b border-slate-200 px-4 py-3 font-semibold">
                {children}
              </th>
            ),
            td: ({ children }: { children?: ReactNode }) => (
              <td className="border-b border-slate-100 px-4 py-3 align-top leading-6">
                {children}
              </td>
            ),
            hr: () => <hr className="my-10 border-slate-200" />,
            code: ({ children }: { children?: ReactNode }) => (
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-slate-900">
                {children}
              </code>
            ),


            img: ({
              src,
              alt,
            }: {
              src?: string | Blob;
              alt?: string;
            }) => (
              <img
                src={typeof src === "string" ? src : undefined}
                alt={alt ?? ""}
                loading="lazy"
                className="my-6 h-auto w-full rounded-xl border border-slate-200"
              />
            ),


          }}


        >
          {normalizedContent}
        </ReactMarkdown>
      </div>
    </article>
  );
}
