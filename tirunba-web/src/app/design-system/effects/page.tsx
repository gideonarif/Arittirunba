/**
 * Arif Design System — Effects / Drop Shadows page
 * Mirrors the Figma frame: node-id=147-597
 */

const imgArifpayLogo =
  "http://localhost:3845/assets/1a50d2ccf9a5cd22d3e9e12463884fa1a2ef2ab3.png";

/* ─── Data ─────────────────────────────────────────────────────────────── */

interface ShadowToken {
  name: string;
  shadow: string;
  label: string;
  description: string;
}

const shadowTokens: ShadowToken[] = [
  {
    name: "E0",
    shadow: "0px 0px 0px 0px rgba(27,28,29,0)",
    label: "No Shadow",
    description: "0 · 0 · 0 · 0",
  },
  {
    name: "E1",
    shadow: "0px 2px 4px 0px rgba(27,28,29,0.04)",
    label: "Subtle",
    description: "0 · 2 · 4 · 0",
  },
  {
    name: "E2",
    shadow: "0px 16px 32px -12px rgba(88,92,95,0.1)",
    label: "Elevation",
    description: "0 · 16 · 32 · −12",
  },
  {
    name: "E3",
    shadow: "0px 16px 40px -8px rgba(88,92,95,0.16)",
    label: "High",
    description: "0 · 16 · 40 · −8",
  },
];

/* ─── Sub-components ────────────────────────────────────────────────────── */

function ShadowCard({ token }: { token: ShadowToken }) {
  return (
    <div
      className="flex flex-col border border-black/10 rounded-lg overflow-hidden bg-white shrink-0 w-[126px] self-stretch"
    >
      {/* Preview */}
      <div
        className="flex items-center justify-center p-[35px] shrink-0 w-full"
        style={{ backgroundColor: "var(--color-neutral-bg)" }}
      >
        <div
          className="size-14 rounded-[3px] bg-white"
          style={{ boxShadow: token.shadow }}
        />
      </div>

      {/* Label */}
      <div className="flex flex-col px-2 py-1.5 bg-white w-full">
        <span className="text-[12px] font-medium text-[#2d3339] whitespace-nowrap">
          {token.name}
        </span>
        <span className="text-[9px] font-normal text-[#7f7f7f] whitespace-nowrap">
          {token.label}
        </span>
        <span className="text-[9px] font-normal text-[#7f7f7f] whitespace-nowrap mt-0.5">
          {token.description}
        </span>
      </div>
    </div>
  );
}

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function EffectsPage() {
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
          Effect
        </p>

        <p className="text-[16px] font-normal text-[#7f7f7f]">
          Generate using a fixed base for best result.
        </p>

        {[
          {
            term: "Elevation :",
            desc: " Your brand color defines the interface's feel and elicits emotion, used consistently across interactive elements.",
          },
          {
            term: "Sunken :",
            desc: " Gray is foundational in UI design, used for text, form fields, backgrounds, and dividers.",
          },
          {
            term: "Glow :",
            desc: " Secondary to the primary color, these grab attention and support brand identity in components like labels. ",
          },
        ].map(({ term, desc }) => (
          <p key={term} className="text-[16px] font-normal text-[#7f7f7f]">
            <span className="font-bold text-black">{term}</span>
            {desc}
          </p>
        ))}

        <p className="text-[16px] font-bold text-black">
          These are the values you will be able to use throughout the project.
        </p>
      </aside>

      {/* Main content */}
      <main className="flex-1 border border-black/10 bg-white overflow-x-auto py-10 px-4">
        <div
          className="inline-flex flex-col p-4 rounded-[24px]"
          style={{ backgroundColor: "var(--color-neutral-bg)" }}
        >
          {/* Effects card */}
          <div
            className="flex flex-col gap-3 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "var(--shadow-e2)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Effects
            </p>

            {/* Token row */}
            <div className="flex gap-4 items-stretch h-[153px]">
              {shadowTokens.map((t) => (
                <ShadowCard key={t.name} token={t} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
