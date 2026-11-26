/* eslint-disable @next/next/no-img-element */
import { Artboard } from "@/components/ui/Artboard";
import { Blob } from "@/components/ui/Blob";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";

const card =
  "relative overflow-hidden rounded-[32px] border transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-28px_rgba(16,24,65,0.45)]";

/**
 * Figma: "Group 26" heading + "Group 27" bento cards.
 * Section origin = page y 5982.
 */
export function About() {
  return (
    <section id="about" className="relative overflow-x-clip pb-[140px]">
      <Artboard>
        <Blob src="/images/deco/blob-yellow.svg" width={48.8972} height={48.8979} x={831.4} y={58} rotate={180} />
        <Blob src="/images/deco/blob-green.svg" width={48.8979} height={48.8972} x={1048} y={122.7} rotate={-165} delay={1100} />
        <img src="/images/deco/burst.svg" alt="" width={93.9093} height={87.0003} className="absolute top-[140px] left-[146px] max-w-none" />
      </Artboard>

      <div className="relative mx-auto max-w-[1440px] px-4 pt-[72.4px] min-[1480px]:px-0">
        <Reveal>
          <h2 className="text-center text-[28px] leading-[1.35] font-bold text-ink sm:text-[35px] xl:-translate-x-3">আমরা কারা</h2>
        </Reveal>

        <div className="mt-[93.4px] grid gap-[26.18px] md:grid-cols-2 xl:grid-cols-3">
          {/* Column 1 */}
          <div className="flex flex-col gap-6">
            <Reveal>
              <div className={`${card} h-[268px] border-[#ffd9c9] bg-[#ffe8de] pt-16 text-center`}>
                <h3 className="text-[32px] leading-[44px] font-medium text-brand-coral">আমরা কারা</h3>
                <p className="mt-[19px] text-[18px] leading-[28px] text-body">
                  আমরা একটি অলাভজনক বিজ্ঞান সংগঠন।
                  <br />
                  শিশু-কিশোরদের বিজ্ঞান শেখা নিয়ে কাজ করি।
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className={`${card} group flex h-[326.41px] flex-col items-center border-[#fffbe1] bg-[#fefbef] pt-[27px] text-center`}>
                <img
                  src="/images/about/target.png"
                  alt=""
                  width={92}
                  height={92}
                  className="transition-transform duration-500 ease-out-soft group-hover:scale-110 group-hover:-rotate-6"
                />
                <h3 className="mt-4 text-[30px] leading-[42px] text-[#b9a437]">বিজ্ঞান হোক সবার</h3>
                <p className="mt-[7px] text-[18px] leading-[27px] text-body">
                  শিশু থেকে কিশোর—সবার মাঝে
                  <br />
                  বিজ্ঞানের প্রতি আগ্রহ জাগানোই আমাদের লক্ষ্য।
                </p>
                <a
                  href="#community"
                  className="group/btn relative mt-[13.4px] flex h-12 w-[193.34px] items-center rounded-[32px] border border-brand-yellow bg-brand-yellow transition-all duration-300 hover:shadow-[0_10px_24px_-10px_rgba(185,164,55,0.9)]"
                >
                  <span className="absolute left-[9px] flex size-7 items-center justify-center rounded-full bg-[#272727] transition-transform duration-500 group-hover/btn:rotate-180">
                    <img src="/images/icons/join.svg" alt="" width={18} height={19} />
                  </span>
                  <span className="absolute left-[49px] w-[125px] text-center text-[20px] leading-[28px] font-bold text-[#272727]">
                    যুক্ত হোন
                  </span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Column 2 — mission photo card */}
          <Reveal delay={80}>
            <div className={`${card} group h-[650px] border-transparent`}>
              <img src="/images/about/mission-bg.png" alt="" className="absolute inset-0 size-full max-w-none" />
              <img
                src="/images/about/mission-boy.png"
                alt=""
                className="absolute top-[-29px] left-[-26.73px] h-[772px] w-[515px] max-w-none object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-105"
              />
              <div className="absolute top-[30px] left-1/2 -translate-x-1/2">
                <Logo variant="about" />
              </div>
              <div className="absolute inset-x-0 top-[60%] bottom-0 bg-gradient-to-b from-[rgba(0,111,150,0)] to-[#006f96] to-94%" />
              <div className="absolute inset-x-0 bottom-0 px-8 pb-[37px] text-center text-white">
                <p className="text-[24px] leading-[27px] font-bold">আমাদের লক্ষ্য</p>
                <p className="text-[32px] leading-[44px]">বিজ্ঞানমনস্ক প্রজন্ম</p>
                <p className="mt-[11px] text-[18px] leading-[25px]">
                  শিশু থেকে কিশোর—বিজ্ঞান শেখার পথে
                  <br />
                  আমরা আছি তাদের পাশে।
                </p>
              </div>
            </div>
          </Reveal>

          {/* Column 3 */}
          <div className="flex flex-col gap-6">
            <Reveal delay={160}>
              <div className={`${card} group h-[393px] border-[#c1f0d6] bg-[#e8f5ee]`}>
                <h3 className="absolute top-[45px] left-[46.5px] text-[30px] leading-[36px] font-medium text-[#16b22b]">
                  অলাভজনক
                  <br />
                  প্রতিষ্ঠান
                </h3>
                <p className="absolute top-[132px] left-[46.5px] text-[27px] leading-[40px] text-ink">
                  শিশু-কিশোরদের
                  <br />
                  বিজ্ঞানচর্চায় পাশে
                </p>
                <span className="absolute top-[251px] left-[46.5px] flex h-[37px] w-[191.06px] items-center rounded-[50px] bg-[#c1f0d6] pl-5 text-[16px] leading-[27px] text-[#26332d]">
                  শিশু থেকে কিশোর
                </span>
                <span className="absolute top-[298px] left-[46.5px] flex h-[37px] w-[219.66px] items-center rounded-[50px] bg-[#c1f0d6] pl-5 text-[16px] leading-[27px] text-[#26332d]">
                  অলাভজনক প্রতিষ্ঠান
                </span>
                {/* Three overlapping portraits, centred on x = 343 */}
                <img src="/images/about/why-1.png" alt="" width={96} height={96} className="absolute top-[237.5px] left-[295.1px] transition-transform duration-500 ease-out-soft group-hover:translate-y-1.5" />
                <img src="/images/about/why-2.png" alt="" width={108} height={108} className="absolute top-[59.5px] left-[289.1px] transition-transform duration-500 ease-out-soft group-hover:-translate-y-1.5" />
                <img src="/images/about/why-3.png" alt="" width={130} height={130} className="absolute top-[137.5px] left-[278.1px] transition-transform duration-500 ease-out-soft group-hover:scale-105" />
              </div>
            </Reveal>
            <Reveal delay={240}>
              <div className={`${card} h-[233px] border-[#b3e2ff] bg-[#deedfe] pt-8 text-center`}>
                <h3 className="text-[30px] leading-[40px] font-medium text-brand-blue">
                  কৌতূহল থেকে
                  <br />
                  বিজ্ঞানের পথে
                </h3>
                <p className="mt-[21px] text-[18px] leading-[28px] text-body">
                  প্রশ্ন করতে ও বিজ্ঞানকে জানতে
                  <br />
                  শিশু-কিশোরদের উৎসাহ দিই আমরা।
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
