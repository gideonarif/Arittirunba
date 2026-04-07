/**
 * Global site footer — Figma `520:16123` (Arif-Tirunba).
 * Card grid on #f9f9f9, white bar copyright, Poppins-scale type + social icons.
 */

import Image from "next/image";
import Link from "next/link";
import FooterSocialIcons from "./FooterSocialIcons";

const CARD =
  "rounded-2xl bg-white shadow-[0px_2px_8px_0px_rgba(88,92,95,0.06)]";

const PLATFORM_LINKS = [
  { label: "All services", href: "/services" },
  { label: "News", href: "/news" },
  { label: "Jobs", href: "/jobs" },
  { label: "Events", href: "/events" },
  { label: "Shopping", href: "/shop" },
  { label: "Discover", href: "/discover" },
  { label: "Notifications", href: "/notifications" },
  { label: "Profile", href: "/profile" },
] as const;

const INDUSTRY_LINKS = [
  { label: "Job Seekers", href: "/jobs" },
  { label: "Event Organisers", href: "/events" },
  { label: "Ethiopian Sellers", href: "/shop" },
  { label: "Media & Publishers", href: "/news" },
] as const;

const RESOURCE_LINKS = [
  { label: "About Tirunba", href: "#" },
  { label: "Developer API", href: "#" },
  { label: "Support", href: "#" },
  { label: "Privacy Policy", href: "#" },
] as const;

const TIRUNBA_LINKS = [
  { label: "About", href: "#" },
  { label: "Events", href: "/events" },
  { label: "News & Releases", href: "/news" },
  { label: "Careers", href: "#" },
] as const;

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-[16px] font-normal leading-6 text-[#5b7575]">{children}</p>
  );
}

function FooterNavLinks({ links }: { links: readonly { label: string; href: string }[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {links.map(({ label, href }) => (
        <li key={label}>
          <Link
            href={href}
            className="text-[14px] font-semibold leading-[18px] text-[#012730] transition-colors hover:text-[#50ac40]"
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="mt-auto flex w-full flex-col">
      <div className="w-full bg-[#f9f9f9] px-4 pb-8 pt-10 sm:px-6 xl:px-[100px]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4">
          <Link href="/" className="flex w-fit items-center gap-2 shrink-0" aria-label="Tirunba home">
            <span className="relative size-[56px] shrink-0 overflow-hidden sm:h-[72px] sm:w-[90px] sm:max-w-[249px]">
              <Image
                src="/assets/tirunba-nav-mark.png"
                alt=""
                width={249}
                height={90}
                className="h-full w-auto max-w-[249px] object-contain object-left"
              />
            </span>
            <span className="text-[28px] font-semibold leading-8 text-[#012730] sm:text-[32px] sm:leading-9">
              Tirunba
            </span>
          </Link>

          <div className="flex max-w-[1037px] flex-col gap-4 text-[#012730]">
            <h2 className="text-[32px] font-semibold leading-[40px] sm:text-[40px] sm:leading-[48px] lg:text-[48px] lg:leading-[56px]">
              Connect with Your Ethiopian Community
            </h2>
            <p className="text-[16px] font-normal leading-5">
              From breaking news to job opportunities, cultural events to authentic Ethiopian shopping —
              Tirunba gives communities and businesses the tools they need to stay informed, find work,
              and grow together.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 pt-8 lg:grid-cols-[297px_minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-[auto_auto_auto] lg:gap-4">
            <div
              className={`${CARD} flex flex-col gap-4 px-8 py-4 lg:col-start-1 lg:row-start-1 lg:row-end-4`}
            >
              <SectionLabel>Platform</SectionLabel>
              <FooterNavLinks links={PLATFORM_LINKS} />
            </div>

            <div className={`${CARD} flex flex-col gap-4 px-8 py-4 lg:col-start-2 lg:row-start-1`}>
              <SectionLabel>Industries</SectionLabel>
              <FooterNavLinks links={INDUSTRY_LINKS} />
            </div>

            <div className={`${CARD} flex flex-col gap-4 px-8 py-4 lg:col-start-2 lg:row-start-2`}>
              <SectionLabel>Resources</SectionLabel>
              <FooterNavLinks links={RESOURCE_LINKS} />
            </div>

            <div className={`${CARD} flex flex-col gap-4 px-8 py-8 lg:col-start-3 lg:row-start-1`}>
              <SectionLabel>Contact</SectionLabel>
              <div className="flex flex-col gap-4 text-[#012730]">
                <p className="text-[16px] leading-5">
                  <span className="font-normal">Support: </span>
                  <span className="font-semibold">+251 9395</span>
                </p>
                <a
                  href="mailto:info@tirunba.com"
                  className="w-fit text-[14px] font-semibold leading-[18px] transition-colors hover:text-[#50ac40]"
                >
                  info@tirunba.com
                </a>
                <p className="text-[14px] font-semibold leading-[18px]">
                  Bole Sub City, Addis Ababa, Ethiopia
                </p>
              </div>
            </div>

            <div className={`${CARD} flex flex-col gap-4 px-8 py-8 lg:col-start-3 lg:row-start-2`}>
              <SectionLabel>Tirunba</SectionLabel>
              <FooterNavLinks links={TIRUNBA_LINKS} />
            </div>

            <div className={`${CARD} flex flex-col gap-6 px-8 py-8 lg:col-start-3 lg:row-start-3`}>
              <SectionLabel>Social Media</SectionLabel>
              <FooterSocialIcons />
            </div>
          </div>
        </div>
      </div>

      <div className="flex min-h-[84px] w-full items-center justify-center bg-white px-4 py-6 sm:px-8 lg:px-[160px]">
        <p className="text-center text-[16px] font-semibold leading-5 text-[#012730]">
          © Copyright Tirunba Community Platform. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
