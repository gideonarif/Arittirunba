/**
 * Public marketing imagery for the marketing homepage (`/`).
 * Unsplash URLs — hotlinking permitted per https://unsplash.com/license
 */
const u = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?w=${w}&q=85&auto=format&fit=crop`;

export const homeMarketingImages = {
  /** Homepage hero — people collaborating; pairs with “community platform” copy */
  heroBackground: {
    src: u("photo-1522071820081-009f0129c71c", 2400),
    alt: "Diverse team collaborating together around laptops in a bright office",
  },
  newsHero: {
    src: u("photo-1504711434969-e33886168f5c", 1600),
    alt: "Person reading news on a tablet in a bright café",
  },
  newsFinance: {
    src: u("photo-1611974789855-9c2a0a7236a3", 1200),
    alt: "Financial charts and trading screens",
  },
  newsTech: {
    src: u("photo-1522071820081-009f0129c71c", 1200),
    alt: "Team collaborating around laptops in an office",
  },
  newsAgri: {
    src: u("photo-1625246333195-78d9c38ad449", 1200),
    alt: "Hands holding fresh coffee cherries on a farm",
  },
  jobsHero: {
    src: u("photo-1521737711867-e3b97375f902", 1600),
    alt: "Professionals meeting and shaking hands",
  },
  jobsTech: {
    src: u("photo-1497366216548-37526070297c", 1200),
    alt: "Modern open-plan office workspace",
  },
  jobsFinance: {
    src: u("photo-1563986768609-322da13575f3", 1200),
    alt: "Business professional reviewing documents",
  },
  eventsHero: {
    src: u("photo-1540575467063-178a50c2df87", 1600),
    alt: "Large audience at a conference with stage lighting",
  },
  eventsBusiness: {
    src: u("photo-1475721027785-f74eccf877e2", 1200),
    alt: "Speaker presenting at a business conference",
  },
  eventsCulture: {
    src: u("photo-1459749411175-04bf5292ceea", 1200),
    alt: "Crowd enjoying an outdoor music festival",
  },
  shopFashion: {
    src: u("photo-1590736969955-71cc94901144", 1200),
    alt: "Colorful folded textiles and traditional fabrics",
  },
  shopCoffee: {
    src: u("photo-1495474472287-4d71bcdd2085", 1200),
    alt: "Coffee cups and beans on a wooden table",
  },
  growthJobs: {
    src: u("photo-1521791136064-7986c2920216", 1400),
    alt: "Two colleagues reviewing work at a laptop",
  },
  growthEvents: {
    src: u("photo-1505373877841-8d25f7d46678", 1400),
    alt: "Conference attendees in a modern venue",
  },
  growthSell: {
    src: u("photo-1556742049-0cfed4f6a45d", 1400),
    alt: "Customer paying with card at a retail counter",
  },
  partners: [
    {
      src: u("photo-1600880292203-757bb62b4baf", 900),
      alt: "Business team discussion in a meeting room",
    },
    {
      src: u("photo-1552664730-d307ca884978", 900),
      alt: "Colleagues collaborating at a whiteboard",
    },
    {
      src: u("photo-1523240795612-9a054b0db644", 900),
      alt: "Diverse team smiling together at work",
    },
    {
      src: u("photo-1517245386807-bb43f82c33c4", 900),
      alt: "Creative workspace with plants and laptops",
    },
  ],
  trustBadge: {
    src: u("photo-1589829547916-cd990caf89d8", 200),
    alt: "Official seal and documents — trust and verification",
  },
  faqAside: {
    src: u("photo-1551434678-e076c223a692", 1200),
    alt: "Developers collaborating on a project at a desk",
  },
} as const;
