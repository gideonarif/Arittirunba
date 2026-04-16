export type TravelTrip = {
  id: string;
  operator: string;
  organizerId: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  durationLabel: string;
  priceBirr: number;
  image: string;
  gallery?: string[];
  tags: string[];
  thisWeek: boolean;
  popular: boolean;
  phone: string;
  summary?: string;
  detailBody?: string[];
};

const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?w=${w}&q=85&auto=format&fit=crop`;

export const TRAVEL_DISCOVER_TRIPS: TravelTrip[] = [
  {
    id: "omo-arba-dorze",
    operator: "Nueethiopia Tour & Travel",
    organizerId: "nueethiopia",
    title: "Omo Valley, Arbaminch & Dorze Village",
    location: "Southern Ethiopia",
    startDate: "Thu, Feb 22, 2024",
    endDate: "Sat, Feb 27, 2024",
    durationLabel: "5 days trip",
    priceBirr: 12000,
    image: u("photo-1476514525535-07fb3b4ae5f1"),
    gallery: [
      u("photo-1631049307264-da0ec9d70304", 1600),
      u("photo-1518780664697-55e3ad937233", 1200),
      u("photo-1504674900247-0877df9cc836", 1200),
    ],
    tags: ["Accommodation", "Food", "Guide", "Flight"],
    thisWeek: true,
    popular: true,
    phone: "+251 913 857 494",
    summary: "A scenic southern Ethiopia circuit blending culture, landscapes, and village experiences.",
    detailBody: [
      "Day Hiking Trip to Green Lake - Bishoftu (Debre Zeit)",
      "Hiking Date: March 22, 2026",
      "Location: East of Addis Ababa - Bishoftu",
      "Distance from Addis: 59 km",
      "Elevation: 1920 m.a.s.l",
      "Hiking Distance: 8-10 km",
      "Difficulty Level: 4.3/10",
      "Suitable for: All levels of hikers",
      "Meeting Point: Mexico Square - Wabe Shebelle Hotel",
      "Departure Time: 7:00 AM",
      "Return to Addis: 6:30 PM",
      "Trip Cost: 3000 ETB per person",
      "Package Includes:",
      "Transportation (bus), lunch, Ethiopian coffee, professional hiking guide, entrance fee, hammocks by the lake, and swimming access.",
    ],
  },
  {
    id: "lalibela-highlands",
    operator: "Nueethiopia Tour & Travel",
    organizerId: "nueethiopia",
    title: "Lalibela Churches & Highland Escape",
    location: "Amhara Region",
    startDate: "Fri, Feb 23, 2024",
    endDate: "Mon, Feb 26, 2024",
    durationLabel: "4 days trip",
    priceBirr: 10500,
    image: u("photo-1528127269322-539801943592"),
    tags: ["Hotel", "Guide", "Transfers"],
    thisWeek: true,
    popular: false,
    phone: "+251 913 857 494",
    summary: "Historic churches, mountain views, and curated local experiences in Lalibela.",
  },
  {
    id: "simien-adventure",
    operator: "GoAddis Trips",
    organizerId: "goaddis",
    title: "Simien Mountains Hiking Adventure",
    location: "North Gondar",
    startDate: "Wed, Mar 06, 2024",
    endDate: "Sun, Mar 10, 2024",
    durationLabel: "5 days trip",
    priceBirr: 14800,
    image: u("photo-1464822759023-fed622ff2c3b"),
    tags: ["Camping", "Guide", "Transport"],
    thisWeek: false,
    popular: true,
    phone: "+251 911 232 110",
    summary: "High-altitude trails, dramatic escarpments, and wildlife-rich Simien routes.",
  },
  {
    id: "danakil-expedition",
    operator: "Afar Trails",
    organizerId: "afar-trails",
    title: "Danakil Depression Expedition",
    location: "Afar Region",
    startDate: "Tue, Mar 12, 2024",
    endDate: "Sat, Mar 16, 2024",
    durationLabel: "5 days trip",
    priceBirr: 16750,
    image: u("photo-1501785888041-af3ef285b470"),
    tags: ["Camp", "Meals", "4x4", "Guide"],
    thisWeek: false,
    popular: true,
    phone: "+251 922 664 901",
    summary: "An extreme desert journey to salt flats, lava lakes, and unique Afar landscapes.",
  },
];
