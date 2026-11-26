/* eslint-disable @next/next/no-img-element */
import { Artboard } from "@/components/ui/Artboard";
import { Blob } from "@/components/ui/Blob";
import { HeroCarousel } from "./HeroCarousel";

/**
 * Figma: "Group 7" (space background in a pill+ellipse union mask),
 * "Group 14" (headline + blobs) and "Group 13" (featured cards).
 */
export function Hero() {
  return (
    <section id="top" className="relative h-[1000px] overflow-x-clip">
      {/*
        Background: space photo clipped by the pill+ellipse union shape, then a 62% navy tint.
        The shape is 2299px wide at the 1920px design width (119.74vw). On wider screens it
        grows with the viewport so its side edges never come into view; height stays 954px
        so the curve keeps its place under the cards. The photo scales uniformly (cover).
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[-40px] left-1/2 h-[954px] -translate-x-1/2"
        style={{ width: "max(2299px, 119.74vw)" }}
      >
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            maskImage: "url(/images/hero/mask.svg)",
            WebkitMaskImage: "url(/images/hero/mask.svg)",
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
        >
          <img
            src="/images/hero/space-bg.png"
            alt=""
            className="absolute left-0 aspect-[3/2] w-full max-w-none object-cover"
            style={{ top: "min(-289px, -15.05vw)" }}
          />
        </div>
        <img
          src="/images/hero/union.svg"
          alt=""
          width={2299}
          height={954}
          className="absolute inset-0 size-full max-w-none"
        />
      </div>

      <Artboard>
        <Blob src="/images/deco/hero-blob-green.svg" width={48.8979} height={48.8972} x={878.4} y={243.8} rotate={26.41} />
        <Blob src="/images/deco/hero-blob-orange.svg" width={48.8979} height={48.8972} x={586.5} y={352.8} delay={800} />
        <Blob src="/images/deco/hero-blob-blue.svg" width={48.8972} height={48.8979} x={1337.5} y={341.2} rotate={75} delay={1600} />
      </Artboard>

      <div className="relative px-4 pt-[252.37px]">
        <h1 className="animate-fade-in text-center text-[30px] leading-[1.35] font-medium text-white sm:text-[40px] xl:text-[53px]">
          কৌতূহলী মনদের জন্য বিজ্ঞানভিত্তিক শিক্ষা,
          <br />
          আবিষ্কার ও এক্সপেরিমেন্ট প্ল্যাটফর্ম
        </h1>
      </div>

      <div className="absolute inset-x-0 top-[483px] px-4 [animation-delay:150ms] animate-fade-in">
        <HeroCarousel />
      </div>
    </section>
  );
}
