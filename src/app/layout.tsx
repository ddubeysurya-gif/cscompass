import type { Metadata } from "next";

import { BrandLink } from "@/components/ui/brand-link";
import { MobileNavigation } from "@/components/ui/mobile-navigation";
import { PrimaryNavigation } from "@/components/ui/primary-navigation";
import { SearchEntry } from "@/components/ui/search-entry";
import { SiteFooter } from "@/components/ui/site-footer";
import { SkipToContent } from "@/components/ui/skip-to-content";

import "./globals.css";

export const metadata: Metadata = {
  title: "CS Compass",
  description: "Your Computer Science navigator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SkipToContent />

        <header>
          <div>
            <BrandLink />

            <div className="desktop-navigation">
              <PrimaryNavigation />
            </div>

            <SearchEntry />

            <div className="mobile-navigation-wrapper">
              <MobileNavigation />
            </div>
          </div>
        </header>

        <main id="main-content">{children}</main>

        <SiteFooter />
      </body>
    </html>
  );
}