"use client";

import { useMemo, useState } from "react";
import { videoCategories, videos } from "@/data/videos";
import { useVideoLab } from "./VideoLabProvider";
import { VideoCard } from "./VideoCard";

const PAGE = 6;

/** Figma "Video categories" (152:4) — pill row that filters the grid below. */
export function VideoCategoryPills() {
  const { category, setCategory } = useVideoLab();

  return (
    <section className="bg-white px-4 py-7 min-[1480px]:px-0">
      <div
        role="group"
        aria-label="ভিডিওর বিষয়"
        className="mx-auto flex max-w-[1440px] gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {videoCategories.map((c) => {
          const active = c === category;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setCategory(c);
                document.getElementById("all-videos")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`h-14 shrink-0 rounded-full px-8 text-[20px] leading-[1.45] whitespace-nowrap transition-all duration-300 ease-out-soft sm:text-[22px] ${
                active
                  ? "bg-brand-deep font-semibold text-white shadow-[0_10px_24px_-12px_rgba(16,44,131,0.9)]"
                  : "bg-tint-sky text-copy hover:-translate-y-0.5 hover:bg-tint-blue hover:text-brand-navy"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>
    </section>
  );
}

/** Figma "All videos" (152:6) — sortable, searchable, filterable 3-column grid. */
export function VideoGrid() {
  const { query, category, setQuery, setCategory } = useVideoLab();
  const [newestFirst, setNewestFirst] = useState(true);
  const [limit, setLimit] = useState(PAGE);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return videos
      .filter((v) => category === "সব ভিডিও" || v.category === category)
      .filter((v) => !q || `${v.title} ${v.description} ${v.label}`.toLowerCase().includes(q))
      .sort((a, b) => (newestFirst ? -1 : 1) * a.published.localeCompare(b.published));
  }, [query, category, newestFirst]);

  // Featured videos are already shown above, so the default view starts with the rest.
  const ordered = useMemo(
    () => (query || category !== "সব ভিডিও" ? list : [...list.filter((v) => !v.featured), ...list.filter((v) => v.featured)]),
    [list, query, category],
  );
  const shown = ordered.slice(0, limit);

  return (
    <section id="all-videos" className="scroll-mt-[110px] bg-white px-4 pt-12 pb-12 min-[1480px]:px-0">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="text-[30px] leading-[1.4] font-semibold text-heading sm:text-[40px]">
              {category === "সব ভিডিও" ? "সব ভিডিও" : category}
            </h2>
            <p className="mt-1 text-[19px] leading-[1.4] text-copy sm:text-[22px]">
              ছোট ছোট প্রশ্ন, দারুণ সব উত্তর। বেছে নাও তোমার পছন্দের ভিডিও।
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNewestFirst((v) => !v)}
            aria-label={newestFirst ? "পুরোনো ভিডিও আগে দেখাও" : "সর্বশেষ ভিডিও আগে দেখাও"}
            className="flex h-[54px] sm:mb-[21px] w-[224px] items-center justify-center gap-2 rounded-full bg-tint-sky text-[20px] font-medium text-brand-deep transition-colors duration-300 hover:bg-tint-blue"
          >
            {newestFirst ? "সর্বশেষ ভিডিও" : "পুরোনো ভিডিও"}
            <span className={`transition-transform duration-300 ${newestFirst ? "" : "rotate-180"}`}>↓</span>
          </button>
        </div>

        {shown.length > 0 ? (
          <ul key={`${category}|${query}|${newestFirst}`} className="mt-[38px] grid gap-x-6 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
            {shown.map((video, i) => (
              <li key={video.id} className="animate-fade-in" style={{ animationDelay: `${(i % PAGE) * 60}ms` }}>
                <VideoCard video={video} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-[38px] flex flex-col items-center gap-4 rounded-[16px] bg-tint-sky px-6 py-16 text-center">
            <p className="text-[24px] font-semibold text-heading">কোনো ভিডিও পাওয়া যায়নি</p>
            <p className="text-[19px] text-copy">অন্য কোনো শব্দ দিয়ে খুঁজে দেখো।</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("সব ভিডিও");
              }}
              className="rounded-full bg-brand-deep px-6 py-2.5 text-[18px] font-medium text-white transition-transform duration-300 hover:-translate-y-0.5"
            >
              সব ভিডিও দেখাও
            </button>
          </div>
        )}

        {ordered.length > limit && (
          <div className="mt-[68px] flex justify-center">
            <button
              type="button"
              onClick={() => setLimit((l) => l + PAGE)}
              className="group flex h-[58px] w-[264px] items-center justify-center gap-2 rounded-full bg-brand-orange text-[22px] font-medium text-white transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(247,110,72,0.8)]"
            >
              আরও ভিডিও দেখো
              <span className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
