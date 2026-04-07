/**
 * Arif Design System — Checkboxes page
 * Mirrors the Figma frame: node-id=147-659
 */

import Checkbox from "@/design-system/checkboxes";

const imgArifpayLogo =
  "http://localhost:3845/assets/1a50d2ccf9a5cd22d3e9e12463884fa1a2ef2ab3.png";

/* ─── Specimen data ─────────────────────────────────────────────────────── */

const states = [
  { forceState: "default"  as const, label: "Default"  },
  { forceState: "selected" as const, label: "Selected" },
  { forceState: "hovered"  as const, label: "Hovered"  },
  { forceState: "disabled" as const, label: "Disabled" },
];

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function CheckboxesPage() {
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
          Checkboxes
        </p>

        <p className="text-[16px] font-normal text-[#7f7f7f]">
          Checkboxes let users select multiple options and are often used in
          forms and filters. They support default, selected, and disabled
          states. Always pair with clear labels and use consistent spacing.
        </p>

        <p className="text-[16px] font-bold text-black">
          These are the values you will be able to use throughout the project
        </p>
      </aside>

      {/* ── Main content ──────────────────────────────────────────────── */}
      <main className="flex-1 border border-black/10 bg-white overflow-x-auto py-10 px-4">
        <div
          className="inline-flex flex-col p-4 rounded-[24px]"
          style={{ backgroundColor: "var(--color-neutral-bg)" }}
        >
          {/* White card */}
          <div
            className="flex flex-col gap-3 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Checkboxes
            </p>

            {/* States row — dashed border container (252 × 84 px from Figma) */}
            <div
              className="border border-dashed border-[#7c3aed]/40 rounded-lg"
              style={{ width: 252, height: 84 }}
            >
              <div className="flex items-center justify-around h-full px-2">
                {states.map(({ forceState }) => (
                  <Checkbox key={forceState} forceState={forceState} />
                ))}
              </div>
            </div>

            {/* State labels */}
            <div
              className="flex items-center justify-around"
              style={{ width: 252 }}
            >
              {states.map(({ label }) => (
                <span
                  key={label}
                  className="text-[10px] font-normal text-[#7f7f7f] w-[44px] text-center"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* ── Interactive demo ────────────────────────────────────── */}
          <div
            className="flex flex-col gap-3 p-5 bg-white rounded-[20px] mt-4"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Interactive
            </p>

            <div className="flex flex-col gap-3">
              {[
                "Receive email notifications",
                "Subscribe to newsletter",
                "Accept terms and conditions",
              ].map((label, i) => (
                <label
                  key={label}
                  className="flex items-center gap-3 cursor-pointer select-none group"
                >
                  <Checkbox defaultChecked={i === 0} />
                  <span className="text-[14px] font-normal text-[#2d3339]">
                    {label}
                  </span>
                </label>
              ))}

              {/* Disabled example */}
              <label className="flex items-center gap-3 cursor-not-allowed select-none">
                <Checkbox forceState="disabled" />
                <span className="text-[14px] font-normal text-[#acaead]">
                  Disabled option
                </span>
              </label>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
