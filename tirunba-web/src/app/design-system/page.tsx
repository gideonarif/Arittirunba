import Link from "next/link";
import { dsColor } from "@/design-system/color";
import { dsTypo } from "@/design-system/typography";

const pages = [
  { href: "/design-system/color", label: "Color System", bg: dsColor.primary },
  { href: "/design-system/typography", label: "Typography System", bg: dsColor.dsShowcaseTypography },
  { href: "/design-system/spacing", label: "Spacing System", bg: dsColor.secondary },
  { href: "/design-system/effects", label: "Effects & Shadows", bg: dsColor.error },
  { href: "/design-system/avatars", label: "Avatars", bg: dsColor.textBold },
  { href: "/design-system/checkboxes", label: "Checkboxes", bg: dsColor.secondary },
  { href: "/design-system/dropdowns", label: "Drop Downs", bg: dsColor.primary },
  { href: "/design-system/pagination", label: "Pagination", bg: dsColor.secondary },
  { href: "/design-system/buttons", label: "Buttons", bg: dsColor.primary },
  { href: "/design-system/radio-buttons", label: "Radio Buttons", bg: dsColor.secondary },
  { href: "/design-system/input-fields", label: "Input Fields", bg: dsColor.textBold },
  { href: "/design-system/toggle", label: "Toggle", bg: dsColor.secondary },
  { href: "/design-system/date-picker", label: "Date Picker", bg: dsColor.secondary },
  { href: "/design-system/search", label: "Search", bg: dsColor.textBold },
  { href: "/design-system/top-navigation", label: "Top Navigation", bg: dsColor.dsShowcaseTopnav },
] as const;

export default function DesignSystemIndexPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[var(--background)] px-[var(--space-3)] py-[var(--space-6)]">
      <h1 className={`${dsTypo.displayMd} !font-extrabold text-[var(--color-text-bold)]`}>Arif Design System</h1>
      <p className={`${dsTypo.p1} text-[var(--color-text-sub)]`}>Tirunba Web — Component &amp; Token Library</p>
      <Link
        href="/"
        className={`${dsTypo.labelLg} font-semibold text-[var(--color-primary)] underline-offset-2 hover:underline`}
      >
        ← Tirunba home
      </Link>
      <div className="flex max-w-4xl flex-wrap justify-center gap-[var(--space-2)]">
        {pages.map(({ href, label, bg }) => (
          <Link
            key={href}
            href={href}
            className={`rounded-xl px-6 py-3 ${dsTypo.labelMd} text-[var(--color-text-white)] transition-opacity hover:opacity-90`}
            style={{ backgroundColor: bg }}
          >
            {label} →
          </Link>
        ))}
      </div>
    </main>
  );
}
