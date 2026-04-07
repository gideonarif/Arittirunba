"use client";

/**
 * TopNavigation component — Arif Design System
 * Mirrors Figma node-id=318-2447
 *
 * Variants:
 *   Web  + cta=true  + listed=false — Full desktop navbar with CTA button
 *   Web  + cta=false + listed=false — Full desktop navbar without CTA button
 *   Mob  + cta=false + listed=false — Mobile collapsed bar (logo + hamburger)
 *   Mob  + cta=true  + listed=false — Mobile bar (logo + "Create Event" + hamburger)
 *   Mob  + cta=false + listed=true  — Mobile drawer panel (full-screen slide-in)
 *
 * Key tokens:
 *   Gradient  from-[#388638] to-[#2f8380] at 95.67%
 *   Web h     px-[100px] py-[32px]
 *   Mob h     h-[60px] px-[16px] py-[8px]
 *   Nav font  Poppins Regular 16px / lh-24
 *   Drawer shadow  E3 (0 16px 40px -8px rgba(88,92,95,0.16))
 */

import { useState } from "react";
import Link from "next/link";

/* ── Assets ─────────────────────────────────────────────────────────── */
const imgLogoWeb    = "http://localhost:3845/assets/f4a3b9d5e811c8dc03ef54b0f234cc9dd192d6b4.svg";
const imgLogoMob    = "http://localhost:3845/assets/368b02d5e37aaefed36ba94bf973cffc0ce629f4.svg";
const imgAvatar     = "http://localhost:3845/assets/4166cb36d8103e0c7b1400cac978ebe6bf52eae0.png";
const imgChevron    = "http://localhost:3845/assets/9798ba77707c30eda620f8008960f9fa742411ae.svg";
const imgChevronMob = "http://localhost:3845/assets/e2eaf2cd7d4db4874e4404ac03903f07a319366e.svg";
const imgMenu       = "http://localhost:3845/assets/473f228be1648e06836814639b0d00b64a850b03.svg";
const imgClose      = "http://localhost:3845/assets/39a37ef54dcf2bc38be3049b01377779f886ddbd.svg";
const imgPlus       = "http://localhost:3845/assets/e69cd617b3a6d7de7f5720ec9459c69bd1aa5a79.svg";
const imgBgWebCta   = "http://localhost:3845/assets/8a85c1854d1c843008b42e6bac208d1a42333e0f.png";
const imgBgWebNoCta = "http://localhost:3845/assets/93cf41e94abdd76aee87b9c7e475287d802476e3.png";

/* ── Types ───────────────────────────────────────────────────────────── */
export interface NavLink {
  label: string;
  href?: string;
  hasDropdown?: boolean;
}

export interface TopNavigationProps {
  platform?: "Web" | "Mob";
  /** Show CTA button (Web) or "Create Event" button (Mob) */
  cta?: boolean;
  /** Force drawer open — typically managed internally */
  listed?: boolean;
  navLinks?: NavLink[];
  ctaLabel?: string;
  language?: string;
  userName?: string;
  userAvatar?: string;
  onCtaClick?: () => void;
  className?: string;
}

/* ── Component ───────────────────────────────────────────────────────── */
export default function TopNavigation({
  platform = "Web",
  cta = true,
  listed: listedProp,
  navLinks = [
    { label: "Page 1", href: "#" },
    { label: "Page 2", href: "#" },
    { label: "Page 2", href: "#" },
    { label: "Page 2", href: "#", hasDropdown: false },
  ],
  ctaLabel = "Button",
  language = "English",
  userName = "Profile name",
  userAvatar,
  onCtaClick,
  className = "",
}: TopNavigationProps) {
  /* Internal drawer state for uncontrolled usage */
  const [drawerOpen, setDrawerOpen] = useState(false);
  const listed = listedProp ?? drawerOpen;

  const isMob = platform === "Mob";
  const isWeb = platform === "Web";

  const avatarSrc = userAvatar ?? imgAvatar;

  /* ── Shared gradient bg ──────────────────────────────────────────── */
  const gradientClass = "bg-gradient-to-r from-[#388638] to-[#2f8380]";

  /* ═══════════════ WEB NAVBAR ════════════════════════════════════════ */
  if (isWeb) {
    return (
      <header
        className={`relative flex items-center justify-between overflow-hidden rounded-[8px] px-4 py-5 sm:px-8 lg:px-12 xl:px-[100px] lg:py-8 ${className}`}
        style={{ minHeight: 80 }}
      >
        {/* Background image (gradient photo) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cta ? imgBgWebCta : imgBgWebNoCta}
          alt=""
          className="absolute inset-0 size-full object-cover pointer-events-none rounded-[8px]"
          aria-hidden
        />

        {/* Logo */}
        <div className="relative shrink-0 h-[48px] w-[171.8px] z-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgLogoWeb} alt="Arifpay" className="absolute block max-w-none size-full" />
        </div>

        {/* Right side */}
        <div className="relative z-10 flex items-center gap-[40px] shrink-0">
          {/* Nav links */}
          <nav className="flex items-center gap-[40px]">
            {navLinks.map((link, i) => (
              <Link
                key={i}
                href={link.href ?? "#"}
                className="text-white font-normal text-[16px] leading-[24px] whitespace-nowrap hover:opacity-80 transition-opacity"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA button (optional) */}
          {cta && (
            <button
              type="button"
              onClick={onCtaClick}
              className="bg-white border border-[#e7e7e7] h-[48px] flex items-center justify-center min-w-[150px] px-[20px] py-[10px] rounded-[8px] shrink-0 w-[164px] text-[16px] font-normal text-[#012730] whitespace-nowrap hover:bg-[#f9f9f9] transition-colors"
            >
              {ctaLabel}
            </button>
          )}

          {/* Language selector */}
          <div className="flex items-center gap-[10px] px-[20px] cursor-pointer">
            <span className="text-white font-normal text-[16px] leading-none whitespace-nowrap">
              {language}
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgChevron} alt="" className="size-[24px] shrink-0" />
          </div>

          {/* Avatar */}
          <div className="relative shrink-0 size-[48px]">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[40px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={avatarSrc} alt={userName} className="block size-full rounded-full object-cover" />
            </div>
          </div>
        </div>
      </header>
    );
  }

  /* ═══════════════ MOBILE NAVBAR ═════════════════════════════════════ */
  return (
    <div className={`relative ${className}`}>
      {/* ── Collapsed mobile bar ──────────────────────────────────── */}
      <header
        className={`${gradientClass} flex h-[60px] items-center px-[16px] py-[8px] rounded-[8px] w-full
          ${cta ? "gap-[24px]" : "justify-between"}`}
      >
        {/* Logo */}
        <div className="relative shrink-0 h-[25.09px] w-[89.8px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgLogoMob} alt="Arifpay" className="absolute block max-w-none size-full" />
        </div>

        {cta ? (
          /* Mobile with CTA: logo + "Create Event" + hamburger */
          <div className="flex items-center gap-[24px] flex-1 justify-end min-w-0">
            <button
              type="button"
              onClick={onCtaClick}
              className="flex items-center gap-[10px] h-[48px] justify-center px-[16px] py-[8px] rounded-[8px] shrink-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgPlus} alt="" className="size-[16px] shrink-0" />
              <span className="text-white font-semibold text-[14px] leading-[18px] whitespace-nowrap">
                Create Event
              </span>
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="relative shrink-0 size-[24px]"
              aria-label="Open menu"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgMenu} alt="" className="absolute block max-w-none size-full" />
            </button>
          </div>
        ) : (
          /* Mobile without CTA: logo + hamburger */
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="relative shrink-0 size-[24px]"
            aria-label="Open menu"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgMenu} alt="" className="absolute block max-w-none size-full" />
          </button>
        )}
      </header>

      {/* ── Mobile drawer overlay ──────────────────────────────────── */}
      {listed && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-black/30"
            onClick={() => setDrawerOpen(false)}
            aria-hidden
          />

          {/* Drawer panel */}
          <div
            className="fixed right-0 top-0 z-50 bg-white flex flex-col h-full w-[390px] max-w-full p-[24px] rounded-[8px]"
            style={{ boxShadow: "0px 16px 40px -8px rgba(88,92,95,0.16)" }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="flex flex-col gap-[24px] flex-1 min-h-0">

              {/* Close button row */}
              <div className="flex h-[60px] items-center justify-end px-[16px] py-[8px] rounded-[8px] shrink-0">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="relative shrink-0 size-[24px] hover:opacity-70 transition-opacity"
                  aria-label="Close menu"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={imgClose} alt="" className="absolute block max-w-none size-full" />
                </button>
              </div>

              {/* Nav items */}
              <div className="flex flex-col gap-[32px] items-start justify-center shrink-0">
                {navLinks.map((link, i) => (
                  <div
                    key={i}
                    className="border-b border-[#e7e7e7] flex items-center justify-end py-[8px] w-full"
                  >
                    <Link
                      href={link.href ?? "#"}
                      className="flex-1 text-[#012730] font-normal text-[16px] leading-[24px] hover:text-[#50ac40] transition-colors"
                      onClick={() => setDrawerOpen(false)}
                    >
                      {link.label}
                    </Link>
                    {link.hasDropdown && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={imgChevronMob} alt="" className="relative shrink-0 size-[24px]" />
                    )}
                  </div>
                ))}

                {/* CTA button in drawer */}
                <div className="flex items-start shrink-0">
                  <button
                    type="button"
                    onClick={() => { onCtaClick?.(); setDrawerOpen(false); }}
                    className="bg-white border border-[#e7e7e7] h-[48px] flex items-center justify-center min-w-[150px] px-[20px] py-[10px] rounded-[8px] w-[164px] text-[16px] font-normal text-[#012730] whitespace-nowrap hover:bg-[#f9f9f9] transition-colors"
                  >
                    {ctaLabel}
                  </button>
                </div>

                {/* Profile row */}
                <div className="flex items-center gap-[8px] shrink-0">
                  <div className="relative shrink-0 size-[48px]">
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[40px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={avatarSrc} alt={userName} className="block size-full rounded-full object-cover" />
                    </div>
                  </div>
                  <span className="text-[#012730] font-normal text-[16px] leading-[24px] whitespace-nowrap">
                    {userName}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
