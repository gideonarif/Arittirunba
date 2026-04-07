/**
 * Arif Design System — Date Picker page
 * Mirrors the Figma frame: node-id=257-1977
 */

"use client";

import DatePicker from "@/design-system/date-picker";

const imgArifpayLogo =
  "http://localhost:3845/assets/1a50d2ccf9a5cd22d3e9e12463884fa1a2ef2ab3.png";

export default function DatePickerPage() {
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
          Date Picker
        </p>

        <div className="text-[16px] font-normal text-[#7f7f7f] flex flex-col gap-2">
          <p>
            The date picker allows users to select a date by navigating across
            year ranges (generations), months, and days. Users can switch
            between predefined year ranges:
          </p>
          <ul className="list-disc pl-6 flex flex-col gap-1">
            <li>Baby Boomers: 1946 – 1964</li>
            <li>Generation X (Gen X): 1965 – 1980</li>
            <li>Millennials (Gen Y): 1981 – 1996</li>
            <li>Generation Z (Gen Z): 1997 – 2012</li>
            <li>Generation Alpha (Gen α): 2013 – ~2025</li>
          </ul>
          <p>
            Users then select a month from the horizontal list and pick a day
            from the grid. The year field is editable but restricted to the
            active generation range. The selected date is previewed in the
            footer (e.g., 2016, January 18), with Cancel discarding changes
            and Save confirming. Non-valid dates (like Feb 30) are disabled,
            and the UI supports both click/tap and direct year input.
          </p>
        </div>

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

          {/* ── Specimen card ─────────────────────────────────────────── */}
          <div
            className="flex flex-col gap-5 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Date Picker
            </p>

            {/* Dashed container */}
            <div className="border border-dashed border-[#7c3aed]/40 rounded-lg p-6 flex flex-col gap-10">

              {/* 1. Input Field View */}
              <div className="flex flex-col gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">
                  Input Field
                </p>
                <DatePicker
                  mode="default"
                  initialView="input"
                  defaultValue={{ year: 2016, month: 0, day: 18 }}
                />
              </div>

              <div className="h-px bg-[#e7e7e7]" />

              {/* 2. Calendar View — Default */}
              <div className="flex flex-col gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">
                  Calendar View — Default
                </p>
                <DatePicker
                  mode="default"
                  initialView="calendar"
                  defaultValue={{ year: 2016, month: 0, day: 18 }}
                />
              </div>

              <div className="h-px bg-[#e7e7e7]" />

              {/* 3. Calendar View — Birthday (Generation tabs) */}
              <div className="flex flex-col gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">
                  Calendar View — Birthday (Generation tabs)
                </p>
                <DatePicker
                  mode="birthday"
                  initialView="calendar"
                  defaultValue={{ year: 2016, month: 0, day: 18 }}
                />
              </div>

            </div>
          </div>

          {/* ── Interactive demo card ─────────────────────────────────── */}
          <div
            className="flex flex-col gap-5 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Interactive — click the calendar icon to open
            </p>

            <div className="flex flex-wrap gap-8 items-start">
              <div className="flex flex-col gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">Default mode</p>
                <DatePicker
                  mode="default"
                  initialView="input"
                  defaultValue={{ year: 2024, month: 5, day: 15 }}
                />
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">Birthday mode</p>
                <DatePicker
                  mode="birthday"
                  initialView="input"
                  defaultValue={{ year: 1995, month: 3, day: 22 }}
                />
              </div>
            </div>
          </div>

          {/* ── Token spec ────────────────────────────────────────────── */}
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
                  {["Element", "Token / Value"].map(h => (
                    <th key={h} className="text-left py-2 pr-8 font-semibold text-[#012730]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Container width",       "383 px"],
                  ["Container padding",     "17 px"],
                  ["Container border",      "#e7e7e7, rounded-8px"],
                  ["Active pill bg",        "#3fa8be (Secondary/Primary Blue)"],
                  ["Inactive pill border",  "#e7e7e7 (Neutral/Stroke)"],
                  ["Gen label",             "Poppins SemiBold 12px"],
                  ["Gen sub-label",         "Poppins Regular 10px"],
                  ["Day cell size",         "h-30px min-w-30px"],
                  ["Day cell border",       "#e7e7e7"],
                  ["Selected day bg",       "#3fa8be"],
                  ["Footer bg",             "#e7f5ff (Secondary/Bg)"],
                  ["Footer text",           "Poppins SemiBold 20px / lh-24, #3fa8be"],
                  ["Cancel/Save height",    "48 px, border #e7e7e7"],
                  ["Section gap",           "24 px"],
                ].map(([el, val]) => (
                  <tr key={el} className="border-b border-[#e7e7e7]">
                    <td className="py-1.5 pr-8 font-medium text-[#2d3339] whitespace-nowrap">{el}</td>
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
