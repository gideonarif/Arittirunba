"use client";

import { useRouter } from "next/navigation";
import TirunbaLogoWhite from "@/components/brand/TirunbaLogoWhite";
import { ShopHeroSearch } from "@/design-system/search";

/**
 * Marketing hero — Figma `557:410` / `561:410`: green→teal gradient, wordmark, display headline,
 * subtitle, marketplace search shell.
 */
export default function HomepageHeroSection() {
  const router = useRouter();

  return (
    <div className="flex w-full flex-col items-center gap-4 px-4 py-10 text-center sm:gap-5 sm:px-8 sm:py-12 lg:gap-6 lg:px-12 lg:py-14 xl:px-[100px] 2xl:px-[200px]">
      <div className="flex w-full justify-center [filter:drop-shadow(0_4px_28px_rgba(0,0,0,0.45))]">
        <TirunbaLogoWhite asLink={false} />
      </div>
      <h1
        className="max-w-[1100px] font-semibold leading-[1.15] text-white sm:leading-tight lg:leading-[88px] [text-shadow:0_2px_24px_rgba(0,0,0,0.55),0_1px_3px_rgba(0,0,0,0.5)]"
        style={{ fontSize: "clamp(2rem, 4vw + 1rem, 4.5rem)" }}
      >
        Your Ethiopian Community Platform
      </h1>
      <p className="text-base font-semibold leading-6 text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.5),0_1px_2px_rgba(0,0,0,0.45)] sm:text-[20px] sm:leading-[24px]">
        News · Jobs · Events · Shopping — all in one place
      </p>
      <div className="w-full max-w-[809px]">
        <ShopHeroSearch
          variant="marketplace"
          placeholder="Search everything you want"
          showImageSearch
          searchButtonLabel="Search"
          inputAriaLabel="Search Tirunba"
          onSearch={(q) => {
            const trimmed = q.trim();
            router.push(trimmed ? `/discover?q=${encodeURIComponent(trimmed)}` : "/discover");
          }}
        />
      </div>
    </div>
  );
}
