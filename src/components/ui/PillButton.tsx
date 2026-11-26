/* eslint-disable @next/next/no-img-element */
import type { ComponentPropsWithoutRef } from "react";

type PillButtonProps = ComponentPropsWithoutRef<"a"> & {
  /** Arrow icon after the label (16px small arrow by default). */
  icon?: "small" | "large" | "none";
};

/**
 * Orange rounded "Link → Button" from the design (h-40, 24px radius).
 * Hover: lifts slightly and nudges the arrow right.
 */
export function PillButton({ children, icon = "small", className = "", ...rest }: PillButtonProps) {
  return (
    <a
      {...rest}
      className={`group inline-flex h-10 items-center gap-3 rounded-[24px] bg-brand-orange px-[30px] text-[16px] leading-6 font-medium text-white transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(247,110,72,0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange active:translate-y-0 ${className}`}
    >
      {children}
      {icon === "small" && (
        <img
          src="/images/icons/arrow-small.svg"
          alt=""
          width={16}
          height={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </a>
  );
}
