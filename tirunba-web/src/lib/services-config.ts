/**
 * Tirunba service definitions — single source for ServiceNav + marketplace-style heroes.
 * Hero backgrounds use each service’s inactive icon gradient (same colours as the nav pills).
 *
 * Each `href` must resolve (no 404): built pages under `app/(site)/`, `/news?tab=*` for **News** hub filters only,
 * standalone `/blogs` and `/podcasts` for those products (not the same as News → Articles / Audio tabs).
 *
 * **Nav order** (service strip): News → Events → Publications → Movies → Jobs → … → Tour & Travel → Shopping → Discover.
 * Movies and Music use `/movies` and `/music` (legacy `/discover?cat=*` redirects in `next.config`).
 */

export interface TirunbaService {
  id: string;
  label: string;
  href: string;
  activeGradient: string;
  inactiveGradient: string;
  icon: string;
  /** Small caps line above the headline (e.g. NEWS, MARKETPLACE) */
  heroEyebrow: string;
  heroTitle: string;
  heroDescriptionBefore: string;
  heroDescriptionBold?: string;
  heroDescriptionAfter?: string;
  heroCta: string;
  /** Search matching on /services */
  searchKeywords: string;
}

export const SERVICES: TirunbaService[] = [
  {
    id: "news",
    label: "News",
    href: "/news",
    activeGradient: "bg-[#3d8f30]",
    inactiveGradient: "bg-[#6b7f7f]",
    icon: "/assets/nav-icons/news.svg",
    heroEyebrow: "News",
    heroTitle: "Stay current with Ethiopia & East Africa",
    heroDescriptionBefore: "Breaking stories, trusted reporting, and local context · ",
    heroDescriptionBold: "Save articles",
    heroDescriptionAfter: " · Follow topics that matter to you",
    heroCta: "Browse news",
    searchKeywords: "news headlines breaking ethiopia africa articles",
  },
  {
    id: "events",
    label: "Events",
    href: "/events",
    activeGradient: "bg-gradient-to-b from-[#029c14] to-[#81cf0a]",
    inactiveGradient: "bg-gradient-to-b from-[#029c14] to-[#81cf0a]",
    icon: "/assets/nav-icons/events.svg",
    heroEyebrow: "Events",
    heroTitle: "Tickets, festivals & meetups",
    heroDescriptionBefore: "Tech summits, culture, and sport · ",
    heroDescriptionBold: "Secure checkout",
    heroDescriptionAfter: " · Never miss what’s on in Addis and beyond",
    heroCta: "Browse events",
    searchKeywords: "events tickets festivals concerts conference",
  },
  {
    id: "publications",
    label: "Publications",
    href: "/publications",
    activeGradient: "bg-gradient-to-b from-[#178eb9] to-[#096181]",
    inactiveGradient: "bg-gradient-to-b from-[#178eb9] to-[#096181]",
    icon: "/assets/nav-icons/publications.svg",
    heroEyebrow: "Publications",
    heroTitle: "Reports, journals & official releases",
    heroDescriptionBefore: "Policy, research, and institutional updates · ",
    heroDescriptionBold: "Trusted sources",
    heroDescriptionAfter: " · Download and share in one place",
    heroCta: "View publications",
    searchKeywords: "publications reports journals pdf research",
  },
  {
    id: "blogs",
    label: "Blogs",
    href: "/blogs",
    activeGradient: "bg-gradient-to-b from-[#b3b3b3] to-[#4a4a4a]",
    inactiveGradient: "bg-gradient-to-b from-[#b3b3b3] to-[#4a4a4a]",
    icon: "/assets/nav-icons/blogs.svg",
    heroEyebrow: "Blogs",
    heroTitle: "Long reads & community voices",
    heroDescriptionBefore: "Opinion, culture, and deep dives · ",
    heroDescriptionBold: "Curated articles",
    heroDescriptionAfter: " · Written for Ethiopians, at home and abroad",
    heroCta: "Read blogs",
    searchKeywords: "blogs articles opinion longform writing",
  },
  {
    id: "jobs",
    label: "Jobs",
    href: "/jobs",
    activeGradient: "bg-gradient-to-b from-[#065f46] via-[#10b981] to-[#6ee7b7]",
    inactiveGradient: "bg-gradient-to-b from-[#065f46] via-[#10b981] to-[#6ee7b7]",
    icon: "/assets/nav-icons/jobs.svg",
    heroEyebrow: "Jobs",
    heroTitle: "Find your next role in Ethiopia",
    heroDescriptionBefore: "Full-time, remote, and public-sector listings · ",
    heroDescriptionBold: "Apply in minutes",
    heroDescriptionAfter: " · Alerts for roles that fit your profile",
    heroCta: "Browse jobs",
    searchKeywords: "jobs careers work hiring employment",
  },
  {
    id: "podcasts",
    label: "Podcasts",
    href: "/podcasts",
    activeGradient: "bg-gradient-to-b from-[#50ac40] to-[#0582b0]",
    inactiveGradient: "bg-gradient-to-b from-[#1e7fc5] to-[#0582b0]",
    icon: "/assets/nav-icons/podcasts.svg",
    heroEyebrow: "Podcasts",
    heroTitle: "Listen on the go",
    heroDescriptionBefore: "News, culture, and business shows · ",
    heroDescriptionBold: "New episodes weekly",
    heroDescriptionAfter: " · Pick up where you left off",
    heroCta: "Open podcasts",
    searchKeywords: "podcasts audio listen episodes",
  },
  {
    id: "movies",
    label: "Movies",
    href: "/movies",
    activeGradient: "bg-gradient-to-b from-[#5b21b6] to-[#7c3aed]",
    inactiveGradient: "bg-gradient-to-b from-[#4c1d95] to-[#6d28d9]",
    icon: "/assets/nav-icons/movies.svg",
    heroEyebrow: "Movies",
    heroTitle: "Cinema, streaming & Ethiopian stories on screen",
    heroDescriptionBefore: "What’s playing, new releases, and festivals · ",
    heroDescriptionBold: "Trailers & showtimes",
    heroDescriptionAfter: " · Watch local and regional film in one hub",
    heroCta: "Explore movies",
    searchKeywords: "movies film cinema streaming trailers ethiopian",
  },
  {
    id: "music",
    label: "Music",
    href: "/music",
    activeGradient: "bg-gradient-to-b from-[#50ac40] to-[#0a830a]",
    inactiveGradient: "bg-gradient-to-b from-[#2d6a2d] to-[#0a4a0a]",
    icon: "/assets/nav-icons/music.svg",
    heroEyebrow: "Music",
    heroTitle: "Discover Ethiopian sound & artists",
    heroDescriptionBefore: "Playlists, releases, and live sessions · ",
    heroDescriptionBold: "Support local musicians",
    heroDescriptionAfter: " · Stream and share from one hub",
    heroCta: "Explore music",
    searchKeywords: "music audio songs artists playlist",
  },
  {
    id: "tour",
    label: "Tour & Travel",
    href: "/discover?cat=travel",
    activeGradient: "bg-gradient-to-b from-[#3fa8be] to-[#012730]",
    inactiveGradient: "bg-gradient-to-b from-[#3fa8be] to-[#012730]",
    icon: "/assets/nav-icons/tour-travel.svg",
    heroEyebrow: "Tour & travel",
    heroTitle: "Plan trips across Ethiopia",
    heroDescriptionBefore: "Heritage sites, lodges, and experiences · ",
    heroDescriptionBold: "Local operators",
    heroDescriptionAfter: " · Book and compare with confidence",
    heroCta: "Explore travel",
    searchKeywords: "travel tour tourism hotels lalibela addis",
  },
  {
    id: "shopping",
    label: "Shopping",
    href: "/shop",
    activeGradient: "bg-gradient-to-b from-[#065f46] via-[#10b981] to-[#6ee7b7]",
    inactiveGradient: "bg-gradient-to-b from-[#065f46] via-[#10b981] to-[#6ee7b7]",
    icon: "/assets/nav-icons/shopping.svg",
    heroEyebrow: "Marketplace",
    heroTitle: "Authentic Ethiopian products from trusted sellers",
    heroDescriptionBefore: "Groceries, fashion, and handcrafted goods · ",
    heroDescriptionBold: "Secure checkout",
    heroDescriptionAfter: " · Delivery and pickup options across Ethiopia",
    heroCta: "Start shopping",
    searchKeywords: "shopping marketplace stores products ethiopia buy",
  },
  {
    id: "discover",
    label: "Discover",
    href: "/discover",
    activeGradient: "bg-gradient-to-b from-[#0582b0] to-[#07a3dc]",
    inactiveGradient: "bg-gradient-to-b from-[#0582b0] to-[#07a3dc]",
    icon: "/assets/nav-icons/discover-a.svg",
    heroEyebrow: "Discover",
    heroTitle: "Everything Tirunba can do for you",
    heroDescriptionBefore: "A single place to browse services, tools, and communities · ",
    heroDescriptionBold: "Personalised picks",
    heroDescriptionAfter: " · Updated as we grow",
    heroCta: "Open discover",
    searchKeywords: "discover explore browse services directory",
  },
];
