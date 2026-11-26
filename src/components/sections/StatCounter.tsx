"use client";

import { useEffect, useRef, useState } from "react";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/** 3000 → "৩,০০০" */
function toBangla(n: number) {
  return n
    .toLocaleString("en-US")
    .replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

type StatCounterProps = {
  value: number;
  /** Final text exactly as in the design, e.g. "৩,০০০+". */
  display: string;
  duration?: number;
};

/**
 * Counts up from 0 in Bangla numerals when scrolled into view, then
 * settles on the exact design string. Server render shows the final value.
 */
export function StatCounter({ value, display, duration = 1600 }: StatCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(display);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setText(t < 1 ? `${toBangla(Math.round(value * eased))}+` : display);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        setText(`${toBangla(0)}+`);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, display, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {text}
    </span>
  );
}
