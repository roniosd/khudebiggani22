/* eslint-disable @next/next/no-img-element */

type BlobProps = {
  src: string;
  width: number;
  height: number;
  /** Centre point in artboard px (see components/ui/Artboard.tsx). */
  x: number;
  y: number;
  /** Rotation in degrees, as set on the Figma layer. */
  rotate?: number;
  /** Gentle bobbing animation. */
  float?: boolean;
  /** Stagger the float so neighbouring blobs don't move in lockstep. */
  delay?: number;
  className?: string;
};

/**
 * Decorative paint-stroke "blob" used around section headings.
 * Positioned by its centre so rotated Figma layers line up exactly.
 */
export function Blob({ src, width, height, x, y, rotate = 0, float = true, delay = 0, className = "" }: BlobProps) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute ${className}`}
      style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}
    >
      <span
        className={`block ${float ? "animate-float" : ""}`}
        style={delay ? { animationDelay: `${delay}ms` } : undefined}
      >
        <img
          src={src}
          alt=""
          width={width}
          height={height}
          className="block max-w-none"
          style={rotate ? { rotate: `${rotate}deg` } : undefined}
        />
      </span>
    </span>
  );
}
