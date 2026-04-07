/**
 * Arif Design System — Spacing System page
 * Mirrors the Figma frame: node-id=147-497
 */

const imgArifpayLogo =
  "http://localhost:3845/assets/1a50d2ccf9a5cd22d3e9e12463884fa1a2ef2ab3.png";

/* ─── Data ─────────────────────────────────────────────────────────────── */

interface SpacingToken {
  token: string;   // e.g. "#0"
  value: number;   // px value
}

const spacingTokens: SpacingToken[] = [
  { token: "#0", value: 4  },
  { token: "#1", value: 8  },
  { token: "#2", value: 16 },
  { token: "#3", value: 24 },
  { token: "#4", value: 32 },
  { token: "#5", value: 40 },
  { token: "#6", value: 48 },
  { token: "#7", value: 64 },
];

/* ─── Sub-components ────────────────────────────────────────────────────── */

/** Visual preview: two dots with a coloured bar between them whose width = spacing value */
function SpacingPreview({ value }: { value: number }) {
  return (
    <div
      className="flex items-center justify-center min-h-[64px] p-4 w-full overflow-hidden"
      style={{ backgroundColor: "var(--color-neutral-bg)" }}
    >
      {/* Left dot */}
      <div
        className="shrink-0 rounded-full size-4 border-2 border-white"
        style={{ backgroundColor: "#83c490" }}
      />
      {/* Spacing bar */}
      <div
        className="shrink-0 h-8"
        style={{
          width: value,
          backgroundColor: "var(--color-neutral-bg)",
        }}
      />
      {/* Right dot */}
      <div
        className="shrink-0 rounded-full size-4 border-2 border-white"
        style={{ backgroundColor: "#83c490" }}
      />
    </div>
  );
}

function SpacingCard({ token }: { token: SpacingToken }) {
  return (
    <div className="flex flex-col border border-black/10 rounded-lg overflow-hidden bg-white shrink-0">
      <SpacingPreview value={token.value} />
      <div className="flex flex-col px-2 py-1.5 bg-white whitespace-nowrap">
        <span className="text-[12px] font-medium leading-5 text-[#2d3339]">
          {token.token}
        </span>
        <span className="text-[9px] font-normal text-[#7f7f7f]">
          {token.value}
        </span>
      </div>
    </div>
  );
}

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function SpacingSystemPage() {
  return (
    <div className="flex min-h-screen bg-white">
      {/* Left sidebar — info panel */}
      <aside className="flex flex-col gap-4 p-[17px] border border-black/10 bg-white overflow-hidden shrink-0 w-[310px]">
        {/* Logo */}
        <div className="h-[34px] w-[123px] relative shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgArifpayLogo}
            alt="Arifpay logo"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        <p className="text-[40px] font-extrabold leading-none text-black">
          Spacing
        </p>

        <p className="text-[16px] font-normal text-[#7f7f7f]">
          Generate using a fixed base for best result.
        </p>

        <p className="text-[16px] font-bold text-black">
          These are the values you will be able to use throughout the project
        </p>
      </aside>

      {/* Main content */}
      <main className="flex-1 border border-black/10 bg-white overflow-x-auto py-10 px-4">
        <div
          className="inline-flex flex-col p-4 rounded-[24px]"
          style={{ backgroundColor: "var(--color-neutral-bg)" }}
        >
          {/* Spacing card */}
          <div
            className="flex flex-col gap-3 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Spacing
            </p>

            {/* Token row */}
            <div className="flex gap-4 items-start">
              {spacingTokens.map((t) => (
                <SpacingCard key={t.token} token={t} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
