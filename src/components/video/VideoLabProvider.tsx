"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import type { Video } from "@/data/videos";
import { VideoPlayerDialog } from "./VideoPlayerDialog";

type VideoLabState = {
  query: string;
  setQuery: (q: string) => void;
  category: string;
  setCategory: (c: string) => void;
  play: (video: Video) => void;
};

const VideoLabContext = createContext<VideoLabState | null>(null);

export function useVideoLab() {
  const ctx = useContext(VideoLabContext);
  if (!ctx) throw new Error("useVideoLab must be used inside <VideoLabProvider>");
  return ctx;
}

/**
 * Shared state for the Video Lab page: the intro search box, the category pills and the
 * grid all read the same query/category, and any card can open the YouTube player.
 * Server-rendered sections are passed through as children.
 */
export function VideoLabProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("সব ভিডিও");
  const [current, setCurrent] = useState<Video | null>(null);
  const close = useCallback(() => setCurrent(null), []);

  return (
    <VideoLabContext.Provider value={{ query, setQuery, category, setCategory, play: setCurrent }}>
      {children}
      <VideoPlayerDialog video={current} onClose={close} />
    </VideoLabContext.Provider>
  );
}
