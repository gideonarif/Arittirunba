/**
 * Arif Design System — Color System page
 * Mirrors the Figma frame: node-id=2004-3
 */

const imgArifpayLogo =
  "http://localhost:3845/assets/1a50d2ccf9a5cd22d3e9e12463884fa1a2ef2ab3.png";

/* ─── Data ─────────────────────────────────────────────────────────────── */

interface ColorSwatch {
  label: string;
  hex: string;
  bg: string; // Tailwind arbitrary or inline style
}

interface ColorGroup {
  title: string;
  swatches: ColorSwatch[];
}

const colorGroups: ColorGroup[] = [
  {
    title: "Primary Green",
    swatches: [
      { label: "Light Green",   hex: "EEF7EC", bg: "#eef7ec" },
      { label: "Medium Green",  hex: "50AC40", bg: "#50ac40" },
      { label: "Dark Green",    hex: "083600", bg: "#083600" },
    ],
  },
  {
    title: "Secondary",
    swatches: [
      { label: "100",        hex: "ECF7F9", bg: "#ecf7f9" },
      { label: "Main Blue",  hex: "3FA8BE", bg: "#3fa8be" },
      { label: "Dark Blue",  hex: "00252C", bg: "#00252c" },
    ],
  },
  {
    title: "Text Color",
    swatches: [
      { label: "Disabled 2", hex: "F2F4F3", bg: "#cccccc" },
      { label: "Disabled 1", hex: "A2A4A3", bg: "#acaead" },
      { label: "White",      hex: "000000", bg: "#ffffff" },
      { label: "Sub Text",   hex: "A1A3A2", bg: "#5b7575" },
      { label: "Bold Text",  hex: "111111", bg: "#012730" },
    ],
  },
  {
    title: "Bg & Stroke",
    swatches: [
      { label: "Stroke",       hex: "E7E7E7", bg: "#e7e7e7" },
      { label: "Background 2", hex: "D9D9D9", bg: "#f9f9f9" },
      { label: "Background 1", hex: "CCCCCC", bg: "#ffffff" },
    ],
  },
  {
    title: "Error/Failed",
    swatches: [
      { label: "InActive", hex: "FBE6E8", bg: "#fbe6e8" },
      { label: "Active",   hex: "D00416", bg: "#d00416" },
    ],
  },
  {
    title: "Warning",
    swatches: [
      { label: "InActive", hex: "FCF8E6", bg: "#fcf8e6" },
      { label: "Active",   hex: "DFB400", bg: "#dfb400" },
    ],
  },
  {
    title: "Success",
    swatches: [
      { label: "InActive", hex: "E9F9F1", bg: "#e9f9f1" },
      { label: "Active",   hex: "1FC16B", bg: "#1fc16b" },
    ],
  },
];

/* ─── Sub-components ────────────────────────────────────────────────────── */

function Swatch({ swatch }: { swatch: ColorSwatch }) {
  return (
    <div className="flex flex-col border-l border-black/10 first:border-l-0">
      <div
        className="h-24 w-32 shrink-0"
        style={{ backgroundColor: swatch.bg }}
      />
      <div className="flex flex-col px-2 py-1.5 bg-white w-32">
        <span className="text-[12px] font-medium leading-5 whitespace-nowrap text-[#2d3339]">
          {swatch.label}
        </span>
        <span className="text-[9px] font-normal uppercase text-[#7f7f7f]">
          {swatch.hex}
        </span>
      </div>
    </div>
  );
}

function ColorCard({ group }: { group: ColorGroup }) {
  return (
    <div
      className="flex flex-col gap-3 p-5 bg-white rounded-[20px]"
      style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
    >
      <p className="text-[12px] font-semibold uppercase tracking-wide shrink-0 text-black">
        {group.title}
      </p>
      <div className="flex border border-black/10 rounded-lg overflow-hidden w-fit">
        {group.swatches.map((s) => (
          <Swatch key={s.label} swatch={s} />
        ))}
      </div>
    </div>
  );
}

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function ColorSystemPage() {
  return (
    <div className="flex min-h-screen bg-white">
      {/* Left sidebar — info panel */}
      <aside
        className="flex flex-col gap-4 p-[17px] border border-black/10 bg-white overflow-hidden shrink-0 w-[310px]"
      >
        {/* Logo */}
        <div className="h-[34px] w-[123px] relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgArifpayLogo}
            alt="Arifpay logo"
            className="object-cover w-full h-full"
          />
        </div>

        {/* Heading */}
        <p className="text-[40px] font-extrabold leading-none text-black">
          Color
        </p>

        {/* Description paragraphs */}
        <p className="text-[16px] font-normal text-[#7f7f7f]">
          A color palette is simply a set of colors that work well together,
          combined to form a brand or a concept.
        </p>

        {[
          {
            term: "Primary colors :",
            desc: " Your brand color defines the interface's feel and elicits emotion, used consistently across interactive elements.",
          },
          {
            term: "Neutral colors :",
            desc: " Gray is foundational in UI design, used for text, form fields, backgrounds, and dividers.",
          },
          {
            term: "Accent colors :",
            desc: "  Secondary to the primary color, these grab attention and support brand identity in components like labels. ",
          },
          {
            term: "Feedback colors :",
            desc: "  Highlight semantic states to provide visual feedback and warnings during interface use.",
          },
        ].map(({ term, desc }) => (
          <p key={term} className="text-[16px] font-normal text-[#7f7f7f]">
            <span className="font-bold text-black">{term}</span>
            {desc}
          </p>
        ))}
      </aside>

      {/* Main content — color token grid */}
      <main
        className="flex-1 border border-black/10 bg-white overflow-hidden py-10 px-4"
      >
        <div
          className="flex flex-col gap-4 p-4 rounded-[24px]"
          style={{ backgroundColor: "#d7e7d9" }}
        >
          {colorGroups.map((group) => (
            <ColorCard key={group.title} group={group} />
          ))}
        </div>
      </main>
    </div>
  );
}
