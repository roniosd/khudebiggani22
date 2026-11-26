/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { playlists, videos } from "@/data/videos";
import { Reveal } from "@/components/ui/Reveal";
import { FeaturedVideoCard } from "./VideoCard";
import { VideoSearch } from "./VideoSearch";

/**
 * Figma "Video Lab introduction" (152:3) — 380px deep-navy band under the fixed nav.
 * Breadcrumb y143, title y190 (68px), tagline y292, search 440×64 at y281 on the right.
 */
export function VideoLabIntro() {
  return (
    <section id="top" className="bg-brand-deep px-4 pt-[132px] pb-10 sm:pt-[143px] sm:pb-[47px] min-[1480px]:px-0">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <nav aria-label="ব্রেডক্রাম্ব" className="text-[16px] leading-[1.45] text-[#c8d9ff] sm:text-[18px]">
            <Link href="/" className="transition-colors duration-300 hover:text-white">
              হোম
            </Link>
            <span aria-hidden className="mx-2.5">
              ›
            </span>
            <span aria-current="page">ভিডিও ল্যাব</span>
          </nav>
          <h1 className="mt-3 animate-fade-in text-[44px] leading-[1.45] font-semibold text-white sm:mt-[21px] sm:text-[68px]">
            ভিডিও ল্যাব
          </h1>
          <p className="text-[22px] leading-[1.45] font-medium text-white sm:text-[28px]">দেখো, ভাবো, আবিষ্কার করো!</p>
        </div>
        <div className="lg:-mb-3">
          <VideoSearch />
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <Reveal>
      <h2 className="text-[30px] leading-[1.4] font-semibold text-heading sm:text-[40px]">{title}</h2>
      <p className="mt-1 text-[19px] leading-[1.4] text-copy sm:text-[22px]">{subtitle}</p>
    </Reveal>
  );
}

/** Figma "Featured videos" (152:5) — two 708px cards on #f7fbff. */
export function FeaturedVideos() {
  const featured = videos.filter((v) => v.featured);
  return (
    <section className="bg-[#f7fbff] px-4 pt-12 pb-[52px] min-[1480px]:px-0">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading title="এই সপ্তাহের ফিচার্ড ভিডিও" subtitle="কৌতূহল জাগানো দুটো গল্প দিয়ে শুরু করা যাক।" />
        <ul className="mt-[30px] grid gap-6 lg:grid-cols-2">
          {featured.map((video) => (
            <li key={video.id}>
              <FeaturedVideoCard video={video} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Figma "Playlists" (152:7) — three 464×396 playlist cards. */
export function Playlists() {
  return (
    <section className="bg-[#f7fbff] px-4 pt-12 pb-[69px] min-[1480px]:px-0">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <SectionHeading title="এক বিষয়, অনেক আবিষ্কার" subtitle="প্লেলিস্ট ধরে দেখো, ধাপে ধাপে জানো।" />
          <a
            href="#"
            className="group mt-[25px] flex items-center gap-2 text-[20px] leading-[1.4] font-medium text-brand-blue sm:text-[22px]"
          >
            সব প্লেলিস্ট দেখো
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>

        <ul className="mt-[45px] grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {playlists.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 100}>
              <a
                href={p.href}
                className="group flex h-full flex-col overflow-hidden rounded-[14px] transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-24px_rgba(16,24,65,0.35)]"
                style={{ backgroundColor: p.tint }}
              >
                <span className="relative block h-[230px] overflow-hidden">
                  <img
                    src={p.cover}
                    alt=""
                    className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex h-[52px] items-center gap-3.5 bg-brand-deep px-5 text-[20px] leading-[1.4] font-medium text-white">
                    <img src="/images/video-lab/playlist.svg" alt="" width={24} height={24} />
                    {p.count}
                  </span>
                </span>
                <span className="flex flex-1 flex-col px-6 pt-5 pb-4">
                  <span className="text-[25px] leading-[1.4] font-semibold text-heading lg:text-[29px]">{p.title}</span>
                  <span className="mt-2 text-[19px] leading-[1.4] text-copy lg:text-[21px]">{p.description}</span>
                  <span className="mt-auto flex items-center gap-2 pt-5 text-[20px] leading-[1.4] font-semibold text-brand-blue lg:text-[22px]">
                    প্লেলিস্ট দেখো
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
