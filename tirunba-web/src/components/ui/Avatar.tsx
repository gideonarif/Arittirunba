/**
 * Avatar component — Arif Design System
 *
 * Sizes (matches Figma spec):
 *   xs  — 16 px  container / 14 px image  — "Tables or lists"
 *   sm  — 24 px  container / 18 px image  — "UI elements / comments / inline text"
 *   md  — 32 px  container / 24 px image  — "Navbars and user lists"
 *   lg  — 40 px  container / 32 px image  — "Profile previews in cards"
 *   xl  — 48 px  container / 40 px image  — "Main navigation bar (circle)"
 *   xl  — 48 px  container / 40 px image  — "Main navigation bar (square)"
 *
 * Shapes: "circle" | "square"
 */

import Image from "next/image";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";
export type AvatarShape = "circle" | "square";

interface AvatarProps {
  src: string;
  alt?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
  className?: string;
}

const sizeMap: Record<AvatarSize, { container: number; image: number }> = {
  xs: { container: 16, image: 14 },
  sm: { container: 24, image: 18 },
  md: { container: 32, image: 24 },
  lg: { container: 40, image: 32 },
  xl: { container: 48, image: 40 },
};

/**
 * Avatar — renders a user profile image at a given size and shape.
 */
export default function Avatar({
  src,
  alt = "avatar",
  size = "md",
  shape = "circle",
  className = "",
}: AvatarProps) {
  const { container, image } = sizeMap[size];
  const radiusClass = shape === "square" ? "rounded-[2px]" : "rounded-full";

  return (
    <div
      className={`relative shrink-0 flex items-center justify-center ${className}`}
      style={{ width: container, height: container }}
    >
      <Image
        src={src}
        alt={alt}
        width={image}
        height={image}
        className={`object-cover ${radiusClass}`}
        style={{ width: image, height: image }}
      />
    </div>
  );
}
