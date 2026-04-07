"use client";

/**
 * Figma Arif-Tirunba `593:7476` — green ETB price chip (bundle cards + product listings).
 */
export function ShopBundlePriceBadge({
  price,
  placement = "overlay",
}: {
  price: number;
  /** `overlay` — top-right stack (bundle card image). `inline` — centered under title on listing cards. */
  placement?: "overlay" | "inline";
}) {
  const formatted = price.toLocaleString();
  const wrap =
    placement === "overlay"
      ? "relative z-[1] flex shrink-0 flex-col items-start self-end"
      : "relative z-[1] flex shrink-0 flex-col items-center self-center";
  return (
    <div className={wrap}>
      <div className="min-w-[59px] rounded-[3px] bg-[#50ac40] px-2 py-[5px] text-white">
        <p className="whitespace-nowrap text-left leading-[0]">
          <span className="align-baseline font-normal text-[8px] leading-[16px]">ETB</span>
          <span className="align-baseline text-[16px] font-semibold leading-[20px]"> {formatted}</span>
        </p>
      </div>
    </div>
  );
}
