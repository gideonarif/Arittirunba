/**
 * Arif Design System — Top Navigation page
 * Mirrors the Figma frame: node-id=318-2447
 */

"use client";

import { TopNavigation } from "@/design-system/top-navigation";

const imgArifpayLogo =
  "http://localhost:3845/assets/1a50d2ccf9a5cd22d3e9e12463884fa1a2ef2ab3.png";

const demoLinks = [
  { label: "Page 1", href: "#" },
  { label: "Page 2", href: "#" },
  { label: "Page 2", href: "#" },
  { label: "Page 2", href: "#", hasDropdown: false },
];

const demoLinksMobDrawer = [
  { label: "Page 1", href: "#" },
  { label: "Page 1", href: "#" },
  { label: "Page 1", href: "#", hasDropdown: true },
];

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function TopNavigationPage() {
  return (
    <div className="flex min-h-screen bg-white">

      {/* ── Left sidebar ──────────────────────────────────────────────── */}
      <aside className="flex flex-col gap-4 p-[17px] border border-black/10 bg-white overflow-hidden shrink-0 w-[310px]">
        <div className="h-[34px] w-[123px] relative shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgArifpayLogo} alt="Arifpay logo" className="absolute inset-0 w-full h-full object-cover" />
        </div>

        <p className="text-[40px] font-extrabold leading-none text-black">Top Navigation</p>

        <p className="text-[16px] font-normal text-[#7f7f7f]">
          The top navigation bar is the primary wayfinding element across all Tirunba pages.
          It adapts between desktop (Web) and mobile (Mob) layouts with optional CTA and drawer support.
        </p>

        <ul className="list-disc pl-6 flex flex-col gap-1 text-[16px] font-normal text-[#7f7f7f]">
          <li><span className="font-semibold text-black">Web + CTA</span> — Full bar with CTA button, nav links, language, avatar</li>
          <li><span className="font-semibold text-black">Web</span> — Same without CTA button</li>
          <li><span className="font-semibold text-black">Mob</span> — Compact bar with logo and hamburger</li>
          <li><span className="font-semibold text-black">Mob + CTA</span> — Compact bar with Create Event button</li>
          <li><span className="font-semibold text-black">Mob + Drawer</span> — Slide-in panel with nav links and profile</li>
        </ul>

        <p className="text-[16px] font-bold text-black">
          These are the values you will be able to use throughout the project
        </p>
      </aside>

      {/* ── Main content ──────────────────────────────────────────────── */}
      <main className="flex-1 border border-black/10 bg-white overflow-x-auto py-10 px-4">
        <div
          className="inline-flex flex-col gap-4 p-4 rounded-[24px] min-w-0 w-full max-w-5xl"
          style={{ backgroundColor: "var(--color-neutral-bg)" }}
        >

          {/* ── Specimen card ─────────────────────────────────────────── */}
          <div
            className="flex flex-col gap-6 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Top Navigation Variants
            </p>

            <div className="flex flex-col gap-6">

              {/* 1. Web + CTA */}
              <div className="flex flex-col gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">
                  Web — With CTA Button
                </p>
                <TopNavigation
                  platform="Web"
                  cta={true}
                  navLinks={demoLinks}
                  ctaLabel="Button"
                />
              </div>

              <div className="h-px bg-[#e7e7e7]" />

              {/* 2. Web — No CTA */}
              <div className="flex flex-col gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">
                  Web — Without CTA Button
                </p>
                <TopNavigation
                  platform="Web"
                  cta={false}
                  navLinks={demoLinks}
                />
              </div>

              <div className="h-px bg-[#e7e7e7]" />

              {/* 3 & 4. Mobile variants side by side */}
              <div className="flex flex-col gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">
                  Mobile Variants
                </p>
                <div className="flex flex-wrap gap-4 items-start">
                  {/* Mob — no CTA */}
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] text-[#7f7f7f]">No CTA</span>
                    <div className="w-[390px]">
                      <TopNavigation platform="Mob" cta={false} navLinks={demoLinksMobDrawer} />
                    </div>
                  </div>
                  {/* Mob — with CTA */}
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] text-[#7f7f7f]">With CTA (Create Event)</span>
                    <div className="w-[390px]">
                      <TopNavigation platform="Mob" cta={true} navLinks={demoLinksMobDrawer} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-px bg-[#e7e7e7]" />

              {/* 5. Mobile drawer — static preview */}
              <div className="flex flex-col gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">
                  Mobile Drawer (open state)
                </p>
                {/* Rendered as a static inline preview, not a fixed overlay */}
                <div
                  className="bg-white flex flex-col gap-[24px] p-[24px] rounded-[8px] w-[390px]"
                  style={{ boxShadow: "0px 16px 40px -8px rgba(88,92,95,0.16)" }}
                >
                  {/* Close row */}
                  <div className="flex h-[60px] items-center justify-end px-[16px] py-[8px] rounded-[8px]">
                    <div className="relative size-[24px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="http://localhost:3845/assets/39a37ef54dcf2bc38be3049b01377779f886ddbd.svg" alt="close" className="absolute block max-w-none size-full" />
                    </div>
                  </div>

                  {/* Nav links */}
                  <div className="flex flex-col gap-[32px]">
                    {[
                      { label: "Page 1", dropdown: false },
                      { label: "Page 1", dropdown: false },
                      { label: "Page 1", dropdown: true },
                    ].map((item, i) => (
                      <div key={i} className="border-b border-[#e7e7e7] flex items-center justify-end py-[8px] w-full gap-[10px]">
                        <p className="flex-1 text-[#012730] font-normal text-[16px] leading-[24px]">{item.label}</p>
                        {item.dropdown && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src="http://localhost:3845/assets/e2eaf2cd7d4db4874e4404ac03903f07a319366e.svg" alt="" className="size-[24px] shrink-0" />
                        )}
                      </div>
                    ))}

                    {/* CTA Button */}
                    <div className="flex items-start">
                      <button className="bg-white border border-[#e7e7e7] h-[48px] flex items-center justify-center min-w-[150px] px-[20px] py-[10px] rounded-[8px] w-[164px] text-[16px] font-normal text-[#012730]">
                        Button
                      </button>
                    </div>

                    {/* Profile */}
                    <div className="flex items-center gap-[8px]">
                      <div className="relative shrink-0 size-[48px]">
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[40px]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src="http://localhost:3845/assets/4166cb36d8103e0c7b1400cac978ebe6bf52eae0.png" alt="avatar" className="block size-full rounded-full object-cover" />
                        </div>
                      </div>
                      <span className="text-[#012730] font-normal text-[16px] leading-[24px] whitespace-nowrap">
                        Profile name
                      </span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* ── Interactive demo ──────────────────────────────────────── */}
          <div
            className="flex flex-col gap-5 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Interactive — click the hamburger to open the mobile drawer
            </p>

            <div className="flex flex-wrap gap-6 items-start">
              <div className="flex flex-col gap-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">Mob — tap hamburger</p>
                <div className="w-[390px]">
                  <TopNavigation
                    platform="Mob"
                    cta={false}
                    navLinks={demoLinksMobDrawer}
                    userName="Gedion Silas"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7f7f7f]">Mob + CTA — tap hamburger</p>
                <div className="w-[390px]">
                  <TopNavigation
                    platform="Mob"
                    cta={true}
                    navLinks={demoLinksMobDrawer}
                    userName="Gedion Silas"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ── Spec ──────────────────────────────────────────────────── */}
          <div
            className="flex flex-col gap-4 p-5 bg-white rounded-[20px]"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">Spec</p>
            <table className="text-[12px] text-[#5b7575] border-collapse w-full">
              <thead>
                <tr className="border-b border-[#e7e7e7]">
                  {["Element", "Value"].map(h => (
                    <th key={h} className="text-left py-2 pr-8 font-semibold text-[#012730]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Gradient",             "from #388638 → to #2f8380 at 95.67%"],
                  ["Web padding",          "px-100px · py-32px"],
                  ["Mob height",           "60px · px-16px · py-8px"],
                  ["Logo (Web)",           "171.8 × 48 px"],
                  ["Logo (Mob)",           "89.8 × 25.09 px"],
                  ["Nav font",             "Poppins Regular 16px / lh-24 · white"],
                  ["Nav gap",              "40px (Web) · 24px (Mob)"],
                  ["Avatar",               "48px container · 40px image · rounded-full"],
                  ["CTA button",           "164 × 48px · white bg · #e7e7e7 border"],
                  ["Drawer width",         "390px · E3 shadow"],
                  ["Drawer item border",   "#e7e7e7 bottom"],
                  ["Drawer item font",     "Poppins Regular 16px / lh-24 · #012730"],
                ].map(([el, val]) => (
                  <tr key={el} className="border-b border-[#e7e7e7]">
                    <td className="py-1.5 pr-8 font-medium text-[#2d3339] whitespace-nowrap">{el}</td>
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
