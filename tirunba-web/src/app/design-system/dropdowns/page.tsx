/**
 * Arif Design System — Drop Downs page
 * Mirrors the Figma frame: node-id=147-702
 */

"use client";

import Dropdown from "@/design-system/dropdowns";

const imgArifpayLogo =
  "http://localhost:3845/assets/1a50d2ccf9a5cd22d3e9e12463884fa1a2ef2ab3.png";

const options = [
  { value: "option1", label: "Option 1" },
  { value: "option2", label: "Option 2" },
  { value: "option3", label: "Option 3" },
];

/* ── Specimen: static open states matching Figma exactly ────────────────── */

/* We use static representations matching the Figma screenshot for the
   showcase row, then show live interactive instances below. */

const imgArrowUp =
  "http://localhost:3845/assets/6aa239c1e47fc611f998bcd5ca7247068f9e677d.svg";
const imgArrowDown =
  "http://localhost:3845/assets/6e8789e0a6a4eb11e82f1d91bb419372be7171fd.svg";
const imgChecked =
  "http://localhost:3845/assets/2d4908f5bd36a55d377052ee4144497c627dd205.svg";

function CompactView() {
  return (
    <div className="relative w-[353px]">
      <div className="absolute left-[20px] top-[-8px] z-[2] bg-white flex items-center px-[4px] h-[16px]">
        <span className="text-[10px] font-normal text-[#5b7575] whitespace-nowrap leading-none">Label</span>
      </div>
      <div className="flex items-center gap-[10px] h-[48px] w-full px-[20px] py-[10px] rounded-[8px] border border-[#e7e7e7] bg-white z-[1]">
        <span className="flex-1 text-[14px] font-medium text-[#5b7575] leading-none">Business Type</span>
        <div className="shrink-0 size-[24px] relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgArrowDown} alt="expand" className="absolute block max-w-none size-full" />
        </div>
      </div>
    </div>
  );
}

function ListViewOpen() {
  return (
    <div className="relative w-[353px]">
      {/* Trigger */}
      <div className="relative flex flex-col gap-[8px] items-start w-full">
        <div className="absolute left-[20px] top-[-8px] z-[2] bg-white flex items-center px-[4px] h-[16px]">
          <span className="text-[10px] font-normal text-[#5b7575] whitespace-nowrap leading-none">Label</span>
        </div>
        <div
          className="flex items-center gap-[10px] h-[48px] w-full px-[20px] py-[10px] rounded-t-[8px] border border-[#50ac40] bg-white z-[1]"
          style={{ boxShadow: "0px 16px 40px -8px rgba(88,92,95,0.16)" }}
        >
          <span className="flex-1 text-[14px] font-medium text-[#5b7575] leading-none">Business Type</span>
          <div className="shrink-0 size-[24px] relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgArrowUp} alt="collapse" className="absolute block max-w-none size-full" />
          </div>
        </div>
      </div>
      {/* Open list */}
      <div
        className="w-full bg-white border border-t-0 border-[#50ac40] rounded-b-[8px]"
        style={{ boxShadow: "0px 16px 40px -8px rgba(88,92,95,0.16)" }}
      >
        <div className="flex flex-col gap-[24px] px-[20px] py-[16px]">
          {["Option 1", "Option 4", "Option 3"].map((o) => (
            <span key={o} className="text-[14px] font-medium text-[#5b7575] leading-none">{o}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function MultiSelectOpen() {
  return (
    <div className="relative w-[353px]">
      {/* Trigger */}
      <div className="relative flex flex-col gap-[8px] items-start w-full">
        <div className="absolute left-[20px] top-[-8px] z-[2] bg-white flex items-center px-[4px] h-[16px]">
          <span className="text-[10px] font-normal text-[#5b7575] whitespace-nowrap leading-none">Label</span>
        </div>
        <div
          className="flex items-center gap-[10px] h-[48px] w-full px-[20px] py-[10px] rounded-t-[8px] border border-[#50ac40] bg-white z-[1]"
          style={{ boxShadow: "0px 16px 40px -8px rgba(88,92,95,0.16)" }}
        >
          <span className="flex-1 text-[14px] font-medium text-[#5b7575] leading-none">Business Type</span>
          <div className="shrink-0 size-[24px] relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgArrowUp} alt="collapse" className="absolute block max-w-none size-full" />
          </div>
        </div>
      </div>
      {/* Open multi-select list */}
      <div
        className="w-full bg-white border border-t-0 border-[#50ac40] rounded-b-[8px]"
        style={{ boxShadow: "0px 16px 40px -8px rgba(88,92,95,0.16)" }}
      >
        <div className="flex flex-col gap-[24px] px-[20px] py-[16px]">
          {/* Unchecked */}
          <div className="flex items-center gap-[8px]">
            <div className="relative shrink-0 size-[24px] overflow-clip">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[19px]">
                <div className="size-[19px] rounded-[2px] border border-[#e7e7e7]" />
              </div>
            </div>
            <span className="text-[14px] font-medium text-[#5b7575] leading-none">Option 1</span>
          </div>
          {/* Checked */}
          <div className="flex items-center gap-[8px]">
            <div className="relative shrink-0 size-[24px] overflow-clip">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[19px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imgChecked} alt="checked" className="absolute block max-w-none size-full" />
              </div>
            </div>
            <span className="text-[14px] font-medium text-[#5b7575] leading-none">Option 2</span>
          </div>
          {/* Unchecked */}
          <div className="flex items-center gap-[8px]">
            <div className="relative shrink-0 size-[24px] overflow-clip">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[19px]">
                <div className="size-[19px] rounded-[2px] border border-[#e7e7e7]" />
              </div>
            </div>
            <span className="text-[14px] font-medium text-[#5b7575] leading-none">Option 3</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function DropdownsPage() {
  return (
    <div className="flex min-h-screen bg-white">

      {/* Left sidebar */}
      <aside className="flex flex-col gap-4 p-[17px] border border-black/10 bg-white overflow-hidden shrink-0 w-[310px]">
        <div className="h-[34px] w-[123px] relative shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgArifpayLogo} alt="Arifpay logo" className="absolute inset-0 w-full h-full object-cover" />
        </div>

        <p className="text-[40px] font-extrabold leading-none text-black">Drop Downs</p>

        <p className="text-[16px] font-normal text-[#7f7f7f]">
          Dropdowns allow users to select one or more options from a list.
          Variants include single-select and multi-select. Behavior, transitions,
          and empty states are standardized for predictable interaction.
        </p>

        <p className="text-[16px] font-bold text-black">
          These are the values you will be able to use throughout the project
        </p>
      </aside>

      {/* Main content */}
      <main className="flex-1 border border-black/10 bg-white overflow-x-auto py-10 px-4">
        <div
          className="inline-flex flex-col gap-4 p-4 rounded-[24px]"
          style={{ backgroundColor: "var(--color-neutral-bg)" }}
        >

          {/* ── Figma specimen card ──────────────────────────────── */}
          <div
            className="flex flex-col gap-4 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Dropdowns
            </p>

            {/* Three variants side-by-side in dashed container */}
            <div className="border border-dashed border-[#7c3aed]/40 rounded-lg p-6">
              <div className="flex items-start gap-6 flex-wrap">
                {/* 1 — Compact (closed) */}
                <div className="flex flex-col gap-3">
                  <CompactView />
                  <span className="text-[10px] font-normal text-[#7f7f7f] text-center">Compact View</span>
                </div>

                {/* 2 — List View (open single-select) */}
                <div className="flex flex-col gap-3">
                  <ListViewOpen />
                  <span className="text-[10px] font-normal text-[#7f7f7f] text-center">List View</span>
                </div>

                {/* 3 — Multi-Select (open) */}
                <div className="flex flex-col gap-3">
                  <MultiSelectOpen />
                  <span className="text-[10px] font-normal text-[#7f7f7f] text-center">Multi-Select List</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Interactive demo card ────────────────────────────── */}
          <div
            className="flex flex-col gap-5 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Interactive
            </p>

            <div className="flex flex-wrap items-start gap-8">
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-normal text-[#7f7f7f]">Single Select</span>
                <Dropdown
                  variant="single"
                  label="Business Type"
                  placeholder="Select an option"
                  options={options}
                />
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-normal text-[#7f7f7f]">Multi Select</span>
                <Dropdown
                  variant="multi"
                  label="Business Type"
                  placeholder="Select options"
                  options={options}
                />
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
