import Link from "next/link";
import Image from "next/image";

type TirunbaLogoWhiteProps = {
  size?: "web" | "mob";
  /** When false, render logo only (e.g. auth hero). Default: wrap in home Link */
  asLink?: boolean;
  className?: string;
};

/**
 * White Tirunba mark + wordmark for green gradient nav — Figma `520:7541` / `523:16216`.
 * Mark: 32×32 asset · Wordmark: Poppins SemiBold 28.553px / 34.264px (web).
 */
export default function TirunbaLogoWhite({
  size = "web",
  asLink = true,
  className = "",
}: TirunbaLogoWhiteProps) {
  const web = size === "web";
  const markPx = web ? 32 : 26;
  const wordClass = web
    ? "text-[28.553px] font-semibold leading-[34.264px] tracking-normal text-white"
    : "text-[18px] font-semibold leading-[22px] tracking-normal text-white";

  const padY = web ? "py-4" : "py-2";

  const inner = (
    <span
      className={`inline-flex items-center gap-1 ${padY}`}
      data-name="TirunbaLogoWhite"
      data-node-id="523:16216"
    >
      <span className="relative shrink-0 overflow-hidden" style={{ width: markPx, height: markPx }} data-node-id="523:16217">
        <Image
          src="/assets/tirunba-nav-mark.png"
          alt=""
          width={64}
          height={64}
          className="size-full object-contain object-center"
          priority
        />
      </span>
      <span className="flex flex-col justify-end leading-none" data-node-id="523:16223">
        <span className={wordClass} style={{ fontFamily: "var(--font-poppins), Poppins, sans-serif" }} data-node-id="523:16224">
          Tirunba
        </span>
      </span>
    </span>
  );

  if (!asLink) {
    return <span className={`inline-flex shrink-0 text-white ${className}`.trim()}>{inner}</span>;
  }

  return (
    <Link
      href="/"
      className={`shrink-0 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#388638] rounded-sm ${className}`.trim()}
      aria-label="Tirunba home"
    >
      {inner}
    </Link>
  );
}
