"use client";

import { useEffect, useRef } from "react";
import { youtubeId, type Video } from "@/data/videos";

/**
 * Modal YouTube player (native <dialog>: Esc, focus trap and inert background for free).
 * The iframe only exists while a video is open, so nothing loads from YouTube until a click,
 * and closing the dialog stops playback.
 */
export function VideoPlayerDialog({ video, onClose }: { video: Video | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (video && !dialog.open) dialog.showModal();
    if (!video && dialog.open) dialog.close();
  }, [video]);

  const id = video ? youtubeId(video.youtube) : null;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        // Click on the backdrop (the dialog element itself, outside the panel) closes it.
        if (e.target === e.currentTarget) onClose();
      }}
      aria-label={video?.title ?? "ভিডিও"}
      className="m-auto w-[min(1100px,calc(100vw-32px))] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-[rgba(7,20,60,0.82)] backdrop:backdrop-blur-sm open:animate-fade-in"
    >
      {video && (
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4 text-white">
            <div>
              <p className="text-[16px] text-brand-yellow sm:text-[18px]">
                {video.label} • {video.duration}
              </p>
              <p className="text-[22px] leading-[1.35] font-semibold sm:text-[30px]">{video.title}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="বন্ধ করো"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/12 text-[22px] transition-all duration-300 hover:rotate-90 hover:bg-brand-orange"
            >
              ✕
            </button>
          </div>

          <div className="relative aspect-video overflow-hidden rounded-[16px] bg-black shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
            {id ? (
              <iframe
                key={id}
                src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 size-full border-0"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-brand-deep px-6 text-center text-white">
                <p className="text-[24px] font-semibold sm:text-[30px]">ভিডিওটি শীঘ্রই আসছে!</p>
                <p className="text-[17px] text-[#c8d9ff] sm:text-[20px]">একটু অপেক্ষা করো, আমরা ভিডিওটি তৈরি করছি।</p>
              </div>
            )}
          </div>

          <p className="text-[17px] text-[#c8d9ff] sm:text-[20px]">{video.description}</p>
        </div>
      )}
    </dialog>
  );
}
