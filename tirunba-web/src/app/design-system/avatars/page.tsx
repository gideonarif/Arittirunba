/**
 * Arif Design System — Avatars page
 * Mirrors the Figma frame: node-id=318-1000
 */

import Avatar from "@/design-system/avatars";

const imgArifpayLogo =
  "http://localhost:3845/assets/1a50d2ccf9a5cd22d3e9e12463884fa1a2ef2ab3.png";

/* ─── Avatar specimen data ──────────────────────────────────────────────── */

const avatarSpecs = [
  {
    src:         "http://localhost:3845/assets/f5f33fb84ab413b1e0eb1016af2fcf1b3c863391.png",
    size:        "xs"      as const,
    shape:       "circle"  as const,
    label:       "16px",
    usage:       "Tables or lists",
  },
  {
    src:         "http://localhost:3845/assets/edda58d2f48050fb7358c4dd0b394501e447e136.png",
    size:        "sm"      as const,
    shape:       "circle"  as const,
    label:       "24px",
    usage:       "UI elements / comments",
  },
  {
    src:         "http://localhost:3845/assets/33e4d3104f1f34917d381656cb047523ff574980.png",
    size:        "md"      as const,
    shape:       "circle"  as const,
    label:       "32px",
    usage:       "Navbars and user lists",
  },
  {
    src:         "http://localhost:3845/assets/2fd794e05c7630c7478467340c93f001c2147291.png",
    size:        "lg"      as const,
    shape:       "circle"  as const,
    label:       "40px",
    usage:       "Profile previews / cards",
  },
  {
    src:         "http://localhost:3845/assets/4166cb36d8103e0c7b1400cac978ebe6bf52eae0.png",
    size:        "xl"      as const,
    shape:       "circle"  as const,
    label:       "48px Circle",
    usage:       "Main nav / account switcher",
  },
  {
    src:         "http://localhost:3845/assets/6004be1cf9a62aa906f14b9c05fc1c0e9c584ce4.png",
    size:        "xl"      as const,
    shape:       "square"  as const,
    label:       "48px Square",
    usage:       "Main nav / account switcher",
  },
];

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function AvatarsPage() {
  return (
    <div className="flex min-h-screen bg-white">
      {/* Left sidebar — info panel */}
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
          Avatars
        </p>

        <p className="text-[16px] font-normal text-[#7f7f7f]">
          Avatars are used to represent a user or an entity. They can appear in
          various sizes depending on where they are used in the interface.
        </p>

        {[
          {
            term: "Circle :",
            desc: " The default avatar shape, used in navigation bars, profile cards, chat apps, and most UI contexts.",
          },
          {
            term: "Square :",
            desc: " Used in account switchers or main navigation bars where a softer rectangular crop is preferred.",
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
          className="inline-flex p-4 rounded-[24px]"
          style={{ backgroundColor: "var(--color-neutral-bg)" }}
        >
          {/* White card — mirrors Figma node 318:1000 */}
          <div
            className="flex flex-col gap-3 p-5 bg-white rounded-[20px] w-[348px]"
            style={{ boxShadow: "var(--shadow-e2)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Avatars
            </p>

            {/* Avatar showcase — dashed border container */}
            <div className="border border-dashed border-[#7c3aed]/40 rounded-lg p-5 w-full">
              <div className="flex items-end gap-7">
                {avatarSpecs.map((spec) => (
                  <div key={spec.label} className="flex flex-col items-center gap-2">
                    <Avatar
                      src={spec.src}
                      alt={spec.usage}
                      size={spec.size}
                      shape={spec.shape}
                    />
                    <span className="text-[9px] font-normal text-[#7f7f7f] whitespace-nowrap">
                      {spec.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Size reference table */}
            <div className="flex flex-col gap-1 pt-1">
              {avatarSpecs.map((spec) => (
                <div key={spec.label} className="flex items-center gap-3">
                  <Avatar
                    src={spec.src}
                    alt={spec.usage}
                    size={spec.size}
                    shape={spec.shape}
                  />
                  <div className="flex flex-col">
                    <span className="text-[11px] font-semibold text-[#2d3339]">
                      {spec.label}
                    </span>
                    <span className="text-[10px] font-normal text-[#7f7f7f]">
                      {spec.usage}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
