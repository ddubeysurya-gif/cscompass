import Image from "next/image";
import Link from "next/link";

import type { PyqDestination } from "./examination-data";

export function ExaminationCard({
  destination,
}: {
  destination: PyqDestination;
}) {
  return (
    <Link
      href={destination.href}
      className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
    >
      <article className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={destination.image}
          alt={`${destination.name} examination destination`}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-[1.025]"
        />

        {/* Examination name */}
       <div className="absolute left-5 top-3 z-10 sm:left-6 sm:top-4">
  <span className="text-lg font-extrabold tracking-tight text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.8)] sm:text-xl">
    {destination.name}
  </span>
</div>

        {/* Bottom interaction gradient */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />

        {/* CTA */}
        <div className="absolute inset-x-0 bottom-0 flex justify-center px-4 pb-4 sm:pb-5">
          <span className="inline-flex items-center rounded-full bg-[#071A3D] px-5 py-2.5 text-sm font-extrabold text-white shadow-lg transition duration-300 group-hover:bg-sky-600 group-hover:px-6">
            Explore Papers
            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </article>
    </Link>
  );
}