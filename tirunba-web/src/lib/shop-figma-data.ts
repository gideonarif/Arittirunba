/**
 * Static structure from Figma Arif-Tirunba `489:15253` (quad panels).
 * Service strip + green header: `AppSiteNavbar` in `SiteChrome`.
 * Category tiles use picsum seeds for placeholders.
 */

export interface FigmaCategoryTile {
  label: string;
  seed: string;
}

export interface FigmaQuadPanel {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  tiles: FigmaCategoryTile[];
}

export const SHOP_FIGMA_QUAD_PANELS: FigmaQuadPanel[] = [
  {
    id: "wireless",
    title: "Wireless tech",
    subtitle: "Audio, chargers, solar & smart accessories",
    cta: "View more",
    href: "/shop/section/wireless-tech",
    tiles: [
      { label: "Smarphones", seed: "wt-phone" },
      { label: "Tablets", seed: "wt-tab" },
      { label: "Watches", seed: "wt-watch" },
      { label: "Headphones", seed: "wt-head" },
    ],
  },
  {
    id: "smart-home",
    title: "Smart Home",
    subtitle: "Smart devices for your home",
    cta: "Discover more",
    href: "/shop/section/home-living",
    tiles: [
      { label: "Smart Speakers", seed: "sh-sp" },
      { label: "Smart Lights", seed: "sh-light" },
      { label: "Cameras", seed: "sh-cam" },
      { label: "Thermostats", seed: "sh-th" },
    ],
  },
  {
    id: "fitness",
    title: "Fitness Gear",
    subtitle: "Equipment for home workouts",
    cta: "Shop now",
    href: "/shop/section/fashion-traditional",
    tiles: [
      { label: "Yoga Mats", seed: "fg-yoga" },
      { label: "Dumbbells", seed: "fg-dumb" },
      { label: "Resistance Bands", seed: "fg-band" },
      { label: "Fitness Trackers", seed: "fg-track" },
    ],
  },
  {
    id: "gaming",
    title: "Gaming",
    subtitle: "Latest consoles and accessories",
    cta: "Explore deals",
    href: "/shop/section/wireless-tech",
    tiles: [
      { label: "Consoles", seed: "gm-con" },
      { label: "Controllers", seed: "gm-ctl" },
      { label: "VR Headsets", seed: "gm-vr" },
      { label: "Gaming Chairs", seed: "gm-chair" },
    ],
  },
];

export function categoryTilePhoto(seed: string) {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/400/280`;
}
