type StageHeaderProps = {
  group: string;
  number: number;
  total: number;
  title: string;
  description: string;
};

export function StageHeader({
  group,
  number,
  total,
  title,
  description,
}: StageHeaderProps) {
  return (
    <header className="border-b border-slate-200 pb-8">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-600">
        {group}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="text-sm font-semibold text-slate-500">
          Stage {number} of {String(total).padStart(2, "0")}
        </span>
      </div>

      <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        {title}
      </h1>

      <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
        {description}
      </p>
    </header>
  );
}