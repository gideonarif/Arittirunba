/**
 * Arif Design System — Radio Buttons page
 * Mirrors the Figma frame: node-id=218-43
 */

"use client";

import RadioButton, { RadioGroup } from "@/design-system/radio-buttons";

const imgArifpayLogo =
  "http://localhost:3845/assets/1a50d2ccf9a5cd22d3e9e12463884fa1a2ef2ab3.png";

/* Static SVG URLs for the specimen (from Figma) */
const imgRadioDefault =
  "http://localhost:3845/assets/8374cb9b113ab6f7e1a8230d0b0e94b999d40091.svg";
const imgRadioSelected =
  "http://localhost:3845/assets/df9e65673f054e9b4b5b035a042c94ccee8e7c84.svg";

export default function RadioButtonsPage() {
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
          Radio Buttons
        </p>

        <p className="text-[16px] font-normal text-[#7f7f7f]">
          Radio buttons let users select a single option from a set. They
          support default and selected states. Always pair with clear labels,
          use consistent spacing, and group related options under a shared name.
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

          {/* ── Figma specimen card ──────────────────────────────────── */}
          <div
            className="flex flex-col gap-4 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Radio Buttons
            </p>

            {/* Dashed specimen container — matches Figma dashed box */}
            <div className="border border-dashed border-[#7c3aed]/40 rounded-lg p-5 w-fit">
              <div className="flex items-center gap-0">

                {/* Default state */}
                <div className="flex flex-col items-center gap-1">
                  <div className="flex items-center justify-center size-[44px]">
                    <span className="relative shrink-0 size-[19px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imgRadioDefault}
                        alt="Default radio"
                        className="absolute block max-w-none size-full"
                      />
                    </span>
                  </div>
                  <span className="text-[9px] font-normal text-[#7f7f7f]">Default</span>
                </div>

                {/* Selected state */}
                <div className="flex flex-col items-center gap-1">
                  <div className="flex items-center justify-center size-[44px]">
                    <span className="relative shrink-0 size-[19px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imgRadioSelected}
                        alt="Selected radio"
                        className="absolute block max-w-none size-full"
                      />
                    </span>
                  </div>
                  <span className="text-[9px] font-normal text-[#7f7f7f]">Selected</span>
                </div>

              </div>
            </div>
          </div>

          {/* ── Interactive demos ─────────────────────────────────────── */}

          {/* Horizontal group */}
          <div
            className="flex flex-col gap-4 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Single Selection — Horizontal
            </p>
            <RadioGroup name="size" defaultValue="md" direction="row">
              <RadioButton value="sm">Small</RadioButton>
              <RadioButton value="md">Medium</RadioButton>
              <RadioButton value="lg">Large</RadioButton>
              <RadioButton value="xl">Extra Large</RadioButton>
            </RadioGroup>
          </div>

          {/* Vertical group */}
          <div
            className="flex flex-col gap-4 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Single Selection — Vertical
            </p>
            <RadioGroup name="plan" defaultValue="pro" direction="column">
              <RadioButton value="free">Free — $0/month</RadioButton>
              <RadioButton value="pro">Pro — $12/month</RadioButton>
              <RadioButton value="enterprise">Enterprise — Contact us</RadioButton>
            </RadioGroup>
          </div>

          {/* Disabled group */}
          <div
            className="flex flex-col gap-4 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Disabled State
            </p>
            <RadioGroup name="disabled-demo" defaultValue="a" disabled direction="row">
              <RadioButton value="a">Option A</RadioButton>
              <RadioButton value="b">Option B</RadioButton>
              <RadioButton value="c">Option C</RadioButton>
            </RadioGroup>
          </div>

          {/* ── Spec card ────────────────────────────────────────────── */}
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
                  ["Hit target",        "44 × 44 px"],
                  ["Radio visual",      "19 × 19 px SVG"],
                  ["Default border",    "#e7e7e7"],
                  ["Selected fill",     "#3fa8be (Secondary/Primary Blue)"],
                  ["Hover background",  "#eef7ec (light green tint)"],
                  ["Disabled opacity",  "0.5"],
                  ["Label font",        "Poppins Medium 14px"],
                  ["Label colour",      "#2d3339"],
                ].map(([token, val]) => (
                  <tr key={token} className="border-b border-[#e7e7e7]">
                    <td className="py-1.5 pr-6 font-medium text-[#2d3339]">{token}</td>
                    <td className="py-1.5">{val}</td>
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
