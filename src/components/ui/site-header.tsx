import { BrandLink } from "./brand-link";
import { MobileNavigation } from "./mobile-navigation";
import { PrimaryNavigation } from "./primary-navigation";
import { SearchEntry } from "./search-entry";

export function SiteHeader() {
  return (
    <header className="relative z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex min-h-[64px] max-w-7xl items-center justify-between gap-4 px-4 sm:min-h-[72px] sm:gap-6 sm:px-8 lg:px-10">
        {/* Correct CS Compass brand/logo remains owned by BrandLink */}
        <BrandLink />

        {/* Desktop navigation — 1024px+ */}
        <div className="hidden items-center gap-8 lg:flex">
          <PrimaryNavigation />
          <SearchEntry />
        </div>

        {/* Tablet + mobile navigation — below 1024px */}
        <div className="lg:hidden">
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}