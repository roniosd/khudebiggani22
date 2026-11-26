"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { albumFilters, albums } from "@/data/scienceClub";

/** Figma "Club albums" (162:5) — filter pills + album cards. */
export function AlbumGallery() {
  const [filter, setFilter] = useState<(typeof albumFilters)[number]>("সব অ্যালবাম");
  const list = filter === "সব অ্যালবাম" ? albums : albums.filter((a) => a.category === filter);

  return (
    <>
      <div role="group" aria-label="অ্যালবামের ধরন" className="mt-3.5 flex flex-wrap gap-3">
        {albumFilters.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={`h-[42px] rounded-full px-8 text-[18px] leading-[1.5] transition-all duration-300 ease-out-soft sm:text-[19px] ${
                active
                  ? "bg-brand-deep font-semibold text-white"
                  : "bg-white text-copy hover:-translate-y-0.5 hover:text-brand-navy hover:shadow-[0_8px_20px_-12px_rgba(16,44,131,0.6)]"
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      <ul key={filter} className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {list.map((album, i) => (
          <li key={album.title} className="animate-fade-in" style={{ animationDelay: `${i * 80}ms` }}>
            <a
              href={album.href}
              className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-white transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-24px_rgba(16,24,65,0.35)]"
            >
              <span className="relative block h-[300px] overflow-hidden">
                <img
                  src={album.cover}
                  alt=""
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                />
              </span>
              <span className="flex flex-col px-6 pt-5 pb-[22px] leading-[1.5]">
                <span className="text-[18px] font-medium text-brand-blue">{album.category}</span>
                <span className="mt-2.5 text-[24px] font-semibold text-heading lg:text-[28px]">{album.title}</span>
                <span className="mt-[17px] flex items-center gap-2 text-[20px] font-semibold text-brand-blue lg:text-[21px]">
                  অ্যালবাম দেখো
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
