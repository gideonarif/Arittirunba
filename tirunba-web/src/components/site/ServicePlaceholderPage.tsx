import Link from "next/link";

/**
 * Temporary shell for service routes before Figma implementation.
 * Replace the route’s page content when a real design is ready.
 */
export default function ServicePlaceholderPage({
  title,
  eyebrow,
  description,
  figmaNote = "Placeholder page — will be replaced when the Figma design is implemented.",
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  figmaNote?: string;
}) {
  return (
    <div className="min-h-[calc(100vh-200px)] bg-[#f9f9f9] px-4 py-10 sm:px-8 lg:px-[100px]">
      <div className="mx-auto max-w-2xl rounded-2xl border border-dashed border-[#50ac40]/50 bg-white p-8 shadow-[0px_8px_24px_rgba(88,92,95,0.08)]">
        {eyebrow ? (
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#50ac40]">{eyebrow}</p>
        ) : null}
        <h1 className="mt-2 text-[26px] font-semibold leading-tight text-[#012730] sm:text-[30px]">{title}</h1>
        {description ? (
          <p className="mt-4 text-[15px] leading-relaxed text-[#5b7575]">{description}</p>
        ) : null}
        <p className="mt-6 rounded-lg bg-[#f9f9f9] px-4 py-3 text-[13px] leading-relaxed text-[#5b7575]">{figmaNote}</p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#e7e7e7] pt-6">
          <Link href="/services" className="text-[14px] font-semibold text-[#50ac40] hover:underline">
            All services
          </Link>
          <Link href="/" className="text-[14px] font-semibold text-[#5b7575] hover:text-[#50ac40] hover:underline">
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
