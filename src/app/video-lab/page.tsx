import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { VideoLabProvider } from "@/components/video/VideoLabProvider";
import { FeaturedVideos, Playlists, VideoLabIntro } from "@/components/video/VideoLabSections";
import { VideoCategoryPills, VideoGrid } from "@/components/video/VideoBrowser";

export const metadata: Metadata = {
  title: "ভিডিও ল্যাব — ক্ষুদে বিজ্ঞানী",
  description: "দেখো, ভাবো, আবিষ্কার করো! ছোট ছোট প্রশ্ন, দারুণ সব উত্তর।",
};

/** Figma: "Video Lab" (152:2). */
export default function VideoLabPage() {
  return (
    <>
      <SiteHeader />
      <VideoLabProvider>
        <main>
          <VideoLabIntro />
          <FeaturedVideos />
          <VideoCategoryPills />
          <VideoGrid />
          <Playlists />
        </main>
      </VideoLabProvider>
      <SiteFooter />
    </>
  );
}
