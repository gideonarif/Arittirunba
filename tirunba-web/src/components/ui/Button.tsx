/**

 * Button component — Arif Design System

 *

 * Variants & specs (Figma node-id=147-688):

 *

 * PRIMARY

 *   default  — bg #50ac40, white text, px-16 py-8, rounded-8, Poppins Regular 16px

 *   hover    — bg #50ac40, E1 shadow (0 2px 4px rgba(27,28,29,0.04))

 *   disabled — bg #50ac40 opacity-50

 *   w/ icon  — gap-10, px-20 py-10; hover: E3 shadow (0 16px 40px -8px rgba(88,92,95,0.16))

 *

 * SECONDARY

 *   default  — white bg, #f2f2f2 border, dark text #012730, px-20 py-10

 *   hover    — white bg, #50ac40 border, E1 shadow

 *   disabled — white bg, #f2f2f2 border, #cbcbcb text

 *   w/ icon  — same padding, gap-10

 *

 * TEXT

 *   default  — transparent bg, #50ac40 text, Poppins SemiBold 14px / lh-18

 *   w/ icon  — icon 16px + gap-10

 *

 * All buttons (default size): h-48px, rounded-8px

 *
 *
 * COMPACT (`size="compact"`): h-36px, 14px type — for nav rails / dense toolbars (design system).
 *
 *
 * When `href` is set, renders Next.js `Link` with the same visual classes (navigation CTAs).

 */



import Link from "next/link";

import { type ButtonHTMLAttributes, type ReactNode } from "react";



/* ── Icon assets from the Figma MCP server ──────────────────────────────── */

export const BUTTON_ICONS = {

  primaryWhite:  "http://localhost:3845/assets/e127a33d6cee962d76fbc30a17980607a5a797a1.svg",

  secondaryDark: "http://localhost:3845/assets/58bf3d2950506d663e8e8a26a5a09fadbf224130.svg",

  textGreen:     "http://localhost:3845/assets/0f686e7809fda909d325f3551346ababdc304258.svg",

  disabledGray:  "http://localhost:3845/assets/1619a04227366a16b33e75c169cb6eeaab9e6696.svg",

};



export type ButtonVariant = "primary" | "secondary" | "text";

export type ButtonSize = "default" | "compact";



interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {

  variant?: ButtonVariant;

  /** Dense 36px height + 14px label — use in top nav / tight toolbars */

  size?: ButtonSize;

  /** URL string or ReactNode for a custom icon element */

  icon?: string | ReactNode;

  children?: ReactNode;

  /** If set, renders as a Next.js Link with the same styles as the button variant */

  href?: string;

}



function classNamesForVariant(

  variant: ButtonVariant,

  disabled: boolean,

  hasIcon: boolean,

  size: ButtonSize,

  className: string,

): string {

  const compact = size === "compact";

  const frame = compact

    ? "h-9 rounded-[8px] font-normal text-[14px] leading-none whitespace-nowrap"

    : "h-[48px] rounded-[8px] font-normal text-[16px] leading-none whitespace-nowrap";

  const frameTextVariant = compact

    ? "h-9 rounded-[8px] text-[14px] font-semibold leading-[18px] whitespace-nowrap"

    : "h-[48px] rounded-[8px] text-[14px] font-semibold leading-[18px] whitespace-nowrap";

  const base = [

    "inline-flex items-center justify-center",

    variant === "text" ? frameTextVariant : frame,

    "select-none transition-all duration-150",

    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#50ac40]",

    compact

      ? hasIcon

        ? "gap-2 px-3"

        : ""

      : hasIcon

        ? "gap-[10px] px-[20px] py-[10px]"

        : "",

    className,

  ]

    .filter(Boolean)

    .join(" ");



  if (variant === "primary") {

    const variantCls = disabled

      ? compact

        ? "bg-[#50ac40] opacity-50 cursor-not-allowed px-3 py-1.5 text-white"

        : "bg-[#50ac40] opacity-50 cursor-not-allowed px-[16px] py-[8px] text-white"

      : hasIcon

        ? "bg-[#50ac40] text-white cursor-pointer hover:shadow-[0px_16px_40px_-8px_rgba(88,92,95,0.16)] active:brightness-95"

        : compact

          ? "bg-[#50ac40] text-white cursor-pointer px-3 py-1.5 hover:shadow-[0px_2px_4px_0px_rgba(27,28,29,0.04)] active:brightness-95"

          : "bg-[#50ac40] text-white cursor-pointer px-[16px] py-[8px] hover:shadow-[0px_2px_4px_0px_rgba(27,28,29,0.04)] active:brightness-95";

    return `${base} ${variantCls}`;

  }



  if (variant === "secondary") {

    const variantCls = disabled

      ? compact

        ? "bg-white border border-[#e7e7e7] text-[#cbcbcb] cursor-not-allowed px-3 py-1.5"

        : "bg-white border border-[#e7e7e7] text-[#cbcbcb] cursor-not-allowed px-[20px] py-[10px]"

      : hasIcon

        ? "bg-white border border-[#e7e7e7] text-[#012730] cursor-pointer hover:border-[#50ac40] hover:shadow-[0px_2px_4px_0px_rgba(27,28,29,0.04)] active:brightness-95"

        : compact

          ? "bg-white border border-[#e7e7e7] text-[#012730] cursor-pointer px-3 py-1.5 hover:border-[#50ac40] hover:shadow-[0px_2px_4px_0px_rgba(27,28,29,0.04)] active:brightness-95"

          : "bg-white border border-[#e7e7e7] text-[#012730] cursor-pointer px-[20px] py-[10px] hover:border-[#50ac40] hover:shadow-[0px_2px_4px_0px_rgba(27,28,29,0.04)] active:brightness-95";

    return `${base} ${variantCls}`;

  }



  const textCls = disabled

    ? compact

      ? "bg-transparent text-[#acaead] cursor-not-allowed px-2.5 py-1"

      : "bg-transparent text-[#acaead] cursor-not-allowed px-[16px] py-[8px]"

    : hasIcon

      ? compact

        ? "bg-transparent text-[#50ac40] cursor-pointer px-2.5 py-1 hover:underline active:opacity-75"

        : "bg-transparent text-[#50ac40] cursor-pointer px-[16px] py-[8px] hover:underline active:opacity-75"

      : compact

        ? "bg-transparent text-[#50ac40] cursor-pointer px-2.5 py-1 hover:underline active:opacity-75"

        : "bg-transparent text-[#50ac40] cursor-pointer px-[16px] py-[8px] hover:underline active:opacity-75";

  return `${base} ${textCls}`;

}



export default function Button({

  variant = "primary",

  size = "default",

  icon,

  children,

  disabled = false,

  className = "",

  href,

  type = "button",

  ...rest

}: ButtonProps) {

  const hasIcon = !!icon;

  const iconImgClass = size === "compact" ? "block size-3.5 shrink-0" : "block size-4 shrink-0";



  const iconEl =

    typeof icon === "string" ? (

      // eslint-disable-next-line @next/next/no-img-element

      <img

        src={icon}

        alt=""

        aria-hidden="true"

        className={iconImgClass}

      />

    ) : (

      icon

    );



  const combined = classNamesForVariant(variant, disabled, hasIcon, size, className);

  const inner = (

    <>

      {iconEl}

      {children ? <span>{children}</span> : null}

    </>

  );



  if (href) {

    return (

      <Link

        href={href}

        className={disabled ? `${combined} pointer-events-none opacity-50` : combined}

        aria-disabled={disabled || undefined}

        tabIndex={disabled ? -1 : undefined}

        onClick={disabled ? (e) => e.preventDefault() : undefined}

      >

        {inner}

      </Link>

    );

  }



  return (

    <button type={type} disabled={disabled} className={combined} {...rest}>

      {inner}

    </button>

  );

}


