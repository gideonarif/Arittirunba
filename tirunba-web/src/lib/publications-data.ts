export type PublicationPrimary = "newspaper" | "magazine" | "book";

export const PUBLICATIONS_PRIMARY_TABS = ["All", "Books", "Magazines", "Newspapers"] as const;
export type PublicationsPrimaryTab = (typeof PUBLICATIONS_PRIMARY_TABS)[number];

/** Public sample PDF for demos — replace with your CDN / signed URLs per item in production */
export const PUBLICATION_SAMPLE_PDF =
  "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

export interface PublicationRecord {
  id: string;
  primary: PublicationPrimary;
  /** Matches secondary filter chips */
  topics: string[];
  title: string;
  excerpt?: string;
  /** Outlet / imprint (newspaper masthead, magazine name, or book publisher) */
  source: string;
  dateDisplay: string;
  /** Optional Amharic / Ethiopic date line */
  dateEthiopic?: string;
  imageSeed: string;
  avatarSeed: string;
  /** Book: author(s). Optional for other types when a feed provides it */
  author?: string;
  /** Partner or import source, e.g. Google Books, Kindle, PressReader */
  platform?: string;
  /** Book medium — used for badges on book layouts */
  bookFormat?: "print" | "ebook";
  /** Full PDF for in-app viewer (edition, issue, or book sample) */
  pdfUrl?: string;
}

export const PUBLICATION_SECONDARY_FILTERS = [
  "This week",
  "This Month",
  "Sport",
  "Politics",
  "Economics",
  "Environment",
] as const;

export type PublicationSecondaryFilter = (typeof PUBLICATION_SECONDARY_FILTERS)[number];

export const PUBLICATIONS_MOCK: PublicationRecord[] = [
  {
    id: "1",
    primary: "newspaper",
    topics: ["This week", "Politics"],
    title:
      "Only a ‘Magnanimous State’ Saves Ethiopia: A UN Veteran’s Assessment of Ethiopia’s Internal Fractures",
    source: "Reporter",
    dateDisplay: "March 2027",
    dateEthiopic: "ህዳር 10, 2018",
    imageSeed: "pub-np-hero-1",
    avatarSeed: "pub-av-1",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "2",
    primary: "newspaper",
    topics: ["This week", "Economics"],
    title:
      "Only a ‘Magnanimous State’ Saves Ethiopia: A UN Veteran’s Assessment of Ethiopia’s Internal Fractures",
    source: "Reporter",
    dateDisplay: "March 2027",
    imageSeed: "pub-np-row-2",
    avatarSeed: "pub-av-1",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "3",
    primary: "newspaper",
    topics: ["This Month", "Sport"],
    title:
      "Only a ‘Magnanimous State’ Saves Ethiopia: A UN Veteran’s Assessment of Ethiopia’s Internal Fractures",
    source: "Reporter",
    dateDisplay: "March 2027",
    imageSeed: "pub-np-row-3",
    avatarSeed: "pub-av-1",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "4",
    primary: "magazine",
    topics: ["This week", "Environment"],
    title: "Tadias 2025 Year in Review: Visionaries, Creators & Community Builders.",
    excerpt: "Here’s a look back at the people, moments, and ideas that inspired us in 2025.",
    source: "Tadiyas adis",
    dateDisplay: "March 2026",
    imageSeed: "pub-mag-feature",
    avatarSeed: "pub-av-tadias",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "5",
    primary: "magazine",
    topics: ["This week", "Politics"],
    title: "Tadias 2025 Year in Review: Visionaries, Creators & Community Builders.",
    excerpt: "Here’s a look back at the people, moments, and ideas that inspired us in 2025.",
    source: "Tadiyas adis",
    dateDisplay: "March 2026",
    imageSeed: "pub-mag-sm-1",
    avatarSeed: "pub-av-tadias",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "6",
    primary: "magazine",
    topics: ["This Month", "Economics"],
    title: "Tadias 2025 Year in Review: Visionaries, Creators & Community Builders.",
    excerpt: "Here’s a look back at the people, moments, and ideas that inspired us in 2025.",
    source: "Tadiyas adis",
    dateDisplay: "March 2026",
    imageSeed: "pub-mag-sm-2",
    avatarSeed: "pub-av-tadias",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "7",
    primary: "magazine",
    topics: ["Sport", "This week"],
    title: "Tadias 2025 Year in Review: Visionaries, Creators & Community Builders.",
    excerpt: "Here’s a look back at the people, moments, and ideas that inspired us in 2025.",
    source: "Tadiyas adis",
    dateDisplay: "March 2026",
    imageSeed: "pub-mag-sm-3",
    avatarSeed: "pub-av-tadias",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "8",
    primary: "book",
    topics: ["This week", "Politics"],
    title: "The Emperor’s Last Guard: Ethiopia at a Crossroads",
    excerpt: "A sweeping narrative of reform, resistance, and the politics of memory in modern Ethiopia.",
    source: "Addis Ababa University Press",
    dateDisplay: "2026",
    imageSeed: "pub-book-feature-1",
    avatarSeed: "pub-av-book-aaup",
    author: "Dr. Selamawit M.",
    platform: "Open Library",
    bookFormat: "print",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "9",
    primary: "book",
    topics: ["This Month", "Economics"],
    title: "East African Trade Routes: People, Ports, and Digital Rails",
    excerpt: "How regional integration is reshaping jobs, prices, and opportunity from Djibouti to Durban.",
    source: "Regional Studies Institute",
    dateDisplay: "2025",
    imageSeed: "pub-book-grid-1",
    avatarSeed: "pub-av-book-rsi",
    author: "Yonas T. & Team",
    platform: "Google Books",
    bookFormat: "ebook",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "10",
    primary: "book",
    topics: ["Environment", "This week"],
    title: "Highland Waters: Climate and Community in the Blue Nile Basin",
    source: "Green Press Collective",
    dateDisplay: "2027",
    imageSeed: "pub-book-grid-2",
    avatarSeed: "pub-av-book-green",
    author: "Hanna G.",
    platform: "Kindle",
    bookFormat: "ebook",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "11",
    primary: "book",
    topics: ["Sport", "This week"],
    title: "Running Free: Training Science for East African Athletes",
    excerpt: "Evidence-based coaching, recovery, and mindset from elite programs.",
    source: "Sports Science Editions",
    dateDisplay: "2026",
    imageSeed: "pub-book-grid-3",
    avatarSeed: "pub-av-book-sport",
    author: "Daniel K.",
    platform: "Google Books",
    bookFormat: "ebook",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "12",
    primary: "book",
    topics: ["Politics", "This Month"],
    title: "Federalism in Practice: Case Studies from the Horn",
    source: "Policy Readers",
    dateDisplay: "2025",
    imageSeed: "pub-book-grid-4",
    avatarSeed: "pub-av-book-policy",
    author: "Multiple contributors",
    platform: "Google Books",
    bookFormat: "print",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "13",
    primary: "newspaper",
    topics: ["This week", "Environment"],
    title: "Rewilding the Highlands: What New Data Means for Farmers and Cities",
    source: "Addis Standard",
    dateDisplay: "April 2027",
    imageSeed: "pub-np-row-4",
    avatarSeed: "pub-av-np-as",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "14",
    primary: "newspaper",
    topics: ["This week", "Sport"],
    title: "Cup Run Ends in Penalties — Stadium Plan Clears Next Hurdle",
    source: "The Capital",
    dateDisplay: "April 2027",
    imageSeed: "pub-np-row-5",
    avatarSeed: "pub-av-np-cap",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "15",
    primary: "newspaper",
    topics: ["This Month", "Economics"],
    title: "Birr Stability and Remittances: Five Charts for Investors",
    source: "Business Weekly",
    dateDisplay: "March 2027",
    imageSeed: "pub-np-row-6",
    avatarSeed: "pub-av-np-bw",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "16",
    primary: "magazine",
    topics: ["This week", "Economics"],
    title: "Capital Style: Designers Bridging Addis and the Diaspora",
    excerpt: "Profiles, lookbooks, and the makers redefining modern Ethiopian fashion.",
    source: "Capital Style",
    dateDisplay: "Spring 2027",
    imageSeed: "pub-mag-sm-4",
    avatarSeed: "pub-av-mag-cs",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "17",
    primary: "magazine",
    topics: ["This Month", "Environment"],
    title: "EthioLife Travel: Lakes, Trails, and Low-Impact Tourism",
    excerpt: "Where to go next — with carbon and community in mind.",
    source: "EthioLife",
    dateDisplay: "Feb 2027",
    imageSeed: "pub-mag-sm-5",
    avatarSeed: "pub-av-mag-el",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "18",
    primary: "magazine",
    topics: ["This week", "Politics"],
    title: "Horn Tech Review: Startups, Policy, and the Next Wave of Fintech",
    excerpt: "Regulation meets innovation across the region.",
    source: "Horn Tech Review",
    dateDisplay: "March 2027",
    imageSeed: "pub-mag-sm-6",
    avatarSeed: "pub-av-mag-htr",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "19",
    primary: "book",
    topics: ["This week", "Economics"],
    title: "Digital Payments in East Africa: Infrastructure and Inclusion",
    excerpt: "A practical overview for builders and policymakers.",
    source: "Arif Studies",
    dateDisplay: "2027",
    imageSeed: "pub-book-grid-5",
    avatarSeed: "pub-av-book-arif",
    author: "Editorial collective",
    platform: "Kindle",
    bookFormat: "ebook",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "20",
    primary: "book",
    topics: ["This week", "Sport"],
    title: "Stadium City: Architecture, Crowds, and Urban Life in Addis",
    source: "Urban Press",
    dateDisplay: "2026",
    imageSeed: "pub-book-grid-6",
    avatarSeed: "pub-av-book-urban",
    author: "Marta L.",
    platform: "Open Library",
    bookFormat: "print",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
  {
    id: "21",
    primary: "book",
    topics: ["This week", "Environment"],
    title: "Afro-Alpine Gardens: Native Plants and Water Security",
    excerpt: "Field notes from community-led restoration projects.",
    source: "Green Atlas",
    dateDisplay: "2028",
    imageSeed: "pub-book-grid-7",
    avatarSeed: "pub-av-book-ga",
    author: "Team Green Atlas",
    platform: "Google Books",
    bookFormat: "print",
    pdfUrl: PUBLICATION_SAMPLE_PDF,
  },
];

export function publicationCoverUrl(seed: string, w: number, h: number) {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;
}
