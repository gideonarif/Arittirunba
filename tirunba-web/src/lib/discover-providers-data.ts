export type DiscoverProviderCategory = "health" | "law" | "insurance" | "hospitality";
export type ProviderType = "Hospital" | "Clinic" | "Orthopedics" | "Neurology" | "Law Firm" | "Insurance" | "Hotel" | "Cafe";

export type DiscoverProvider = {
  id: string;
  category: DiscoverProviderCategory;
  name: string;
  type: ProviderType;
  location: string;
  isOpen: boolean;
  nearby: boolean;
  image: string;
  phone?: string;
  summary?: string;
  gallery?: string[];
};

const u = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&q=85&auto=format&fit=crop`;

export const DISCOVER_PROVIDER_CATEGORIES: DiscoverProviderCategory[] = [
  "health",
  "law",
  "insurance",
  "hospitality",
];

export const DISCOVER_PROVIDER_LABELS: Record<DiscoverProviderCategory, string> = {
  health: "Health Centers",
  law: "Lawyers",
  insurance: "Insurances",
  hospitality: "Hotels & cafes",
};

export const DISCOVER_PROVIDER_DATA: DiscoverProvider[] = [
  {
    id: "caring-dental",
    category: "health",
    name: "Caring Dental Dr. Ashenafi Adam",
    type: "Hospital",
    location: "Addis Ababa",
    isOpen: true,
    nearby: true,
    image: u("photo-1579684385127-1ef15d508118"),
    phone: "+251 913 857 494",
    summary:
      "Caring Dental, led by Dr. Ashenafi Adam, is located in the heart of Addis Ababa, providing top-notch dental care.",
    gallery: [
      u("photo-1631049307264-da0ec9d70304", 1600),
      u("photo-1517248135467-4c7edcad34c4", 1200),
      u("photo-1629909613654-28e377c37b09", 1200),
    ],
  },
  {
    id: "heart-health",
    category: "health",
    name: "Heart Health Dr. Selam Tesfaye",
    type: "Clinic",
    location: "Addis Ababa",
    isOpen: true,
    nearby: true,
    image: u("photo-1519494080410-f9aa8f52f12e"),
    phone: "+251 911 004 118",
    summary: "Cardiology consultations, ECG diagnostics, and preventive heart care services.",
  },
  {
    id: "kids-care",
    category: "health",
    name: "Kids Care Dr. Meron Tesfamariam",
    type: "Hospital",
    location: "Adama",
    isOpen: true,
    nearby: false,
    image: u("photo-1586773860418-d37222d8fce3"),
    phone: "+251 922 441 204",
    summary: "Pediatric clinic with child-friendly diagnostics and immunization support.",
  },
  {
    id: "bone-health",
    category: "health",
    name: "Bone Health Dr. Fikru Hailu",
    type: "Orthopedics",
    location: "Mekelle",
    isOpen: false,
    nearby: false,
    image: u("photo-1538108149393-fbbd81895907"),
    phone: "+251 933 625 302",
    summary: "Orthopedic screenings, rehabilitation planning, and specialist referrals.",
  },
  {
    id: "habesha-legal",
    category: "law",
    name: "Habesha Legal Consultancy",
    type: "Law Firm",
    location: "Addis Ababa",
    isOpen: true,
    nearby: true,
    image: u("photo-1589829545856-d10d557cf95f"),
    phone: "+251 912 500 119",
    summary: "Corporate legal support, contract drafting, and litigation advisory.",
  },
  {
    id: "nile-insure",
    category: "insurance",
    name: "NileCare Insurance Services",
    type: "Insurance",
    location: "Addis Ababa",
    isOpen: true,
    nearby: true,
    image: u("photo-1454165804606-c3d57bc86b40"),
    phone: "+251 913 209 600",
    summary: "Health, auto, and business policy consultations with local claims support.",
  },
  {
    id: "adda-hotel",
    category: "hospitality",
    name: "Adda Skyline Hotel",
    type: "Hotel",
    location: "Addis Ababa",
    isOpen: true,
    nearby: true,
    image: u("photo-1566073771259-6a8506099945"),
    phone: "+251 911 342 210",
    summary: "City-center rooms, conference facilities, and airport transfer options.",
  },
  {
    id: "buna-cafe",
    category: "hospitality",
    name: "Buna Corner Cafe",
    type: "Cafe",
    location: "Bole",
    isOpen: true,
    nearby: true,
    image: u("photo-1495474472287-4d71bcdd2085"),
    phone: "+251 945 120 998",
    summary: "Specialty Ethiopian coffee, fresh pastry menu, and cozy workspace corners.",
  },
];
