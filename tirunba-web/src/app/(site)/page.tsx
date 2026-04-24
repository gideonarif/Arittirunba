import Image from "next/image";
import Link from "next/link";
import HomepageHeroSection from "./_components/HomepageHeroSection";
import { StoreDownloadBadges } from "@/design-system/patterns";
import { homeMarketingImages } from "@/lib/home-marketing-images";
import { SERVICES } from "@/lib/services-config";
import { SERVICE_NAV_FIGMA } from "@/lib/service-nav-figma";

/* Figma `557:410` hero (photo uses scrims below) + `557:377` stats strip */
const HERO_PHOTO_SCRIM =
  "linear-gradient(162.45deg, rgba(8, 32, 20, 0.91) 0%, rgba(26, 88, 56, 0.76) 40%, rgba(32, 108, 102, 0.84) 100%)";
const HERO_PHOTO_VIGNETTE =
  "linear-gradient(180deg, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.06) 38%, rgba(0,0,0,0.12) 62%, rgba(0,0,0,0.32) 100%)";
const STATS_STRIP_GRADIENT =
  "linear-gradient(-17.46deg, rgb(56, 134, 56) 3.06%, rgb(47, 131, 128) 105.71%)";
const APP_CTA_GRADIENT =
  "linear-gradient(170.1deg, rgb(56, 134, 56) 0%, rgb(47, 131, 128) 100%)";

/* overlay used on banner cards — Figma `557:223` */
const OVERLAY =
  "linear-gradient(-87.22deg, rgba(255,255,255,0) 5.91%, rgba(9,64,9,0.72) 67.76%)";

/* ─── Reusable section components ─────────────────────────────────────── */

/** Full-width product banner: photo bg + gradient + text on left */
function ProductBanner({
  title, description, ctaLabel, ctaHref, image, imageAlt,
}: {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <div
      className="relative flex min-h-[280px] w-full items-end overflow-hidden rounded-2xl p-4 sm:min-h-[340px] sm:rounded-[32px] sm:p-8 md:min-h-[380px]"
      style={{ boxShadow: "0px 16px 40px -8px rgba(88,92,95,0.16)" }}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        className="object-cover pointer-events-none"
        sizes="(max-width: 768px) 100vw, min(1200px, 92vw)"
        priority={false}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 rounded-2xl sm:rounded-[32px]" style={{ backgroundImage: OVERLAY }} />
      {/* Content */}
      <div className="relative z-10 flex max-w-[560px] flex-col gap-3 sm:gap-4">
        <h2 className="text-2xl font-bold leading-tight text-white sm:text-[30px] sm:leading-[38px] lg:text-[36px] lg:leading-[44px]">
          {title}
        </h2>
        <p className="text-[16px] font-normal leading-[20px] text-white/90">{description}</p>
        <Link
          href={ctaHref}
          className="self-start bg-white border border-[#e7e7e7] h-12 flex items-center justify-center px-5 rounded-[8px] text-[16px] font-normal text-[#012730] hover:bg-[#f9f9f9] transition-colors whitespace-nowrap"
        >
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}

/** Product card: text on top half + photo on bottom half */
function ProductCard({
  title, description, ctaLabel, ctaHref, image, imageAlt,
}: {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-[16px] border border-[#e7e7e7] bg-white">
      {/* Text */}
      <div className="flex flex-col gap-4 p-5 sm:p-8">
        <h3 className="text-xl font-semibold leading-7 text-[#012730] sm:text-[24px] sm:leading-[32px]">{title}</h3>
        <p className="text-[16px] font-normal leading-[20px] text-[#012730]">{description}</p>
        <Link
          href={ctaHref}
          className="self-start bg-white border border-[#e7e7e7] h-12 flex items-center justify-center px-5 rounded-[8px] text-[16px] font-normal text-[#012730] hover:bg-[#f9f9f9] transition-colors whitespace-nowrap"
        >
          {ctaLabel}
        </Link>
      </div>
      {/* Photo */}
      <div className="relative min-h-[200px] flex-1">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover pointer-events-none"
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
      </div>
    </div>
  );
}

/** Horizontal growth card — Figma `557:350` image left, copy right, ~218px row */
function GrowthCard({
  title, description, ctaLabel, ctaHref, image, imageAlt,
}: {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-[#e7e7e7] bg-white md:min-h-[218px] md:flex-row md:flex-nowrap">
      <div className="relative min-h-[200px] w-full shrink-0 md:min-h-[216px] md:w-[47.5%] md:max-w-[628px]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover pointer-events-none"
          sizes="(max-width: 768px) 100vw, 48vw"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-4 p-8">
        <h3 className="text-xl font-semibold leading-7 text-[#012730] sm:text-[24px] sm:leading-[32px]">{title}</h3>
        <p className="text-[16px] font-normal leading-[20px] text-[#012730]">{description}</p>
        <Link
          href={ctaHref}
          className="self-start bg-white border border-[#e7e7e7] h-12 flex items-center justify-center px-5 rounded-[8px] text-[16px] font-normal text-[#012730] hover:bg-[#f9f9f9] transition-colors whitespace-nowrap"
        >
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}

/** Section header — Figma `557:187` (48/64 title, 16/20 body) */
function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex max-w-[660px] flex-col gap-4">
      <h2 className="text-3xl font-semibold leading-tight text-[#012730] sm:text-4xl sm:leading-[48px] lg:text-[48px] lg:leading-[64px]">
        {title}
      </h2>
      <p className="text-[16px] font-normal leading-[20px] text-[#012730]">{subtitle}</p>
    </div>
  );
}

const HOMEPAGE_SERVICE_ORDER = [
  "news",
  "events",
  "blogs",
  "publications",
  "jobs",
  "podcasts",
  "music",
  "movies",
  "tour",
  "shopping",
  "discover",
] as const;

const HOMEPAGE_SERVICE_LABEL_OVERRIDES: Record<string, string> = {
  discover: "Discover Services",
};

function HomepageServicesDirectory() {
  const servicesById = Object.fromEntries(SERVICES.map((service) => [service.id, service]));
  const figmaById = Object.fromEntries(SERVICE_NAV_FIGMA.map((item) => [item.serviceId, item]));
  const cards = HOMEPAGE_SERVICE_ORDER.map((id) => {
    const service = servicesById[id];
    if (!service) return null;
    const figma = figmaById[id];
    if (!figma) return null;
    return {
      id,
      href: service.href,
      label: HOMEPAGE_SERVICE_LABEL_OVERRIDES[id] ?? service.label,
      iconSrc: figma.iconSrc,
      tileStyle: figma.tileStyle,
    };
  }).filter((card): card is NonNullable<typeof card> => card !== null);

  return (
    <section className="bg-[#f3f3f3] px-4 py-5 sm:px-6 lg:px-12 xl:px-[100px]">
      <div className="mx-auto w-full max-w-[1320px]">
        <div className="grid grid-cols-4 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7">
          {cards.map((card) => (
            <Link key={card.id} href={card.href} className="flex min-w-0 flex-col items-center gap-2 text-center">
              <div className="flex size-[46px] items-center justify-center rounded-xl sm:size-[52px]" style={card.tileStyle}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={card.iconSrc} alt="" className="size-[18px] object-contain sm:size-[20px]" />
              </div>
              <span className="line-clamp-2 text-[13px] font-medium leading-[17px] text-[#012730] sm:text-[14px] sm:leading-[18px]">
                {card.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const HOMEPAGE_STATS = [
  ["12,000+", "News Articles"],
  ["4,800+", "Active Job Listings"],
  ["850+", "Events This Year"],
  ["6,200+", "Ethiopian Sellers"],
] as const;

/**
 * Figma `557:377` — gradient strip + glassmorphism stat tiles (backdrop blur, frosted fill, hairline border).
 * Tiles: h 152px, py 40px, gap 8px between lines, rounded 16px; row gap 16px; section py 32px, px 100px (responsive).
 */
function HomepageStatsStrip() {
  return (
    <section
      className="w-full px-4 py-8 sm:px-8 lg:px-12 xl:px-[100px]"
      style={{ backgroundImage: STATS_STRIP_GRADIENT }}
      data-name="Section"
      data-node-id="557:377"
    >
      <div
        className="mx-auto flex w-full max-w-[1320px] flex-col gap-4 sm:flex-row sm:items-stretch"
        data-name="Container"
        data-node-id="557:378"
      >
        {HOMEPAGE_STATS.map(([value, label]) => (
          <div
            key={label}
            className={[
              "flex min-h-[152px] min-w-0 flex-1 flex-col items-center justify-center gap-2 rounded-2xl px-3 py-10 text-center text-white",
              /* Glass — matches Figma dev overlay / glass spec */
              "border border-white/[0.2] bg-white/[0.08]",
              "shadow-[0_8px_32px_0_rgba(0,0,0,0.12),inset_0_1px_0_0_rgba(255,255,255,0.14)]",
              "backdrop-blur-[12px] [-webkit-backdrop-filter:blur(12px)]",
            ].join(" ")}
            data-name="Container"
          >
            <p
              className="whitespace-nowrap font-bold text-[36px] leading-[44px] text-white"
              style={{ fontFamily: "var(--font-poppins), Poppins, sans-serif" }}
            >
              {value}
            </p>
            <p
              className="text-center text-[16px] font-normal leading-5 text-white"
              style={{ fontFamily: "var(--font-poppins), Poppins, sans-serif" }}
            >
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Page ─────────────────────────────────────────────────────────────── */

export default function HomePage() {
  return (
    <div className="bg-white">
      <HomepageServicesDirectory />

      {/* ── Hero + stats — Figma `561:410`, `557:377` ───────────────────── */}
      <div className="w-full">
        <section className="relative w-full overflow-hidden py-8 shadow-[0px_16px_40px_-12px_rgba(56,134,56,0.35)]">
          <Image
            src={homeMarketingImages.heroBackground.src}
            alt={homeMarketingImages.heroBackground.alt}
            fill
            priority
            className="object-cover object-[center_30%]"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            aria-hidden
            style={{
              backgroundImage: `${HERO_PHOTO_VIGNETTE}, ${HERO_PHOTO_SCRIM}`,
            }}
          />
          <div className="relative z-10 flex flex-col justify-center">
            <HomepageHeroSection />
          </div>
        </section>
        <HomepageStatsStrip />
      </div>

      {/* ── News Section ─────────────────────────────────────────── */}
      <section className="flex flex-col gap-10 bg-[#f9f9f9] px-4 py-10 sm:gap-16 sm:px-6 sm:py-16 lg:px-12 lg:pt-16 xl:px-[100px]">
        <SectionTitle
          title="Stay Informed"
          subtitle="Get the latest news, stories and updates from across Ethiopia and East Africa."
        />
        <div className="flex flex-col gap-8">
          <ProductBanner
            title="Breaking News & In-Depth Stories"
            description="From politics to business, agriculture to technology — stay ahead with real-time reporting from verified journalists across the region."
            ctaLabel="Read Today's News"
            ctaHref="/news"
            image={homeMarketingImages.newsHero.src}
            imageAlt={homeMarketingImages.newsHero.alt}
          />
          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2 xl:grid-cols-3">
            <ProductCard
              title="Finance & Economy"
              description="Markets, investment, banking — everything shaping Ethiopia's economy."
              ctaLabel="Explore Finance News"
              ctaHref="/news?cat=finance"
              image={homeMarketingImages.newsFinance.src}
              imageAlt={homeMarketingImages.newsFinance.alt}
            />
            <ProductCard
              title="Technology & Innovation"
              description="Startups, fintech, and the digital revolution transforming East Africa."
              ctaLabel="Read Tech News"
              ctaHref="/news?cat=technology"
              image={homeMarketingImages.newsTech.src}
              imageAlt={homeMarketingImages.newsTech.alt}
            />
            <ProductCard
              title="Agriculture & Energy"
              description="Coffee exports, solar energy, and the stories powering rural Ethiopia."
              ctaLabel="Read More"
              ctaHref="/news?cat=agriculture"
              image={homeMarketingImages.newsAgri.src}
              imageAlt={homeMarketingImages.newsAgri.alt}
            />
          </div>
        </div>
      </section>

      {/* ── Jobs Section ──────────────────────────────────────────── */}
      <section className="flex flex-col gap-10 bg-white px-4 py-10 sm:gap-16 sm:px-6 sm:py-16 lg:px-12 lg:pt-16 xl:px-[100px]">
        <SectionTitle
          title="Find Your Opportunity"
          subtitle="Thousands of jobs across Ethiopia — from entry-level to executive, government to private sector."
        />
        <div className="flex flex-col gap-8">
          <ProductBanner
            title="Ethiopia's Fastest Growing Job Board"
            description="Connect with top employers in technology, finance, agriculture, and more. Post your CV and let companies find you."
            ctaLabel="Browse All Jobs"
            ctaHref="/jobs"
            image={homeMarketingImages.jobsHero.src}
            imageAlt={homeMarketingImages.jobsHero.alt}
          />
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
            <ProductCard
              title="Technology Jobs"
              description="Software engineers, product managers, data analysts — the fastest growing sector in Ethiopia."
              ctaLabel="View Tech Jobs"
              ctaHref="/jobs?cat=technology"
              image={homeMarketingImages.jobsTech.src}
              imageAlt={homeMarketingImages.jobsTech.alt}
            />
            <ProductCard
              title="Finance & Banking"
              description="Join CBE, ArifPay, Dashen Bank and more leading financial institutions."
              ctaLabel="View Finance Jobs"
              ctaHref="/jobs?cat=finance"
              image={homeMarketingImages.jobsFinance.src}
              imageAlt={homeMarketingImages.jobsFinance.alt}
            />
          </div>
        </div>
      </section>

      {/* ── Events Section ────────────────────────────────────────── */}
      <section className="flex flex-col gap-10 bg-[#f9f9f9] px-4 py-10 sm:gap-16 sm:px-6 sm:py-16 lg:px-12 lg:pt-16 xl:px-[100px]">
        <SectionTitle
          title="Discover Events"
          subtitle="Conferences, festivals, sports events and cultural celebrations happening across Ethiopia."
        />
        <div className="flex flex-col gap-8">
          <ProductBanner
            title="Ethiopia's Premier Event Discovery Platform"
            description="Find tickets to the Ethiopia Tech Summit, Addis Marathon, Taste of Ethiopia Festival and hundreds more events."
            ctaLabel="Explore Events"
            ctaHref="/events"
            image={homeMarketingImages.eventsHero.src}
            imageAlt={homeMarketingImages.eventsHero.alt}
          />
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
            <ProductCard
              title="Business & Tech Events"
              description="Conferences, summits, and networking events for professionals and entrepreneurs."
              ctaLabel="View Business Events"
              ctaHref="/events?cat=business"
              image={homeMarketingImages.eventsBusiness.src}
              imageAlt={homeMarketingImages.eventsBusiness.alt}
            />
            <ProductCard
              title="Culture & Festivals"
              description="Timkat, music festivals, food events — celebrate Ethiopia's rich cultural heritage."
              ctaLabel="View Cultural Events"
              ctaHref="/events?cat=culture"
              image={homeMarketingImages.eventsCulture.src}
              imageAlt={homeMarketingImages.eventsCulture.alt}
            />
          </div>
        </div>
      </section>

      {/* ── Shop Section ──────────────────────────────────────────── */}
      <section className="flex flex-col gap-10 bg-white px-4 py-10 sm:gap-16 sm:px-6 sm:py-16 lg:px-12 lg:pt-16 xl:px-[100px]">
        <SectionTitle
          title="Shop Ethiopian"
          subtitle="Authentic products from verified Ethiopian sellers — fashion, food, crafts and more."
        />
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
          <ProductCard
            title="Traditional Fashion"
            description="Hand-woven Habesha Kemis, Kuta scarves, and traditional garments from master weavers."
            ctaLabel="Shop Fashion"
            ctaHref="/shop?cat=fashion"
            image={homeMarketingImages.shopFashion.src}
            imageAlt={homeMarketingImages.shopFashion.alt}
          />
          <ProductCard
            title="Coffee & Spices"
            description="Grade 1 Yirgacheffe, Sidama, and Harrar coffees direct from cooperatives."
            ctaLabel="Shop Food & Beverage"
            ctaHref="/shop?cat=food"
            image={homeMarketingImages.shopCoffee.src}
            imageAlt={homeMarketingImages.shopCoffee.alt}
          />
        </div>
      </section>

      {/* ── Trusted Partners ──────────────────────────────────────── */}
      <section className="flex flex-col gap-10 bg-[#f9f9f9] py-10 sm:gap-16 sm:py-16">
        <div className="flex flex-col gap-4 px-4 sm:px-6 lg:px-12 xl:px-[160px]">
          <h2 className="text-3xl font-semibold leading-tight text-[#012730] sm:text-4xl sm:leading-[48px] lg:text-[48px] lg:leading-[64px]">
            Trusted Partners Across Ethiopia
          </h2>
          <p className="text-[16px] font-normal leading-[20px] text-[#012730]">
            Tirunba collaborates with leading institutions, businesses and community organisations to bring you the best content and opportunities.
          </p>
        </div>
        <div className="flex items-center gap-4 overflow-x-auto px-4 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-8 sm:px-6 lg:px-12 xl:px-[100px] [&::-webkit-scrollbar]:hidden">
          {homeMarketingImages.partners.map(({ src, alt }) => (
            <div
              key={src}
              className="relative h-[220px] w-[260px] shrink-0 overflow-hidden rounded-[16px] border border-[#e7e7e7] bg-white sm:h-[260px] sm:w-[300px] lg:h-[280px] lg:w-[340px]"
            >
              <Image src={src} alt={alt} fill className="object-cover pointer-events-none" sizes="340px" />
            </div>
          ))}
        </div>
      </section>

      {/* ── How do you want to connect — Figma `557:343` ──────────── */}
      <section className="flex flex-col gap-16 bg-white px-4 py-16 sm:px-6 lg:px-12 xl:px-[100px]">
        <div className="flex max-w-[660px] flex-col gap-4">
          <h2 className="text-3xl font-semibold leading-tight text-[#012730] sm:text-4xl sm:leading-[48px] lg:text-[48px] lg:leading-[64px]">
            How Do You Want to Connect?
          </h2>
          <p className="text-[16px] font-normal leading-[20px] text-[#012730]">
            Whether you&apos;re looking for work, shopping for authentic products, or discovering your next event — Tirunba has a path for you.
          </p>
        </div>
        <div className="flex max-w-[1320px] flex-col gap-8">
          <GrowthCard
            title="Find Your Next Job"
            description="Browse thousands of opportunities across Ethiopia. Upload your CV and get matched with employers who are hiring right now. Free for job seekers."
            ctaLabel="Browse Jobs"
            ctaHref="/jobs"
            image={homeMarketingImages.growthJobs.src}
            imageAlt={homeMarketingImages.growthJobs.alt}
          />
          <GrowthCard
            title="Discover & Attend Events"
            description="From the Addis Marathon to the Ethiopia Tech Summit — buy tickets, RSVP, and never miss the events that matter to you."
            ctaLabel="Explore Events"
            ctaHref="/events"
            image={homeMarketingImages.growthEvents.src}
            imageAlt={homeMarketingImages.growthEvents.alt}
          />
          <GrowthCard
            title="Sell on Tirunba"
            description="Reach hundreds of thousands of Ethiopian shoppers. List your products, manage orders, and grow your business on Ethiopia's community marketplace."
            ctaLabel="Start Selling"
            ctaHref="/auth/sign-up"
            image={homeMarketingImages.growthSell.src}
            imageAlt={homeMarketingImages.growthSell.alt}
          />
        </div>
      </section>

      {/* ── FAQ — Figma `557:399` (16px questions, 44px selected control) ─ */}
      <section className="flex flex-col gap-10 bg-white py-10 sm:gap-16 sm:py-16">
        <div className="flex flex-col gap-4 px-4 sm:px-6 lg:px-12 xl:px-[100px]">
          <h2 className="text-3xl font-semibold leading-tight text-[#012730] sm:text-4xl sm:leading-[48px] lg:text-[48px] lg:leading-[64px]">
            Got Questions? We&apos;ve Got Answers
          </h2>
          <p className="max-w-[748px] text-[16px] font-normal leading-[20px] text-[#012730]">
            Everything you need to know about Tirunba — from signing up to posting a job or buying a ticket.
          </p>
        </div>
        <div className="flex flex-col items-stretch gap-8 px-4 sm:px-6 lg:flex-row lg:items-start lg:gap-8 lg:px-12 xl:px-[100px]">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            {[
              { q: "How do I create a Tirunba account?", active: true },
              { q: "Is Tirunba free to use?", active: false },
              { q: "How do I post a job listing?", active: false },
              { q: "Can I sell products on the marketplace?", active: false },
              { q: "How do I purchase event tickets?", active: false },
              { q: "Is Tirunba available on mobile?", active: false },
            ].map(({ q, active }) => (
              <div
                key={q}
                className={`flex min-h-[58px] cursor-pointer items-center gap-4 rounded-2xl border border-solid pl-8 pr-2 py-1 transition-colors ${
                  active ? "border-[#3fa8be] bg-white" : "border-[#e7e7e7] bg-white hover:border-[#3fa8be]"
                }`}
              >
                {active ? (
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-[#e7e7e7] bg-white">
                    <div className="flex size-[19px] items-center justify-center rounded-full bg-[#3fa8be]">
                      <span className="size-2 rounded-full bg-white" />
                    </div>
                  </div>
                ) : (
                  <div className="size-[19px] shrink-0 rounded-full border-[1.6px] border-[#e7e7e7] bg-white" />
                )}
                <p
                  className={`text-left text-[16px] font-semibold leading-5 ${
                    active ? "text-[#3fa8be]" : "text-[#012730]"
                  }`}
                >
                  {q}
                </p>
              </div>
            ))}
          </div>

          <div className="flex min-h-[400px] min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-[#e7e7e7] bg-white">
            <div className="flex flex-col gap-4 p-8 pb-6">
              <h3 className="text-[24px] font-semibold leading-8 text-[#012730]">
                How do I create a Tirunba account?
              </h3>
              <p className="text-[16px] font-normal leading-5 text-[#012730]">
                Simply visit tirunba.com and click &ldquo;Sign Up&rdquo;. Enter your name, email, and phone number, then verify with a one-time code. Your account is ready in under 2 minutes — no documents required for basic access.
              </p>
            </div>
            <div className="relative min-h-[226px] flex-1">
              <Image
                src={homeMarketingImages.faqAside.src}
                alt={homeMarketingImages.faqAside.alt}
                fill
                className="object-cover pointer-events-none"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── App Download CTA — Figma `557:439` + store badges ───────── */}
      <section className="relative mx-4 mb-6 overflow-hidden rounded-[32px] sm:mx-6 lg:mx-12 xl:mx-[100px]">
        <div
          className="relative flex flex-col gap-10 px-5 py-12 sm:px-10 sm:py-14 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-16 lg:py-16"
          style={{ backgroundImage: APP_CTA_GRADIENT }}
        >
          <div className="pointer-events-none absolute -right-16 -top-16 size-60 rounded-full bg-white/5 sm:size-80" />
          <div className="pointer-events-none absolute -bottom-12 -left-8 size-52 rounded-full bg-white/5 sm:size-72" />
          <div className="relative z-10 flex max-w-[663px] flex-col gap-4">
            <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl sm:leading-[48px] lg:text-[48px] lg:leading-[56px]">
              Power Your Community with Tirunba
            </h2>
            <p className="text-[16px] font-normal leading-5 text-white/80">
              From news to jobs, events to shopping — Tirunba gives Ethiopians the tools they need to stay informed, find work, and grow.
            </p>
          </div>
          <div className="relative z-10 shrink-0">
            <StoreDownloadBadges />
          </div>
        </div>
      </section>

    </div>
  );
}
