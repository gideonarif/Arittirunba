/**
 * Arif Design System — Buttons page
 * Mirrors the Figma frame: node-id=147-688
 */

import Button, { BUTTON_ICONS } from "@/design-system/buttons";

const imgArifpayLogo =
  "http://localhost:3845/assets/1a50d2ccf9a5cd22d3e9e12463884fa1a2ef2ab3.png";

/* ─── Specimen grid rows (mirrors the Figma screenshot layout) ──────────── */

function SpecRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">
        {label}
      </p>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </div>
  );
}

export default function ButtonsPage() {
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
          Buttons
        </p>

        <p className="text-[16px] font-normal text-[#7f7f7f]">
          Buttons are action triggers within the UI. Variants include primary,
          secondary, tertiary, icon-only, and destructive. Each button style is
          responsive, accessible, and optimized for both desktop and mobile.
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

          {/* ── Specimen card — all Figma variants ─────────────────────── */}
          <div
            className="flex flex-col gap-5 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Buttons
            </p>

            {/* Dashed specimen container */}
            <div className="border border-dashed border-[#7c3aed]/40 rounded-lg p-6 flex flex-col gap-6">

              {/* Row 1 — Primary variants */}
              <SpecRow label="Primary">
                {/* Primary default */}
                <div className="flex flex-col items-center gap-1">
                  <Button variant="primary">Primary</Button>
                  <span className="text-[9px] text-[#7f7f7f]">Default</span>
                </div>
                {/* Primary hovered state (static demo) */}
                <div className="flex flex-col items-center gap-1">
                  <Button
                    variant="primary"
                    className="shadow-[0px_2px_4px_0px_rgba(27,28,29,0.04)]"
                  >
                    Primary
                  </Button>
                  <span className="text-[9px] text-[#7f7f7f]">Hovered</span>
                </div>
                {/* Text primary */}
                <div className="flex flex-col items-center gap-1">
                  <Button variant="text">Text Primary</Button>
                  <span className="text-[9px] text-[#7f7f7f]">Text</span>
                </div>
                {/* Text secondary (with icon) */}
                <div className="flex flex-col items-center gap-1">
                  <Button variant="text" icon={BUTTON_ICONS.textGreen}>
                    Text secondary
                  </Button>
                  <span className="text-[9px] text-[#7f7f7f]">Text + Icon</span>
                </div>
              </SpecRow>

              <div className="h-px bg-[#e7e7e7]" />

              {/* Row 2 — Secondary variants */}
              <SpecRow label="Secondary">
                {/* Secondary default */}
                <div className="flex flex-col items-center gap-1">
                  <Button variant="secondary">Secondary</Button>
                  <span className="text-[9px] text-[#7f7f7f]">Default</span>
                </div>
                {/* Secondary hovered (static) */}
                <div className="flex flex-col items-center gap-1">
                  <Button
                    variant="secondary"
                    className="!border-[#50ac40] shadow-[0px_2px_4px_0px_rgba(27,28,29,0.04)]"
                  >
                    Secondary
                  </Button>
                  <span className="text-[9px] text-[#7f7f7f]">Hovered</span>
                </div>
                {/* Disabled */}
                <div className="flex flex-col items-center gap-1">
                  <Button variant="secondary" disabled>
                    Disabled
                  </Button>
                  <span className="text-[9px] text-[#7f7f7f]">Disabled</span>
                </div>
                {/* Primary + icon */}
                <div className="flex flex-col items-center gap-1">
                  <Button variant="primary" icon={BUTTON_ICONS.primaryWhite}>
                    Icon Button
                  </Button>
                  <span className="text-[9px] text-[#7f7f7f]">Primary + Icon</span>
                </div>
              </SpecRow>

              <div className="h-px bg-[#e7e7e7]" />

              {/* Row 3 — Icon variants */}
              <SpecRow label="Icon variants">
                {/* Secondary + icon */}
                <div className="flex flex-col items-center gap-1">
                  <Button variant="secondary" icon={BUTTON_ICONS.secondaryDark}>
                    Ic.secondary
                  </Button>
                  <span className="text-[9px] text-[#7f7f7f]">Secondary + Icon</span>
                </div>
                {/* Primary + icon hovered (E3 shadow) */}
                <div className="flex flex-col items-center gap-1">
                  <Button
                    variant="primary"
                    icon={BUTTON_ICONS.primaryWhite}
                    className="shadow-[0px_16px_40px_-8px_rgba(88,92,95,0.16)]"
                  >
                    Hovered
                  </Button>
                  <span className="text-[9px] text-[#7f7f7f]">Primary Icon Hovered</span>
                </div>
                {/* Disabled + icon */}
                <div className="flex flex-col items-center gap-1">
                  <Button variant="secondary" icon={BUTTON_ICONS.disabledGray} disabled>
                    Disabled
                  </Button>
                  <span className="text-[9px] text-[#7f7f7f]">Disabled + Icon</span>
                </div>
              </SpecRow>

            </div>
          </div>

          {/* ── Spec reference card ────────────────────────────────────── */}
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
                  {["Token", "Primary", "Secondary", "Text"].map((h) => (
                    <th key={h} className="text-left py-2 pr-6 font-semibold text-[#012730]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Height",       "48 px",         "48 px",         "48 px"],
                  ["Padding",      "px-16 py-8",    "px-20 py-10",   "px-16 py-8"],
                  ["Border radius","8 px",          "8 px",          "8 px"],
                  ["Background",   "#50ac40",       "white",         "transparent"],
                  ["Border",       "none",          "#e7e7e7",       "none"],
                  ["Text colour",  "white",         "#012730",       "#50ac40"],
                  ["Font",         "Regular 16px",  "Regular 16px",  "SemiBold 14px"],
                  ["Hover shadow", "E1 / E3 (icon)","E1",            "underline"],
                  ["Disabled",     "opacity-50",    "text #cbcbcb",  "text #acaead"],
                ].map(([token, ...vals]) => (
                  <tr key={token} className="border-b border-[#e7e7e7]">
                    <td className="py-1.5 pr-6 font-medium text-[#2d3339]">{token}</td>
                    {vals.map((v, i) => (
                      <td key={i} className="py-1.5 pr-6">{v}</td>
                    ))}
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
