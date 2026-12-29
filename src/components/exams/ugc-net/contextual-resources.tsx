import type { ReactNode } from "react";

type ContextualResourcesProps = {
  children?: ReactNode;
};

export function ContextualResources({
  children,
}: ContextualResourcesProps) {
  return (
    <aside
      aria-label="Contextual resources"
      className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
    >
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-600">
        Contextual Resources
      </p>

      <div className="mt-3">
        {children ?? (
          <p className="text-sm leading-6 text-slate-600">
            Related resources will appear here when they are available.
          </p>
        )}
      </div>
    </aside>
  );
}