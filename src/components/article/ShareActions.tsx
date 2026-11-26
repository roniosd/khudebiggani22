"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";

const iconButton =
  "flex size-10 items-center justify-center rounded-full transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:bg-tint-blue";

/** "বন্ধুদের জানাও" — native share sheet where available, plus copy-link. */
export function ShareActions({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — nothing to do */
    }
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url: window.location.href });
      } catch {
        /* user dismissed the sheet */
      }
    } else {
      copy();
    }
  };

  return (
    <div className="flex items-center gap-1">
      <p className="mr-2 text-[18px] text-copy sm:text-[20px]" aria-live="polite">
        {copied ? "লিংক কপি হয়েছে ✓" : "বন্ধুদের জানাও"}
      </p>
      <button type="button" onClick={share} aria-label="শেয়ার করো" className={iconButton}>
        <img src="/images/article/share.svg" alt="" width={24} height={24} />
      </button>
      <button type="button" onClick={copy} aria-label="লিংক কপি করো" className={iconButton}>
        <img src="/images/article/link.svg" alt="" width={24} height={24} />
      </button>
    </div>
  );
}
