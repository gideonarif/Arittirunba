/**
 * Arif Design System — Search page
 * Mirrors the Figma frame: node-id=308-1040
 */

import SearchInput from "@/design-system/search";

const imgArifpayLogo  = "http://localhost:3845/assets/1a50d2ccf9a5cd22d3e9e12463884fa1a2ef2ab3.png";
const imgSearchDark   = "http://localhost:3845/assets/700521cc3a306c84e64fc99427671381c9d6b105.svg";
const imgSearchLight  = "http://localhost:3845/assets/6bf2e11643593f55158bbc6f209b55c94d3112a5.svg";
const imgVectorA      = "http://localhost:3845/assets/398d0daaef683a0cb0f3bcd3ceed87fdc62f8359.svg";
const imgVectorB      = "http://localhost:3845/assets/f594f70a686222534b7e0f768e79e324c779a49e.svg";

/* ── Static specimen helpers ──────────────────────────────────────────── */

function ClearIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="absolute inset-1/4">
        <div className="absolute inset-[-12.5%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgVectorA} alt="" className="block max-w-none size-full" />
        </div>
      </div>
      <div className="absolute inset-1/4">
        <div className="absolute inset-[-12.5%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgVectorB} alt="" className="block max-w-none size-full" />
        </div>
      </div>
    </div>
  );
}

/* Generic static search bar */
function StaticBar({
  text,
  active = false,
  showClear = false,
  width = "w-[353px]",
}: {
  text?: string;
  active?: boolean;
  showClear?: boolean;
  width?: string;
}) {
  return (
    <div
      className={`bg-white border flex h-[48px] items-center gap-[10px] px-[20px] py-[10px] rounded-[8px] ${width}
        ${active ? "border-[#3fa8be]" : "border-[#e7e7e7]"}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={active ? imgSearchLight : imgSearchDark} alt="" className="size-[24px] shrink-0" />
      {text !== undefined && (
        <span className="flex-1 min-w-0 text-[14px] font-semibold leading-[18px] text-[#5b7575] truncate">
          {text}
        </span>
      )}
      {showClear && <ClearIcon />}
    </div>
  );
}

/* Static dropdown */
function StaticDropdown({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="bg-white flex flex-col px-[20px] py-[16px] rounded-b-[8px] w-full"
      style={{ boxShadow: "0px 16px 40px -8px rgba(88,92,95,0.16)" }}
    >
      {children}
    </div>
  );
}

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function SearchPage() {
  return (
    <div className="flex min-h-screen bg-white">

      {/* ── Left sidebar ──────────────────────────────────────────────── */}
      <aside className="flex flex-col gap-4 p-[17px] border border-black/10 bg-white overflow-hidden shrink-0 w-[310px]">
        <div className="h-[34px] w-[123px] relative shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgArifpayLogo} alt="Arifpay logo" className="absolute inset-0 w-full h-full object-cover" />
        </div>

        <p className="text-[40px] font-extrabold leading-none text-black">Search</p>

        <p className="text-[16px] font-normal text-[#7f7f7f]">
          A lightweight search input that guides users through finding content with four key states:
        </p>

        <ul className="list-disc pl-6 flex flex-col gap-1 text-[16px] font-normal text-[#7f7f7f]">
          <li>Default (Icon / Icon + Text) – Shows where users can start a search.</li>
          <li>Focus – Highlights the input and allows typing.</li>
          <li>Suggestion / Typing – Displays live suggestions as the user types.</li>
          <li>No Results – Informs the user when no matches are found.</li>
        </ul>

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
              Search States
            </p>

            {/* All 5 states in a dashed container — matches Figma row */}
            <div className="border border-dashed border-[#7c3aed]/40 rounded-lg p-6">
              <div className="flex flex-wrap items-start gap-6">

                {/* 1. Icon only */}
                <div className="flex flex-col items-center gap-2">
                  <div className="bg-white border border-[#e7e7e7] flex items-center justify-center rounded-[8px] size-[48px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={imgSearchDark} alt="" className="size-[24px]" />
                  </div>
                  <span className="text-[9px] text-[#7f7f7f]">Icon</span>
                </div>

                {/* 2. Icon + Text */}
                <div className="flex flex-col items-center gap-2">
                  <StaticBar text="Search" showClear width="w-[180px]" />
                  <span className="text-[9px] text-[#7f7f7f]">Icon + Text</span>
                </div>

                {/* 3. Type (focused, cursor) */}
                <div className="flex flex-col items-center gap-2">
                  <StaticBar text="|" active showClear width="w-[353px]" />
                  <span className="text-[9px] text-[#7f7f7f]">Type (Focused)</span>
                </div>

                {/* 4. Suggestion / Typing */}
                <div className="flex flex-col items-center gap-2">
                  <div className="flex flex-col w-[353px]">
                    <StaticBar text="Option" active showClear width="w-full" />
                    <StaticDropdown>
                      <div className="flex flex-col gap-[24px]">
                        {["Option 1", "Option 4", "Option 3"].map(o => (
                          <span key={o} className="text-[14px] font-medium text-[#5b7575]">{o}</span>
                        ))}
                      </div>
                    </StaticDropdown>
                  </div>
                  <span className="text-[9px] text-[#7f7f7f]">Suggestion / Typing</span>
                </div>

                {/* 5. No Results */}
                <div className="flex flex-col items-center gap-2">
                  <div className="flex flex-col w-[353px]">
                    <StaticBar text="Item not found" active showClear width="w-full" />
                    <StaticDropdown>
                      <span className="text-[14px] font-medium text-[#5b7575]">No item found</span>
                    </StaticDropdown>
                  </div>
                  <span className="text-[9px] text-[#7f7f7f]">No Results</span>
                </div>

              </div>
            </div>
          </div>

          {/* ── Interactive demos ─────────────────────────────────────── */}
          <div
            className="flex flex-col gap-5 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Interactive — type to see suggestions and no-results states
            </p>

            <div className="flex flex-wrap items-start gap-8">

              {/* Full-width with suggestions */}
              <div className="flex flex-col gap-2 w-[353px]">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">
                  Full width (with options)
                </p>
                <SearchInput
                  variant="full"
                  placeholder="Search products…"
                  options={["Option 1", "Option 2", "Option 3", "Option 4", "Option 5", "Something else"]}
                  className="w-[353px]"
                />
              </div>

              {/* Icon-only that expands */}
              <div className="flex flex-col gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">
                  Icon-only (expands on click)
                </p>
                <SearchInput
                  variant="icon"
                  placeholder="Search…"
                  options={["Apple", "Banana", "Mango", "Orange", "Papaya"]}
                  className="w-[48px] data-[expanded=true]:w-[353px]"
                />
              </div>

              {/* No-results demo */}
              <div className="flex flex-col gap-2 w-[353px]">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">
                  Limited options (triggers No Results)
                </p>
                <SearchInput
                  variant="full"
                  placeholder="Search fruit…"
                  options={["Apple", "Banana"]}
                  className="w-[353px]"
                />
              </div>

            </div>
          </div>

          {/* ── Spec card ─────────────────────────────────────────────── */}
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
                  {["State", "Border", "Search icon", "Notes"].map(h => (
                    <th key={h} className="text-left py-2 pr-6 font-semibold text-[#012730]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Icon",               "#e7e7e7", "Dark / muted", "48 × 48 px, icon only"],
                  ["Icon + Text",        "#e7e7e7", "Dark / muted", "Compact, shows 'Search' + clear"],
                  ["Type (focused)",     "#3fa8be", "Dark / muted", "Full-width, cursor shown"],
                  ["Suggestion/Typing",  "#3fa8be", "Teal",         "Dropdown: Poppins Medium 14px, gap-24px, E3 shadow"],
                  ["No Results",         "#3fa8be", "Teal",         "Dropdown: 'No item found'"],
                ].map(([state, ...vals]) => (
                  <tr key={state} className="border-b border-[#e7e7e7]">
                    <td className="py-1.5 pr-6 font-medium text-[#2d3339] whitespace-nowrap">{state}</td>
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
