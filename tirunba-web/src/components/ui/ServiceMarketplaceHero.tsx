import Link from "next/link";
import type { TirunbaService } from "@/lib/services-config";

/**
 * Shop-style marketplace banner: uses each service’s nav icon gradient as the card background.
 */

export default function ServiceMarketplaceHero({ service }: { service: TirunbaService }) {
  return (
    <article
      className={`relative overflow-hidden rounded-[20px] px-5 py-6 md:px-8 md:py-8 text-white border border-black/5 ${service.inactiveGradient}`}
      style={{ boxShadow: "0px 16px 40px -12px rgba(1, 39, 48, 0.2)" }}
    >
      <div className="relative z-10 max-w-xl pr-4 md:pr-8">
        <p className="text-[11px] md:text-[12px] font-bold uppercase tracking-[0.12em] text-white/90 mb-2">
          {service.heroEyebrow}
        </p>
        <h2 className="text-[20px] sm:text-[24px] md:text-[28px] font-bold leading-snug mb-2 drop-shadow-sm">
          {service.heroTitle}
        </h2>
        <p className="text-[13px] md:text-[15px] text-white/90 leading-relaxed mb-4 md:mb-5">
          {service.heroDescriptionBefore}
          {service.heroDescriptionBold != null && service.heroDescriptionBold !== "" && (
            <strong className="font-bold text-white">{service.heroDescriptionBold}</strong>
          )}
          {service.heroDescriptionAfter}
        </p>
        <Link
          href={service.href}
          className="inline-flex h-10 md:h-11 items-center justify-center px-5 rounded-[8px] bg-white text-[#012730] text-[14px] font-semibold shadow-[0px_4px_16px_rgba(0,0,0,0.12)] hover:bg-[#f9f9f9] transition-colors"
        >
          {service.heroCta}
        </Link>
      </div>

      {/* Watermark icon — same asset as ServiceNav, inverted for contrast */}
      <div
        className="absolute -bottom-2 -right-2 md:bottom-2 md:right-4 pointer-events-none select-none opacity-[0.18]"
        aria-hidden
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={service.icon}
          alt=""
          className="w-[100px] h-[100px] md:w-[140px] md:h-[140px] object-contain brightness-0 invert"
        />
      </div>
    </article>
  );
}
