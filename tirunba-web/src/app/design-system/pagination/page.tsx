/**
 * Arif Design System — Pagination page
 * Mirrors the Figma frame: node-id=147-716
 */

"use client";

import Pagination from "@/design-system/pagination";

const imgArifpayLogo =
  "http://localhost:3845/assets/1a50d2ccf9a5cd22d3e9e12463884fa1a2ef2ab3.png";

export default function PaginationPage() {
  return (
    <div className="flex min-h-screen bg-white">

      {/* ── Left sidebar ──────────────────────────────────────────────── */}
      <aside className="flex flex-col gap-4 p-[17px] border border-black/10 bg-white overflow-hidden shrink-0 w-[310px]">
        <div className="h-[34px] w-[123px] relative shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgArifpayLogo}
            alt="Arifpay logo"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        <p className="text-[40px] font-extrabold leading-none text-black">
          Pagination
        </p>

        <p className="text-[16px] font-normal text-[#7f7f7f]">
          Pagination divides content into pages using 10 numbered buttons,
          plus &ldquo;Previous&rdquo; and &ldquo;Next&rdquo; controls. The
          active page and manual input field are highlighted with the primary
          blue color. Navigation buttons are disabled on the first and last
          pages for clarity and control.
        </p>

        <p className="text-[16px] font-bold text-black">
          These are the values you will be able to use throughout the project
        </p>
      </aside>

      {/* ── Main content ──────────────────────────────────────────────── */}
      <main className="flex-1 border border-black/10 bg-white overflow-x-auto py-10 px-4">
        <div
          className="inline-flex flex-col gap-4 p-4 rounded-[24px]"
          style={{ backgroundColor: "var(--color-neutral-bg)" }}
        >
          {/* ── Figma specimen card — page 1 active (matches screenshot) */}
          <div
            className="flex flex-col gap-3 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Pagination
            </p>

            {/* Static specimen — exact Figma layout with p-[16px] wrapper */}
            <div className="bg-white p-[16px]">
              <Pagination totalPages={10} page={1} />
            </div>
          </div>

          {/* ── Interactive demo card ─────────────────────────────────── */}
          <div
            className="flex flex-col gap-4 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Interactive — click a page or press Enter in the input to jump
            </p>

            <Pagination totalPages={10} />
          </div>

          {/* ── Spec reference ────────────────────────────────────────── */}
          <div
            className="flex flex-col gap-4 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Spec
            </p>

            <table className="text-[12px] text-[#5b7575] border-collapse w-full">
              <thead>
                <tr className="border-b border-[#e7e7e7]">
                  {["Token", "Value"].map((h) => (
                    <th key={h} className="text-left py-2 pr-6 font-semibold text-[#012730]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Button height",      "48 px"],
                  ["Button padding",     "10 px top/bottom · 20 px left/right"],
                  ["Border radius",      "8 px"],
                  ["Font",               "Poppins Medium 16 px / lh 1.4"],
                  ["Default border",     "#e7e7e7"],
                  ["Default text",       "#5b7575"],
                  ["Active bg",          "#3fa8be"],
                  ["Active text",        "#ffffff"],
                  ["Input border",       "#3fa8be"],
                  ["Item gap",           "16 px"],
                ].map(([token, val]) => (
                  <tr key={token} className="border-b border-[#e7e7e7]">
                    <td className="py-1.5 pr-6 font-medium text-[#2d3339]">{token}</td>
                    <td className="py-1.5 font-normal">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </main>
    </div>
  );
}
