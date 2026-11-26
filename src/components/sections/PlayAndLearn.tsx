/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { leaderboard, studyTopics } from "@/data/content";
import { StudyPanel } from "@/components/ui/StudyPanel";
import { Artboard } from "@/components/ui/Artboard";
import { Blob } from "@/components/ui/Blob";
import { Reveal } from "@/components/ui/Reveal";
import { QuizCard } from "./QuizCard";

function Leaderboard() {
  return (
    <div className="flex min-h-[400px] flex-col gap-[10px] rounded-[24px] bg-[rgba(22,22,129,0.74)] p-5 lg:min-w-0 lg:flex-[590_1_0%]">
      <div className="flex items-center justify-between gap-4 leading-[1.35] whitespace-nowrap text-white">
        <h3 className="text-[20px] font-semibold sm:text-[26px]">এই মাসের সেরা ক্ষুদে বিজ্ঞানী</h3>
        <Link href="/quiz-zone" className="group text-[17px] transition-colors hover:text-brand-yellow">
          সব দেখো <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </div>

      <ol className="flex flex-col gap-[10px]">
        {leaderboard.map((p, i) => (
          <Reveal as="li" key={p.rank} delay={150 + i * 120}>
            <div className="flex h-[94px] items-center gap-[13px] rounded-[16px] bg-white p-3 transition-all duration-300 ease-out-soft hover:translate-x-1.5 hover:shadow-[0_12px_24px_-14px_rgba(0,0,0,0.45)]">
              <span
                className="flex h-[38px] w-[34px] shrink-0 items-center justify-center rounded-[12px] text-[24px] leading-[1.35] font-bold text-white"
                style={{ backgroundColor: p.medal }}
              >
                {p.rank}
              </span>
              <span className="relative size-14 shrink-0 overflow-hidden rounded-[28px]">
                <img
                  src="/images/illustrations/sprite.png"
                  alt=""
                  className="absolute max-w-none object-cover"
                  style={{ width: p.art.w, height: p.art.h, left: p.art.x, top: p.art.y }}
                />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-[3px] leading-[1.35]">
                <span className="truncate text-[18px] font-semibold text-ink">{p.name}</span>
                <span className="truncate text-[14px] text-muted">{p.school}</span>
              </span>
              <span className="flex shrink-0 flex-col items-end gap-[5px]">
                <span className="text-[21px] leading-[1.35] font-bold text-brand-blue">{p.xp}</span>
                <span className="rounded-[7px] bg-[#e0c8ff] px-[7px] py-[3px] text-[14px] leading-[1.35] font-bold text-[#7119e8]">
                  {p.badge}
                </span>
              </span>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

function VideoFeature() {
  return (
    <div
      id="video"
      className="group relative h-[420px] overflow-hidden rounded-[32px] sm:h-[714px] xl:ml-[48px] xl:w-[1320px]"
    >
      <img
        src="/images/video/cover.png"
        alt=""
        className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-105"
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(102,102,102,0.45) 57.151%, rgba(0,0,0,0.45) 100%), linear-gradient(90deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.2) 100%)",
        }}
      />
      <button
        type="button"
        aria-label="ভিডিও চালাও"
        className="absolute top-1/2 left-1/2 flex size-[45px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[6px] bg-white/10 backdrop-blur-[10px] transition-transform duration-300 hover:scale-125 sm:top-[333.56px] sm:left-[637px] sm:translate-x-0 sm:translate-y-0"
      >
        <span className="absolute inset-0 rounded-[6px] border border-white/60 group-hover:animate-[pulse-ring_1.4s_ease-out_infinite]" />
        <img src="/images/icons/play.svg" alt="" width={19.98} height={21.8829} />
      </button>
      <p className="absolute bottom-[35px] left-6 text-[28px] leading-[51px] font-medium tracking-[-2px] text-white transition-transform duration-500 ease-out-soft group-hover:-translate-y-1 sm:bottom-[35.4px] sm:left-[50px] sm:text-[42px]">
        স্বাস্থ্যসম্মত ও পরিচ্ছন্ন পরিবেশ
      </p>
    </div>
  );
}

/**
 * Figma: "Background wrapper" (71:2764) — the blue cloud-topped sky
 * section with the quiz + leaderboard, the study topics panel and the
 * video feature. Section origin = page y 3214, height 2768.
 */
export function PlayAndLearn() {
  return (
    <section id="quiz" className="relative overflow-hidden pb-[152.56px] xl:min-h-[2768px]">
      {/*
        Sky: the SVG's solid body is exactly 1920px wide (sky x 1168→3088). Above 1920px the
        whole illustration scales uniformly with the viewport (s = 100vw / 1920) around the
        page centre, so the blue always reaches both edges and the clouds keep their shape.
        Below 1920px it stays at design size and is cropped symmetrically.
          width  = 4314.07 · s → max(4314.07px, 224.691vw)
          left   = 50% − 2128 · s (2128 = body centre in sky coords)
          top    = −125.33 · s
      */}
      <img
        src="/images/deco/sky.svg"
        alt=""
        aria-hidden
        width={4314.07}
        height={11335.1}
        className="pointer-events-none absolute h-auto max-w-none"
        style={{
          width: "max(4314.07px, 224.691vw)",
          left: "calc(50% - max(2128px, 110.833vw))",
          top: "min(-125.33px, -6.5276vw)",
        }}
      />

      {/*
        Edge decorations: at ≤1920px they sit at their artboard spots; on wider screens they
        stay pinned to the viewport edge instead of floating inside it.
        offset = min(designOffset, 50% − 960px + designOffset)
      */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img
          src="/images/deco/cloud-right.svg"
          alt=""
          width={290.667}
          height={109.333}
          className="absolute top-[1700.6px] max-w-none animate-float-slow"
          style={{ right: "min(-104.67px, calc(50% - 1064.67px))" }}
        />
        <img
          src="/images/deco/loop.svg"
          alt=""
          width={177}
          height={216}
          className="absolute top-[256px] max-w-none opacity-56"
          style={{ left: "min(-53px, calc(50% - 1013px))" }}
        />
        <img
          src="/images/deco/spiral.svg"
          alt=""
          width={257.03}
          height={205.261}
          className="absolute top-[668.66px] max-w-none animate-float-slow"
          style={{ right: "min(-17.03px, calc(50% - 977.03px))" }}
        />
      </div>

      <Artboard>

        <Blob src="/images/deco/sky-blob-yellow.svg" width={103} height={102} x={303.5} y={79} />
        <Blob src="/images/deco/sky-blob-green.svg" width={103} height={102} x={1280.5} y={181} delay={900} />
        <Blob src="/images/deco/sky-blob-orange.svg" width={103} height={102} x={1653.5} y={181} delay={1800} />


        <Blob src="/images/deco/blob-green.svg" width={48.8979} height={48.8972} x={1009.9} y={908.9} rotate={-165} />
        <Blob src="/images/deco/blob-orange.svg" width={48.8979} height={48.8972} x={845.4} y={1809.4} delay={700} />
        <Blob src="/images/deco/blob-yellow-2.svg" width={48.8979} height={48.8972} x={1052.9} y={1872.9} rotate={-165} delay={1400} />

        <span className="absolute top-[1831px] left-[222px] block h-[75px] w-[125px]">
          <img src="/images/deco/sparks-1.svg" alt="" width={47.4528} height={69.7207} className="absolute top-[4.89px] left-[0.65px] max-w-none" />
          <img src="/images/deco/sparks-2.svg" alt="" width={38.8337} height={23.978} className="absolute top-[23.49px] left-[47.03px] max-w-none" />
        </span>
      </Artboard>

      <div className="relative mx-auto max-w-[1442px] px-4 pt-[261px] min-[1480px]:px-0">
        {/* Quiz + leaderboard */}
        <Reveal>
          <h2 className="text-center text-[28px] leading-[1.35] font-bold text-white sm:text-[35px]">
            <span className="font-normal">🏆</span>খেলতে খেলতে বিজ্ঞান শেখো
          </h2>
        </Reveal>
        <Reveal delay={100} className="mt-[56px] flex flex-col gap-[17px] lg:flex-row">
          <QuizCard />
          <Leaderboard />
        </Reveal>
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 pt-[145px] min-[1480px]:px-0">
        <Reveal>
          <h2 className="text-center text-[28px] leading-[1.35] font-bold text-white sm:text-[35px]">
            পরের সপ্তাহের কুইজ এর পড়াশুনা
          </h2>
        </Reveal>
        <Reveal delay={100} className="mt-[56px]">
          <StudyPanel subtitle="সুন্দর পরিবেশ সুসবাস্থের জন্য খুব দরকারি" topics={studyTopics} href="#video" />
        </Reveal>

        <Reveal className="pt-[117px]">
          <h2 className="text-center text-[28px] leading-[1.35] font-bold text-white sm:text-[35px]">দেখো আর শেখো</h2>
        </Reveal>
        <Reveal delay={100} className="mt-[45.44px]">
          <VideoFeature />
        </Reveal>
      </div>
    </section>
  );
}
