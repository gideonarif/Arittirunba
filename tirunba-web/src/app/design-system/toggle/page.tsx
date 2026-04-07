/**
 * Arif Design System — Toggle page
 * Mirrors the Figma frame: node-id=147-674
 */

"use client";

import Toggle from "@/design-system/toggle";

const imgArifpayLogo =
  "http://localhost:3845/assets/1a50d2ccf9a5cd22d3e9e12463884fa1a2ef2ab3.png";

/* Static thumb SVGs for the specimen */
const imgThumbOn       = "http://localhost:3845/assets/3897eb6cb62b862dfdd931b0b5a84bfd56754d54.svg";
const imgThumbOff      = "http://localhost:3845/assets/1b605f9ca890b79a04956d6b0966224f43254eac.svg";
const imgThumbDisabled = "http://localhost:3845/assets/8fce4ec8ca4abbe2d3e14060b7203c98926e9beb.svg";

/* ── Static specimen toggle (display-only, no click handler) ──────────── */
function StaticToggle({
  on,
  disabled = false,
}: {
  on: boolean;
  disabled?: boolean;
}) {
  const trackBg     = on ? "bg-[#3fa8be]"  : "bg-white";
  const trackBorder = disabled ? "border-[#e7e7e7]" : on ? "border-[#3fa8be]" : "border-[#e7e7e7]";
  const thumbSrc    = disabled ? imgThumbDisabled : on ? imgThumbOn : imgThumbOff;
  const thumbPos    = on ? "translate-x-[24px]" : "translate-x-0";

  return (
    <div
      className={`relative flex items-center h-[24px] w-[48px] rounded-[32px] border py-[4px] overflow-hidden ${trackBg} ${trackBorder}`}
    >
      <div className={`absolute size-[24px] shrink-0 ${thumbPos}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={thumbSrc} alt="" className="absolute block max-w-none size-full" />
      </div>
    </div>
  );
}

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function TogglePage() {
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
          Toggle
        </p>

        <p className="text-[16px] font-normal text-[#7f7f7f]">
          Toggles let users switch a setting on or off instantly. They support
          On, Off, and Disabled states. Always pair with a clear label and use
          consistent spacing across form contexts.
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

          {/* ── Specimen card — matches Figma screenshot exactly ──────── */}
          <div
            className="flex flex-col gap-4 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Radio Button
            </p>

            {/* Dashed container — 3 states side by side */}
            <div className="border border-dashed border-[#7c3aed]/40 rounded-lg p-5 w-fit">
              <div className="flex items-center gap-8">
                <div className="flex flex-col items-center gap-2">
                  <StaticToggle on={true} />
                  <span className="text-[9px] font-normal text-[#7f7f7f]">On</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <StaticToggle on={false} />
                  <span className="text-[9px] font-normal text-[#7f7f7f]">Off</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <StaticToggle on={false} disabled />
                  <span className="text-[9px] font-normal text-[#7f7f7f]">Disabled</span>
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
              Interactive — click to toggle
            </p>

            <div className="flex flex-col gap-5">
              {/* Basic on/off */}
              <div className="flex flex-col gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">
                  With Labels
                </p>
                <div className="flex flex-col gap-4">
                  <Toggle defaultChecked={true}  label="Email notifications" />
                  <Toggle defaultChecked={false} label="Push notifications" />
                  <Toggle defaultChecked={true}  label="Dark mode" />
                  <Toggle defaultChecked={false} label="Auto-save drafts" />
                </div>
              </div>

              {/* Label left */}
              <div className="flex flex-col gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">
                  Label — Left
                </p>
                <div className="flex flex-col gap-4">
                  <Toggle defaultChecked={true}  label="Two-factor auth" labelPosition="left" />
                  <Toggle defaultChecked={false} label="Marketing emails"  labelPosition="left" />
                </div>
              </div>

              {/* Disabled states */}
              <div className="flex flex-col gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">
                  Disabled
                </p>
                <div className="flex flex-col gap-4">
                  <Toggle defaultChecked={false} label="Read-only option (off)"  disabled />
                  <Toggle defaultChecked={true}  label="Read-only option (on)"   disabled />
                </div>
              </div>

              {/* No label — icon-only row */}
              <div className="flex flex-col gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">
                  No Label
                </p>
                <div className="flex items-center gap-4">
                  <Toggle defaultChecked={true}  />
                  <Toggle defaultChecked={false} />
                  <Toggle defaultChecked={false} disabled />
                </div>
              </div>
            </div>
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
                  {["Property", "On", "Off", "Disabled"].map((h) => (
                    <th key={h} className="text-left py-2 pr-6 font-semibold text-[#012730]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Track size",    "48 × 24 px",       "48 × 24 px",       "48 × 24 px"],
                  ["Border radius", "32 px",            "32 px",            "32 px"],
                  ["Background",    "#3fa8be",          "white",            "white"],
                  ["Border",        "#3fa8be",          "#e7e7e7",          "#e7e7e7"],
                  ["Thumb size",    "24 × 24 px",       "24 × 24 px",       "24 × 24 px"],
                  ["Thumb pos",     "right (translate 24px)", "left (0)",  "left (0)"],
                  ["Opacity",       "100%",             "100%",             "70%"],
                  ["Cursor",        "pointer",          "pointer",          "not-allowed"],
                  ["Transition",    "200 ms colors + transform", "—",      "—"],
                ].map(([prop, ...vals]) => (
                  <tr key={prop} className="border-b border-[#e7e7e7]">
                    <td className="py-1.5 pr-6 font-medium text-[#2d3339] whitespace-nowrap">{prop}</td>
                    {vals.map((v, i) => <td key={i} className="py-1.5 pr-6">{v}</td>)}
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
