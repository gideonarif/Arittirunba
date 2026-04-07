/**
 * Arif Design System — Input Fields page
 * Mirrors the Figma frame: node-id=147-645
 *
 * Specimen grid (4 cols × 3 rows = 12 variants):
 *
 *   Col →     Default      Focused       Disabled       Error
 *   Row 1:    No icon      No icon       No icon        No icon
 *   Row 2:    Icon right   Icon right    Icon right     Icon right
 *   Row 3:    Icon left    Icon left     Icon left      Icon left
 */

import Input, { INPUT_ICONS } from "@/design-system/input-fields";

const imgArifpayLogo =
  "http://localhost:3845/assets/1a50d2ccf9a5cd22d3e9e12463884fa1a2ef2ab3.png";

/* ── Static specimen wrappers ────────────────────────────────────────────
   We use real Input instances. Focused state is rendered with an extra
   border override so it's visible without user interaction (matches
   the "Highlighted" column in the Figma screenshot).
──────────────────────────────────────────────────────────────────────── */

/** Column headers */
const COL_LABELS = ["Default", "Focused", "Disabled", "Error"];

/** Row section headings */
const ROW_LABELS = ["No Icon", "Icon — Right", "Icon — Left"];

/* ── Page ────────────────────────────────────────────────────────────── */

export default function InputFieldsPage() {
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
          Input fields
        </p>

        <p className="text-[16px] font-normal text-[#7f7f7f]">
          Input fields are essential components for collecting user data. This
          system defines clear rules for structure, spacing, states (default,
          focus, error, disabled), and usage across various form contexts.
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

          {/* ── Specimen card ─────────────────────────────────────────── */}
          <div
            className="flex flex-col gap-5 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Input Fields
            </p>

            <div className="border border-dashed border-[#7c3aed]/40 rounded-lg p-6">

              {/* Column headers */}
              <div className="grid grid-cols-4 gap-x-6 gap-y-1 mb-2 pl-0">
                {COL_LABELS.map((h) => (
                  <p key={h} className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f] text-center">
                    {h}
                  </p>
                ))}
              </div>

              <div className="flex flex-col gap-10">

                {/* ── Row 1: No Icon ─────────────────────────────────── */}
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-[#acaead] mb-3">
                    {ROW_LABELS[0]}
                  </p>
                  <div className="grid grid-cols-4 gap-x-6 gap-y-1 items-start">

                    {/* Default */}
                    <Input label="Label" placeholder="Default" />

                    {/* Focused — rendered with green border to match Figma "Highlighted" column */}
                    <Input
                      label="Label"
                      placeholder="Highlighted"
                      wrapperClassName="[&>div]:!border-[#50ac40]"
                    />

                    {/* Disabled */}
                    <Input label="Label" placeholder="Disabled" disabled />

                    {/* Error */}
                    <Input label="Label" placeholder="Error" error />
                  </div>
                </div>

                {/* ── Row 2: Icon Right ──────────────────────────────── */}
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-[#acaead] mb-3">
                    {ROW_LABELS[1]}
                  </p>
                  <div className="grid grid-cols-4 gap-x-6 gap-y-1 items-start">

                    {/* Default + icon right */}
                    <Input
                      label="Label"
                      placeholder="Icon right"
                      iconPosition="right"
                      icon={INPUT_ICONS.holder}
                    />

                    {/* Focused + icon right */}
                    <Input
                      label="Label"
                      placeholder="Icon right"
                      iconPosition="right"
                      icon={INPUT_ICONS.holder}
                      wrapperClassName="[&>div]:!border-[#50ac40]"
                    />

                    {/* Disabled + icon right */}
                    <Input
                      label="Label"
                      placeholder="Disabled"
                      iconPosition="right"
                      icon={INPUT_ICONS.holder}
                      disabled
                    />

                    {/* Error + icon right */}
                    <Input
                      label="Label"
                      placeholder="Error"
                      iconPosition="right"
                      icon={INPUT_ICONS.holder}
                      error
                    />
                  </div>
                </div>

                {/* ── Row 3: Icon Left ───────────────────────────────── */}
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-[#acaead] mb-3">
                    {ROW_LABELS[2]}
                  </p>
                  <div className="grid grid-cols-4 gap-x-6 gap-y-1 items-start">

                    {/* Default + icon left */}
                    <Input
                      label="Label"
                      placeholder="Icon right"
                      iconPosition="left"
                      icon={INPUT_ICONS.holder}
                    />

                    {/* Focused + icon left */}
                    <Input
                      label="Label"
                      placeholder="Icon right"
                      iconPosition="left"
                      icon={INPUT_ICONS.holder}
                      wrapperClassName="[&>div]:!border-[#50ac40]"
                    />

                    {/* Disabled + icon left */}
                    <Input
                      label="Label"
                      placeholder="Icon right"
                      iconPosition="left"
                      icon={INPUT_ICONS.holder}
                      disabled
                    />

                    {/* Error + icon left */}
                    <Input
                      label="Label"
                      placeholder="Icon right"
                      iconPosition="left"
                      icon={INPUT_ICONS.holder}
                      error
                    />
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* ── Interactive demo card ─────────────────────────────────── */}
          <div
            className="flex flex-col gap-5 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Interactive — click to focus, see border change
            </p>

            <div className="grid grid-cols-2 gap-6 max-w-xl">
              <Input label="First Name" placeholder="Enter first name" />
              <Input label="Last Name"  placeholder="Enter last name" />
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                iconPosition="left"
                icon={INPUT_ICONS.holder}
              />
              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                iconPosition="right"
                icon={INPUT_ICONS.holder}
              />
              <Input
                label="Phone"
                placeholder="Invalid number"
                error="Please enter a valid phone number"
              />
              <Input
                label="Referral code"
                placeholder="Disabled"
                disabled
              />
            </div>
          </div>

          {/* ── Token spec card ───────────────────────────────────────── */}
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
                  {["Property", "Value"].map((h) => (
                    <th key={h} className="text-left py-2 pr-8 font-semibold text-[#012730]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Height",                "48 px"],
                  ["Padding",               "px-20 py-10"],
                  ["Border radius",         "8 px"],
                  ["Default border",        "#e7e7e7 (Neutral/Stroke)"],
                  ["Focused border",        "#50ac40 (Primary Green)"],
                  ["Error border (no icon)","#b01f1b (Error/Darker)"],
                  ["Error border (icon)",   "#f44336 (Error/Active)"],
                  ["Disabled border/text",  "#e7e7e7"],
                  ["Label font",            "Poppins Regular 10px, #5b7575"],
                  ["Input font",            "Poppins Medium 14px, #5b7575"],
                  ["Label position",        "absolute left-20 top-[-8px], bg-white px-4"],
                  ["Icon size",             "16 × 16 px"],
                  ["Icon gap",              "10 px"],
                ].map(([prop, val]) => (
                  <tr key={prop} className="border-b border-[#e7e7e7]">
                    <td className="py-1.5 pr-8 font-medium text-[#2d3339] whitespace-nowrap">{prop}</td>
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
