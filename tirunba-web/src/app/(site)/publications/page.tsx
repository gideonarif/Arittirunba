/**
 * Publications — Figma mobile `13:4690`, web layout.
 * Server entry: `next/font` must not run inside `"use client"` (can break the route).
 */

import { Noto_Sans_Ethiopic } from "next/font/google";
import { Suspense } from "react";
import PublicationsPageClient from "./PublicationsPageClient";

const notoEthiopic = Noto_Sans_Ethiopic({
  weight: "400",
  subsets: ["ethiopic"],
  display: "swap",
});

export default function PublicationsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f9f9f9]" />}>
      <PublicationsPageClient ethiopicClassName={notoEthiopic.className} />
    </Suspense>
  );
}
