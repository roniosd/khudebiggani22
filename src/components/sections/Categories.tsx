/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { categories } from "@/data/content";
import { CategoryArt } from "@/components/ui/CategoryArt";
import { Artboard } from "@/components/ui/Artboard";
import { Blob } from "@/components/ui/Blob";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Figma: "Group 5" heading, "সব ক্যাটাগরি" button, six topic tiles and
 * the light-blue swoosh ("Vector 1") behind them.
 * Section origin = page y 1000.
 */
export function Categories() {
  return (
    <section id="categories" className="relative overflow-x-clip pb-[108px]">
      {/* Full-bleed swoosh: design size up to 1920px, then scales uniformly with the viewport. */}
      <img
        src="/images/deco/wave.svg"
        alt=""
        aria-hidden
        width={1920}
        height={152}
        className="pointer-events-none absolute top-[277px] left-1/2 h-auto max-w-none -translate-x-1/2"
        style={{ width: "max(1920px, 100vw)" }}
      />
      <Artboard>
        <Blob src="/images/deco/blob-orange.svg" width={48.8979} height={48.8972} x={1077.4} y={90.4} />
        <Blob src="/images/deco/blob-blue.svg" width={48.8972} height={48.8979} x={750.4} y={129.5} delay={1200} />
      </Artboard>

      <div className="relative mx-auto max-w-[1440px] px-4 pt-[98px] min-[1480px]:px-0">
        <Reveal>
          <h2 className="text-center text-[28px] leading-[1.35] font-bold text-ink sm:text-[35px] xl:translate-x-[25px]">
            তোমার পছন্দের জগৎ বেছে নাও
          </h2>
        </Reveal>
        {/* Kept outside <Reveal>: its `translate` would become the containing block. */}
        <div className="mt-6 flex justify-center xl:absolute xl:top-[102px] xl:right-4 xl:mt-0 min-[1480px]:right-0">
          <PillButton href="/categories">সব ক্যাটাগরি</PillButton>
        </div>
      </div>

      <ul className="relative mx-auto mt-[68px] grid max-w-[1567px] grid-cols-2 gap-y-10 px-4 sm:grid-cols-3 xl:grid-cols-[258fr_256fr_254.5fr_262fr_268.5fr_268fr] min-[1480px]:px-0">
        {categories.map((cat, i) => (
          <Reveal as="li" key={cat.title} delay={i * 80}>
            <Link href={`/categories/${cat.slug}`} className="group flex flex-col items-center gap-[38px] text-center">
              <span className="flex h-[214px] items-center justify-center transition-transform duration-500 ease-out-soft group-hover:-translate-y-3 group-hover:rotate-[-3deg]">
                <CategoryArt image={cat.image} />
              </span>
              <span className="text-[18px] leading-[1.35] font-semibold whitespace-nowrap text-body transition-colors duration-300 group-hover:text-brand-blue sm:text-[20px]">
                {cat.title}
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
