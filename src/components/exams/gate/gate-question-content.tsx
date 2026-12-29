
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import React from "react";
import type { Components } from "react-markdown";

type Props = {
  content: string;
};

const markdownComponents: Components = {
  p: ({ children }: { children?: React.ReactNode }) => (
    <div className="my-4">{children}</div>
  ),
img: ({ src, alt, title, ...props }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    {...props}
    src={typeof src === "string" ? src : undefined}
    alt={alt || "Question diagram"}
    title={title}
    loading="eager"
    className="mx-auto my-6 block h-auto w-full max-w-4xl rounded-xl border border-slate-200 object-contain"
  />
),
};

export function GateQuestionContent({ content }: Props) {
  return (
    <article
      className={[
        "gate-question-content min-w-0 text-[18px] leading-[1.85]",
        "text-slate-800 [overflow-wrap:anywhere]",
        "[&_h1]:mb-5 [&_h1]:mt-8 [&_h1]:text-3xl [&_h1]:font-extrabold",
        "[&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:border-b",
        "[&_h2]:border-slate-200 [&_h2]:pb-3",
        "[&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-slate-950",
        "[&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:text-xl",
        "[&_h3]:font-bold [&_h3]:text-sky-900",
        "[&_p]:my-4",
        "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-7",
        "[&_ol]:my-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-7",
        "[&_table]:my-6 [&_table]:w-full [&_table]:border-collapse",
        "[&_th]:bg-slate-100 [&_th]:font-bold",
        "[&_th]:border [&_td]:border [&_th]:border-slate-300",
        "[&_td]:border-slate-300 [&_th]:px-3 [&_td]:px-3",
        "[&_th]:py-3 [&_td]:py-3",
        "[&_img]:mx-auto [&_img]:my-7 [&_img]:block",
        "[&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl",
        "[&_img]:border [&_img]:border-slate-200",
        "[&_strong]:font-bold [&_strong]:text-slate-950",
        "max-sm:text-base max-sm:leading-7",
      ].join(" ")}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={markdownComponents}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
