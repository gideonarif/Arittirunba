"use client";

import AppSiteNavbar from "@/components/site/AppSiteNavbar";
import { Footer } from "@/design-system/patterns";

/**
 * Global layout: unified `AppSiteNavbar` + Figma footer (`520:16123`) on all site routes.
 */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AppSiteNavbar />
      <main className="min-w-0 flex-1 overflow-x-clip">{children}</main>
      <Footer />
    </>
  );
}
