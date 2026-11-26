"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";

const KEY = "kb:saved-articles";

function readSaved(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

/** "পরে পড়ব" — remembers the article in localStorage (no account system yet). */
export function SaveButton({ slug }: { slug: string }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Sync from localStorage after hydration (server render is always "not saved").
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSaved(readSaved().includes(slug));
  }, [slug]);

  const toggle = () => {
    const list = readSaved().filter((s) => s !== slug);
    if (!saved) list.push(slug);
    localStorage.setItem(KEY, JSON.stringify(list));
    setSaved(!saved);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={saved}
      className={`group flex items-center gap-2.5 rounded-full py-1.5 text-[18px] text-white transition-all duration-300 ease-out-soft hover:text-brand-yellow ${
        saved ? "bg-white/12 px-3.5" : ""
      }`}
    >
      <img
        src="/images/article/bookmark.svg"
        alt=""
        width={21}
        height={21}
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-active:scale-90"
      />
      {saved ? "সংরক্ষিত ✓" : "পরে পড়ব"}
    </button>
  );
}
