import { Suspense } from "react";
import ShopBrowseClient from "./ShopBrowseClient";

export default function ShopBrowsePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center bg-[#f9f9f9] text-[14px] text-[#5b7575]">
          Loading…
        </div>
      }
    >
      <ShopBrowseClient />
    </Suspense>
  );
}
