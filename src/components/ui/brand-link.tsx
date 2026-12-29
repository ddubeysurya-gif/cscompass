import Link from "next/link";

export function BrandLink() {
  return (
    <Link
      href="/"
      aria-label="CS Compass home"
      className="group flex min-w-0 items-center gap-3"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full">
        <img
          src="/assets/brand/cs-compass-logo.png"
          alt=""
          className="h-10 w-10 object-contain"
        />
      </span>

      <span className="min-w-0 leading-none">
        <span className="block text-base font-extrabold tracking-tight text-slate-900">
          CS Compass
        </span>

        <span className="mt-1 hidden text-[10px] font-medium leading-none text-slate-500 sm:block">
          Your personal navigator through the CS Ocean
        </span>
      </span>
    </Link>
  );
}