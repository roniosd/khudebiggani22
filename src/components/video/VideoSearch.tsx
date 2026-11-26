"use client";
/* eslint-disable @next/next/no-img-element */

import { useVideoLab } from "./VideoLabProvider";

/** Figma "Search videos" (154:50) — filters the "সব ভিডিও" grid as you type. */
export function VideoSearch() {
  const { query, setQuery } = useVideoLab();

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        document.getElementById("all-videos")?.scrollIntoView({ behavior: "smooth" });
      }}
      className="flex h-16 w-full items-center rounded-full bg-white pr-2 pl-[26px] transition-shadow duration-300 focus-within:shadow-[0_0_0_4px_rgba(249,211,12,0.6)] lg:w-[440px]"
    >
      <label htmlFor="video-search" className="sr-only">
        ভিডিও খুঁজে নাও
      </label>
      <input
        id="video-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="ভিডিও খুঁজে নাও..."
        className="min-w-0 flex-1 bg-transparent text-[20px] text-heading outline-none placeholder:text-subtle sm:text-[22px] [&::-webkit-search-cancel-button]:hidden"
      />
      <button
        type="submit"
        aria-label="খুঁজুন"
        className="flex size-12 shrink-0 items-center justify-center rounded-full transition-colors duration-300 hover:bg-tint-blue"
      >
        <img src="/images/video-lab/search.svg" alt="" width={24} height={24} />
      </button>
    </form>
  );
}
