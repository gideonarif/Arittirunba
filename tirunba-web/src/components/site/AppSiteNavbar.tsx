"use client";

/**
 * Tirunba global site navbar — three tiers (Figma reference):
 * 1. Top bar: dark band, logo, notifications, Download App, Sign In / Sign Up
 * 2. Service tabs: data from `SERVICES` + `SERVICE_NAV_FIGMA` (no duplicated nav literals)
 * 3. Green context bar: headline + trailing action from `GREEN_HEADER_RULES`
 *
 * Export `SiteNavbarStickySection` for layouts that omit the top bar (e.g. `/shop` marketing page).
 */

import Link from "next/link";
import { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import NewsChromeStickyNav from "@/app/(site)/news/_components/NewsChromeStickyNav";
import Button from "@/design-system/buttons";
import SearchInput from "@/design-system/search";
import { dsShadow } from "@/design-system/effects";
import TirunbaLogoWhite from "@/components/brand/TirunbaLogoWhite";
import { PUBLICATIONS_MOCK } from "@/lib/publications-data";
import { SITE_TOP_BAR } from "@/lib/site-top-bar-config";
import { resolveGreenHeaderDisplay, type GreenHeaderTrailing } from "@/lib/service-green-header-config";
import { isServiceTabActive } from "@/lib/service-nav-active";
import { FIGMA_CART_ICON_SRC, SERVICE_NAV_FIGMA } from "@/lib/service-nav-figma";
import { SERVICES } from "@/lib/services-config";

const STICKY_STACK_SHADOW = `shadow-[${dsShadow.siteStickyStack}]`;

/* ── Top bar: notification ─────────────────────────────────────────────── */

function SiteNavbarNotificationBell({ count }: { count: number }) {
  const { href, defaultCount } = SITE_TOP_BAR.notifications;
  const display = count ?? defaultCount;
  return (
    <Link
      href={href}
      className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
      aria-label={`${display} notifications`}
    >
      <svg className="size-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
      </svg>
      {display > 0 && (
        <span className="absolute -top-0.5 left-[26px] flex size-4 items-center justify-center rounded-full bg-[var(--color-error)] text-[9px] font-bold text-[var(--color-text-white)]">
          {display > 9 ? "9+" : display}
        </span>
      )}
    </Link>
  );
}

/* ── Tier 1: top bar ───────────────────────────────────────────────────── */

export type SiteNavbarTopBarProps = {
  /** Override notification badge; defaults to config */
  notificationCount?: number;
};

export function SiteNavbarTopBar({ notificationCount }: SiteNavbarTopBarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const count = notificationCount ?? SITE_TOP_BAR.notifications.defaultCount;
  const { backgroundStyle, auth, downloadApp, logoHref, mobileQuickLinks } = SITE_TOP_BAR;

  return (
    <>
      <nav
        className="z-40 hidden w-full items-center justify-between px-4 py-1.5 sm:px-8 xl:px-[100px] md:flex"
        style={backgroundStyle as CSSProperties}
        data-name="SiteNavbarTopBar"
      >
        <Link href={logoHref} className="shrink-0" aria-label="Tirunba home">
          <TirunbaLogoWhite size="web" asLink={false} />
        </Link>

        <div className="flex shrink-0 items-center gap-3 lg:gap-4">
          <SiteNavbarNotificationBell count={count} />

          <div className={downloadApp.wrapperClassName}>
            <a href={downloadApp.href}>
              <Button
                variant="secondary"
                size="compact"
                icon={
                  <svg className="size-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 8.25l1.5 1.5m0 0l1.5-1.5m-1.5 1.5V9"
                    />
                  </svg>
                }
                className="whitespace-nowrap"
              >
                {downloadApp.label}
              </Button>
            </a>
          </div>

          <Link href={auth.signIn.href}>
            <Button variant="secondary" size="compact" className="whitespace-nowrap">
              {auth.signIn.label}
            </Button>
          </Link>

          <Link href={auth.signUp.href}>
            <Button variant="primary" size="compact" className="whitespace-nowrap">
              {auth.signUp.label}
            </Button>
          </Link>
        </div>
      </nav>

      <nav
        className="relative z-40 flex w-full items-center justify-between px-4 py-1.5 md:hidden"
        style={backgroundStyle as CSSProperties}
        data-name="SiteNavbarTopBarMobile"
      >
        <Link href={logoHref} aria-label="Tirunba home">
          <TirunbaLogoWhite size="mob" asLink={false} />
        </Link>
        <div className="flex items-center gap-2">
          <SiteNavbarNotificationBell count={count} />
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex size-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            aria-label="Open menu"
          >
            <svg className="size-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {drawerOpen && (
        <>
          <div className="fixed inset-0 z-50 bg-black/40" onClick={() => setDrawerOpen(false)} aria-hidden />
          <div className="fixed right-0 top-0 z-50 flex h-full w-[300px] max-w-[90vw] flex-col overflow-y-auto bg-[var(--background)] shadow-[var(--shadow-e3)]">
            <div
              className="flex items-center justify-between border-b border-[var(--color-stroke)] px-5 py-4"
              style={backgroundStyle as CSSProperties}
            >
              <TirunbaLogoWhite size="mob" />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="flex size-8 items-center justify-center rounded-full bg-white/20 transition-colors hover:bg-white/30"
                aria-label="Close menu"
              >
                <svg className="size-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-0.5 px-3 py-4">
              {SERVICES.map((s) => (
                <Link
                  key={s.id}
                  href={s.href}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-3 rounded-[10px] px-4 py-3 text-[15px] font-semibold text-[var(--color-text-bold)] transition-colors hover:bg-[var(--color-bg-2)] hover:text-[var(--color-primary)]"
                >
                  {s.label}
                </Link>
              ))}
              {mobileQuickLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-3 rounded-[10px] px-4 py-3 text-[15px] font-semibold text-[var(--color-text-bold)] transition-colors hover:bg-[var(--color-bg-2)] hover:text-[var(--color-primary)]"
                >
                  {l.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-3 border-t border-[var(--color-stroke)] p-4">
              <a href={downloadApp.href} className="w-full">
                <Button
                  variant="secondary"
                  size="compact"
                  icon={
                    <svg className="size-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 8.25l1.5 1.5m0 0l1.5-1.5m-1.5 1.5V9"
                      />
                    </svg>
                  }
                  className="w-full !justify-center"
                >
                  {downloadApp.label}
                </Button>
              </a>
              <div className="grid grid-cols-2 gap-2">
                <Link href={auth.signIn.href} onClick={() => setDrawerOpen(false)}>
                  <Button variant="secondary" size="compact" className="w-full !justify-center">
                    {auth.signIn.label}
                  </Button>
                </Link>
                <Link href={auth.signUp.href} onClick={() => setDrawerOpen(false)}>
                  <Button variant="primary" size="compact" className="w-full !justify-center">
                    {auth.signUp.label}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

/**
 * Figma `579:16423` — left/right scroll chips in the row (always visible when shown).
 * **lg+** and **fine pointer** only; touch / small viewports swipe the `nav` without arrow chrome.
 */
const SERVICE_SCROLL_RAIL =
  "hidden shrink-0 items-center self-end pb-0.5 lg:[@media(pointer:fine)]:flex";

/** Default: neutral. Hover: Arif green + white chevron. Figma shadow on chip. */
const SERVICE_SCROLL_BTN =
  "flex size-11 shrink-0 items-center justify-center rounded-lg border border-[var(--color-stroke)] bg-[var(--background)] p-2.5 text-[var(--color-text-sub)] shadow-[var(--shadow-e3)] transition-[color,background-color,border-color,box-shadow,transform] duration-150 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-text-white)] hover:shadow-[var(--shadow-navbar-scroll-hover)] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-[0.3] disabled:shadow-[var(--shadow-navbar-scroll-disabled)]";

function ServiceScrollChevronLeft({ className = "size-[18px]" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function ServiceScrollChevronRight({ className = "size-[18px]" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
    </svg>
  );
}

/* ── Tier 2: service tabs (Figma `489:15613`) ──────────────────────────── */

export function SiteNavbarServiceTabs() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const figmaById = Object.fromEntries(SERVICE_NAV_FIGMA.map((r) => [r.serviceId, r]));
  const scrollRef = useRef<HTMLElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = scrollWidth - clientWidth;
    const eps = 4;
    setCanLeft(scrollLeft > eps);
    setCanRight(maxScroll > eps && scrollLeft < maxScroll - eps);
  }, []);

  useLayoutEffect(() => {
    updateScrollState();
  }, [pathname, searchParams, updateScrollState]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      ro.disconnect();
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollByDir = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(200, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div
      className="flex min-h-[64px] w-full min-w-0 items-end gap-2 bg-[var(--color-bg-2)] px-2 py-1 sm:gap-2 sm:px-3 md:px-4 lg:px-6 xl:px-10"
      data-name="SiteNavbarServiceTabsWrap"
      data-node-id="579:16423"
    >
      {/* Figma `579:16484` — persistent on fine-pointer desktops */}
      <div className={`${SERVICE_SCROLL_RAIL} justify-end`} data-node-id="579:16484">
        <button
          type="button"
          className={SERVICE_SCROLL_BTN}
          aria-label="Scroll services left"
          disabled={!canLeft}
          onClick={() => scrollByDir(-1)}
        >
          <ServiceScrollChevronLeft />
        </button>
      </div>

      <nav
        ref={scrollRef}
        className="flex min-h-[64px] min-w-0 flex-1 items-end gap-2 overflow-x-auto overflow-y-hidden scroll-smooth pb-0 pt-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Services"
        data-name="SiteNavbarServiceTabs"
        data-node-id="489:15613"
      >
        {SERVICES.map((svc) => {
          const fig = figmaById[svc.id];
          if (!fig) return null;

          const active = isServiceTabActive(svc.href, pathname, searchParams);

          return (
            <Link
              key={svc.id}
              href={svc.href}
              className={[
                "flex shrink-0 items-center gap-2.5 border-[0.8px] border-solid bg-clip-padding pl-[12.8px] transition-opacity hover:opacity-95",
                active
                  ? "relative z-[1] h-[60px] w-auto min-w-[135px] rounded-t-[12px] rounded-b-none border-[var(--color-primary)] border-b-0 bg-[var(--color-primary)] pr-3"
                  : "h-[48px] rounded-[12px] border-[var(--color-stroke)] bg-[var(--background)] py-[0.8px] pr-[0.8px]",
              ].join(" ")}
              style={active ? undefined : { width: fig.widthPx, maxWidth: fig.widthPx }}
              data-name="LinkComponent"
            >
              <div
                className="flex size-8 shrink-0 items-center justify-center rounded-[8px] px-[7px]"
                style={fig.tileStyle}
                data-name="ServiceNav"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={fig.iconSrc}
                  alt=""
                  aria-hidden
                  width={18}
                  height={18}
                  className="pointer-events-none size-[18px] max-w-none object-contain"
                  data-name="Image"
                />
              </div>
              <div className="relative h-[18px] min-w-0 shrink-0" data-name="ServiceNav">
                <span
                  className={[
                    "whitespace-nowrap font-sans text-[14px] font-normal leading-[18px]",
                    active ? "text-[var(--color-text-white)]" : "text-[var(--color-text-bold)]",
                  ].join(" ")}
                >
                  {svc.label}
                </span>
              </div>
            </Link>
          );
        })}
        <span className="w-2 shrink-0 sm:w-3" aria-hidden />
      </nav>

      <div className={`${SERVICE_SCROLL_RAIL} justify-start`} data-node-id="579:16485">
        <button
          type="button"
          className={SERVICE_SCROLL_BTN}
          aria-label="Scroll services right"
          disabled={!canRight}
          onClick={() => scrollByDir(1)}
        >
          <ServiceScrollChevronRight />
        </button>
      </div>
    </div>
  );
}

/* ── Green header icons ─────────────────────────────────────────────────── */

function LibraryIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8 7h8M8 11h6" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" />
    </svg>
  );
}

function ApplicationsIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" />
    </svg>
  );
}

function TicketsIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 9.5a2 2 0 012-2h14a2 2 0 012 2v1.5a1.5 1.5 0 010 3v1a1.5 1.5 0 010 3V19a2 2 0 01-2 2H5a2 2 0 01-2-2v-1a1.5 1.5 0 010-3v-1a1.5 1.5 0 010-3V9.5z"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M13 12h-2" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" />
    </svg>
  );
}

/** Open-book / catalog — “browse publications” (distinct from saved-library glyph). */
function PublicationsIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 5.5v14.5M12 5.5c-1.2-1.2-3.8-1.5-6-.5-1.2.5-2 1.6-2 2.9V19c0 .8.4 1.5 1.2 1.8 2 .8 4.2.6 5-.6"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 5.5c1.2-1.2 3.8-1.5 6-.5 1.2.5 2 1.6 2 2.9V19c0 .8-.4 1.5-1.2 1.8-2 .8-4.2.6-5-.6"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GreenHeaderTrailingLink({ trailing }: { trailing: GreenHeaderTrailing }) {
  const { href, label, icon } = trailing;
  const gapClass = icon === "applications" ? "gap-1" : "gap-2";

  if (icon === undefined) {
    return (
      <Link
        href={href}
        className="border-0 border-transparent bg-clip-padding text-white"
        data-name="SiteNavbarContextTrailing"
      >
        <span className="whitespace-nowrap font-sans text-[14px] font-semibold leading-[18px] text-white underline decoration-solid decoration-white underline-offset-2">
          {label}
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={`flex items-center ${gapClass} rounded-sm border-0 border-transparent bg-clip-padding text-white outline-none focus-visible:ring-2 focus-visible:ring-white/90 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary)]`}
      data-name="SiteNavbarContextTrailing"
    >
      {icon === "library" && <LibraryIcon className="size-6 shrink-0 opacity-95" />}
      {icon === "applications" && <ApplicationsIcon className="size-[17px] shrink-0 opacity-95" />}
      {icon === "tickets" && <TicketsIcon className="size-6 shrink-0 opacity-95" />}
      {icon === "publications" && <PublicationsIcon className="size-6 shrink-0 opacity-95" />}
      {icon === "cart" && (
        <div className="relative size-6 shrink-0 overflow-hidden" data-name="Icons">
          <div className="absolute left-1/2 top-1/2 size-4 max-w-none -translate-x-1/2 -translate-y-1/2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="absolute block size-full max-w-none" src={FIGMA_CART_ICON_SRC} />
          </div>
        </div>
      )}
      <span className="relative shrink-0 whitespace-nowrap font-sans text-[14px] font-semibold leading-[18px] text-white underline decoration-solid decoration-white underline-offset-2">
        {label}
      </span>
    </Link>
  );
}

function PublicationsHeaderSearch() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";

  function pushQuery(next: string) {
    const p = new URLSearchParams(searchParams.toString());
    const trimmed = next.trim();
    if (trimmed) p.set("q", trimmed);
    else p.delete("q");
    const qs = p.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  return (
    <SearchInput
      variant="full"
      surface="marketplace"
      placeholder="Search"
      options={PUBLICATIONS_MOCK.map((p) => p.title)}
      value={query}
      onChange={pushQuery}
      onSearch={pushQuery}
      onSelect={pushQuery}
      className="w-full min-w-[150px] max-w-[551px]"
    />
  );
}

/* ── Tier 3: green context bar (Figma `489:15283`) ─────────────────────── */

export function SiteNavbarContextBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // News now renders its dedicated Figma service header in NewsChromeStickyNav.
  // Hide the generic context bar here to avoid duplicate "News" green sections.
  if (pathname.startsWith("/news")) return null;

  const resolved = resolveGreenHeaderDisplay(pathname, searchParams);

  if (!resolved) return null;

  const { headline, trailing } = resolved;
  const showPublicationsSearch = pathname.startsWith("/publications");

  return (
    <div
      className="-mt-px w-full border-b border-white border-t-0 bg-[var(--color-primary)] px-4 py-4 sm:px-8 lg:px-[100px]"
      data-name="SiteNavbarContextBar"
      data-node-id="489:15283"
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-3">
        <p
          className="min-w-0 break-words pr-3 font-sans text-[20px] font-semibold leading-7 text-white sm:text-[24px] sm:leading-8"
          data-node-id="489:15286"
        >
          {headline}
        </p>
        <div className="flex min-w-0 flex-1 items-center justify-end gap-3">
          {showPublicationsSearch && <PublicationsHeaderSearch />}
          {trailing && (
            <div className="relative shrink-0">
              <GreenHeaderTrailingLink trailing={trailing} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Sticky stack: service tabs + context + news subnav ────────────────── */

export function SiteNavbarStickySection() {
  const pathname = usePathname();
  const isHomepage = pathname === "/";

  return (
    <>
      {!isHomepage && <SiteNavbarServiceTabs />}
      <SiteNavbarContextBar />
      <NewsChromeStickyNav />
    </>
  );
}

export type AppSiteNavbarProps = SiteNavbarTopBarProps;

/** Full global chrome: top bar + sticky service/context/news stack */
export default function AppSiteNavbar(props: AppSiteNavbarProps) {
  return (
    <>
      <SiteNavbarTopBar {...props} />
      <div className={`sticky top-0 z-50 flex flex-col gap-0 ${STICKY_STACK_SHADOW}`}>
        <Suspense fallback={null}>
          <SiteNavbarStickySection />
        </Suspense>
      </div>
    </>
  );
}
