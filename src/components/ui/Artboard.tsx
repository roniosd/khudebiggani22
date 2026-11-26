import type { ReactNode } from "react";

type ArtboardProps = {
  children: ReactNode;
  className?: string;
};

/**
 * A 1920px-wide, horizontally centred, non-interactive layer.
 *
 * The Figma page is a 1920px artboard with a 1440px content column
 * (x = 240 → 1680). Decorations are placed inside this layer using the
 * raw artboard x/y from Figma, so they stay aligned with the centred
 * content column at any viewport width (the overflow is clipped by
 * the parent section).
 */
export function Artboard({ children, className = "" }: ArtboardProps) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 left-1/2 w-[1920px] -translate-x-1/2 ${className}`}
    >
      {children}
    </div>
  );
}
