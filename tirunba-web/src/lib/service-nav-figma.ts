import type { CSSProperties } from "react";

/**
 * Figma `489:15613` — exact icon assets, tile fills, and tab widths (inactive row).
 * Icons exported from Figma MCP and stored under /public/assets/figma-service/.
 */

export type ServiceNavFigmaRow = {
  serviceId: string;
  /** Inactive tab width from Figma (px). */
  widthPx: number;
  iconSrc: string;
  /** 32×32 tile behind the 18×18 icon */
  tileStyle: CSSProperties;
};

const g = (stops: string) => ({ backgroundImage: `linear-gradient(180deg, ${stops})` }) satisfies CSSProperties;

export const SERVICE_NAV_FIGMA: ServiceNavFigmaRow[] = [
  {
    serviceId: "news",
    widthPx: 104.912,
    iconSrc: "/assets/figma-service/news.png",
    tileStyle: { backgroundColor: "#6b7f7f" },
  },
  {
    serviceId: "events",
    widthPx: 112.688,
    iconSrc: "/assets/figma-service/events.png",
    tileStyle: g(
      "rgb(2, 156, 20) 0%, rgb(34, 162, 20) 11.111%, rgb(51, 167, 19) 22.222%, rgb(65, 173, 19) 33.333%, rgb(77, 178, 18) 44.444%, rgb(88, 184, 17) 55.556%, rgb(99, 190, 16) 66.667%, rgb(109, 196, 14) 77.778%, rgb(119, 201, 12) 88.889%, rgb(129, 207, 10) 100%",
    ),
  },
  {
    serviceId: "shopping",
    widthPx: 124,
    iconSrc: "/assets/figma-service/shopping.png",
    tileStyle: g(
      "rgb(5, 150, 105) 0%, rgb(6, 154, 108) 11.111%, rgb(7, 158, 110) 22.222%, rgb(8, 162, 113) 33.333%, rgb(10, 165, 116) 44.444%, rgb(11, 169, 118) 55.556%, rgb(12, 173, 121) 66.667%, rgb(14, 177, 124) 77.778%, rgb(15, 181, 126) 88.889%, rgb(16, 185, 129) 100%",
    ),
  },
  {
    serviceId: "publications",
    widthPx: 152.75,
    iconSrc: "/assets/figma-service/publications.png",
    tileStyle: g(
      "rgb(23, 142, 185) 0%, rgb(21, 137, 179) 11.111%, rgb(20, 132, 172) 22.222%, rgb(18, 127, 166) 33.333%, rgb(17, 122, 160) 44.444%, rgb(15, 117, 153) 55.556%, rgb(14, 112, 147) 66.667%, rgb(12, 107, 141) 77.778%, rgb(11, 102, 135) 88.889%, rgb(9, 97, 129) 100%",
    ),
  },
  {
    serviceId: "movies",
    widthPx: 118,
    iconSrc: "/assets/nav-icons/movies.svg",
    tileStyle: g(
      "rgb(91, 33, 182) 0%, rgb(88, 28, 175) 14.286%, rgb(84, 23, 167) 28.571%, rgb(79, 18, 159) 42.857%, rgb(74, 13, 151) 57.143%, rgb(69, 10, 144) 71.429%, rgb(64, 7, 136) 85.714%, rgb(59, 5, 128) 100%",
    ),
  },
  {
    serviceId: "jobs",
    widthPx: 100.763,
    iconSrc: "/assets/figma-service/jobs.png",
    tileStyle: g(
      "rgb(6, 95, 70) 0%, rgb(7, 107, 78) 7.1429%, rgb(8, 120, 86) 14.286%, rgb(10, 132, 95) 21.429%, rgb(11, 145, 103) 28.571%, rgb(13, 158, 112) 35.714%, rgb(14, 172, 120) 42.857%, rgb(16, 185, 129) 50%, rgb(39, 191, 137) 57.143%, rgb(55, 198, 144) 64.286%, rgb(68, 205, 152) 71.429%, rgb(79, 211, 160) 78.571%, rgb(90, 218, 167) 85.714%, rgb(100, 224, 175) 92.857%, rgb(110, 231, 183) 100%",
    ),
  },
  {
    serviceId: "blogs",
    widthPx: 105.363,
    iconSrc: "/assets/figma-service/blogs.png",
    tileStyle: g(
      "rgb(179, 179, 179) 0%, rgb(167, 167, 167) 11.111%, rgb(154, 154, 154) 22.222%, rgb(142, 142, 142) 33.333%, rgb(130, 130, 130) 44.444%, rgb(119, 119, 119) 55.556%, rgb(107, 107, 107) 66.667%, rgb(96, 96, 96) 77.778%, rgb(85, 85, 85) 88.889%, rgb(74, 74, 74) 100%",
    ),
  },
  {
    serviceId: "podcasts",
    widthPx: 131.813,
    iconSrc: "/assets/figma-service/podcasts.png",
    tileStyle: g(
      "rgb(30, 127, 197) 0%, rgb(28, 127, 194) 12.5%, rgb(25, 128, 192) 25%, rgb(23, 128, 189) 37.5%, rgb(20, 129, 187) 50%, rgb(17, 129, 184) 62.5%, rgb(13, 129, 181) 75%, rgb(9, 130, 179) 87.5%, rgb(5, 130, 176) 100%",
    ),
  },
  {
    serviceId: "music",
    widthPx: 107.875,
    iconSrc: "/assets/figma-service/music.png",
    tileStyle: g(
      "rgb(45, 106, 45) 0%, rgb(41, 102, 41) 11.111%, rgb(38, 99, 38) 22.222%, rgb(34, 95, 34) 33.333%, rgb(31, 92, 30) 44.444%, rgb(27, 88, 27) 55.556%, rgb(23, 84, 23) 66.667%, rgb(19, 81, 19) 77.778%, rgb(15, 77, 15) 88.889%, rgb(10, 74, 10) 100%",
    ),
  },
  {
    serviceId: "tour",
    widthPx: 158.387,
    iconSrc: "/assets/figma-service/tour-travel.png",
    tileStyle: g(
      "rgb(63, 168, 190) 0%, rgb(55, 152, 173) 11.111%, rgb(47, 137, 156) 22.222%, rgb(40, 122, 139) 33.333%, rgb(32, 107, 123) 44.444%, rgb(25, 93, 107) 55.556%, rgb(18, 78, 92) 66.667%, rgb(11, 65, 77) 77.778%, rgb(5, 52, 62) 88.889%, rgb(1, 39, 48) 100%",
    ),
  },
  {
    serviceId: "discover",
    widthPx: 127.475,
    iconSrc: "/assets/figma-service/discover.png",
    tileStyle: g(
      "rgb(5, 130, 176) 0%, rgb(5, 134, 181) 11.111%, rgb(5, 137, 186) 22.222%, rgb(6, 141, 190) 33.333%, rgb(6, 144, 195) 44.444%, rgb(6, 148, 200) 55.556%, rgb(6, 152, 205) 66.667%, rgb(7, 156, 210) 77.778%, rgb(7, 159, 215) 88.889%, rgb(7, 163, 220) 100%",
    ),
  },
];

export const FIGMA_CART_ICON_SRC = "/assets/figma-service/cart-plus.png";
