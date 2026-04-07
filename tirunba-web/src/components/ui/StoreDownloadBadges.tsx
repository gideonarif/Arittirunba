/**
 * Store badges — Figma node `557:447` (120×40, gap 16, radius 6, border #a6a6a6).
 * Flex layout avoids absolute + overflow clipping (system fonts ≠ Figma line boxes).
 */
const IMG_APPLE = "https://www.figma.com/api/mcp/asset/d71e6152-a80c-4642-856e-ebcfcf7b52b9";
const IMG_PLAYSTORE = "https://www.figma.com/api/mcp/asset/6489e2ec-209c-464b-bb6f-52a3916dbf63";
const IMG_GOOGLE_WORDMARK = "https://www.figma.com/api/mcp/asset/2b3fb034-e7b3-4440-a65e-123cd9c75a30";

const badgeBase =
  "flex h-10 w-[120px] shrink-0 items-center rounded-md border border-[#a6a6a6] bg-black pl-[7px] pr-[6px]";

export function StoreDownloadBadges() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-[14px] font-semibold leading-[18px] text-white">Download the App</p>
      <div className="flex flex-wrap items-start gap-4">
        <a
          href="https://play.google.com/store"
          target="_blank"
          rel="noopener noreferrer"
          className={`${badgeBase} gap-[7px]`}
          aria-label="Get it on Google Play"
        >
          <div className="flex h-6 w-[21px] shrink-0 items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="block size-full max-w-none object-contain" src={IMG_PLAYSTORE} />
          </div>
          <div className="flex min-h-0 min-w-0 flex-col justify-center gap-[3px]">
            <span className="block text-[10px] font-normal uppercase leading-none text-white">
              GET IT ON
            </span>
            <div className="flex items-center">
              <div className="-scale-y-100 flex-none">
                <div className="relative h-[15px] w-[74px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" className="block size-full max-w-none object-contain" src={IMG_GOOGLE_WORDMARK} />
                </div>
              </div>
            </div>
          </div>
        </a>
        <a
          href="https://apps.apple.com"
          target="_blank"
          rel="noopener noreferrer"
          className={`${badgeBase} gap-[8px]`}
          aria-label="Download on the App Store"
        >
          <div className="flex h-6 w-5 shrink-0 items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="block size-full max-w-none object-contain" src={IMG_APPLE} />
          </div>
          <div className="flex min-h-0 min-w-0 flex-1 flex-col justify-center gap-px">
            <span className="block text-[9px] font-medium leading-none text-white">
              Download on the
            </span>
            <span className="block text-[18px] font-medium leading-none tracking-[-0.47px] text-white">
              App Store
            </span>
          </div>
        </a>
      </div>
    </div>
  );
}
