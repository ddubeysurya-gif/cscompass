import type { Metadata } from "next";

import { SiteHeader } from "@/components/ui/site-header";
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
      <body className="min-h-screen">
        <SkipToContent />

        <SiteHeader />

        <main id="main-content">{children}</main>

        <SiteFooter />
      </body>
    </html>
  );
}