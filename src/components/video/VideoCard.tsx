"use client";
/* eslint-disable @next/next/no-img-element */

import type { Video } from "@/data/videos";
import { useVideoLab } from "./VideoLabProvider";

const durationClass = "absolute rounded-[6px] bg-heading px-2 text-[18px] leading-[1.4] text-white";

/** Figma "Featured videos" card (154:71) — 708×492, 350px thumbnail. */
export function FeaturedVideoCard({ video }: { video: Video }) {
  const { play } = useVideoLab();
  return (
    <button
      type="button"
      onClick={() => play(video)}
      aria-label={`ভিডিও চালাও: ${video.title}`}
      className="group flex h-full w-full flex-col overflow-hidden rounded-[16px] text-left transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-24px_rgba(16,24,65,0.35)]"
      style={{ backgroundColor: video.tint }}
    >
      <span className="relative block h-[240px] w-full shrink-0 overflow-hidden sm:h-[350px]">
        <img
          src={video.thumbnail}
          alt=""
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
        />
        <span className="absolute top-6 left-6 min-w-[148px] rounded-full bg-brand-yellow px-3 py-1 text-center text-[18px] leading-[1.4] font-medium text-heading">
          {video.label}
        </span>
        <PlayBadge size="lg" />
        <span className={`${durationClass} right-6 bottom-6 py-[5px]`}>{video.duration}</span>
      </span>
      <span className="flex flex-col gap-2 px-6 pt-5 pb-3">
        <span className="text-[24px] leading-[1.4] font-semibold text-heading sm:text-[30px]">{video.title}</span>
        <span className="text-[19px] leading-[1.4] text-copy sm:text-[21px]">{video.description}</span>
        <span className="text-[17px] leading-[1.4] whitespace-pre-wrap text-subtle sm:text-[18px]">
          {`${video.author}  •  ভিডিও ল্যাব`}
        </span>
      </span>
    </button>
  );
}

/** Figma "All videos" card (154:99) — 464×416, 261px thumbnail. */
export function VideoCard({ video }: { video: Video }) {
  const { play } = useVideoLab();
  return (
    <button
      type="button"
      onClick={() => play(video)}
      aria-label={`ভিডিও চালাও: ${video.title}`}
      className="group flex h-full w-full flex-col overflow-hidden rounded-[14px] text-left transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-24px_rgba(16,24,65,0.35)]"
      style={{ backgroundColor: video.tint }}
    >
      <span className="relative block h-[261px] w-full shrink-0 overflow-hidden">
        <img
          src={video.thumbnail}
          alt=""
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
        />
        <PlayBadge size="sm" />
        <span className={`${durationClass} right-5 bottom-[18px] rounded-[5px] py-1`}>{video.duration}</span>
      </span>
      <span className="flex flex-1 flex-col gap-2 px-5 pt-[17px] pb-4">
        <span className="text-[18px] leading-[1.4] font-medium text-brand-blue">{video.label}</span>
        <span className="text-[24px] leading-[1.4] font-semibold text-heading lg:text-[27px]">{video.title}</span>
        <span className="text-[19px] leading-[1.4] text-copy lg:text-[20px]">{video.description}</span>
        <span className="text-[16px] leading-[1.4] text-subtle">{video.author}</span>
      </span>
    </button>
  );
}

function PlayBadge({ size }: { size: "sm" | "lg" }) {
  const lg = size === "lg";
  return (
    <span
      className={`absolute top-1/2 left-1/2 flex -translate-1/2 items-center justify-center rounded-full bg-brand-orange transition-all duration-300 ease-out-soft group-hover:scale-110 group-hover:shadow-[0_0_0_10px_rgba(247,110,72,0.3)] ${
        lg ? "size-[72px]" : "size-12"
      }`}
    >
      <img
        src={lg ? "/images/video-lab/play-28.svg" : "/images/video-lab/play-20.svg"}
        alt=""
        width={lg ? 28 : 20}
        height={lg ? 28 : 20}
      />
    </span>
  );
}
