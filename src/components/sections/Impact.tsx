/* eslint-disable @next/next/no-img-element */
import { ctaButtons, stats } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "./StatCounter";

/**
 * The 26 rounded photos are arranged on a circle (centre 960,960, r ≈ 871)
 * in a 1920×1920 box. Each entry: [image, centre-x, centre-y, rotation°].
 * Coordinates are the centres of Figma's rotated bounding boxes (71:2954).
 */
const ring: [string, number, number, number][] = [
  ["g0", 960, 89, 0],
  ["g0", 960, 1831, 180],
  ["g1", 771.59, 110.13, -12.5],
  ["g1", 1148.41, 1809.86, 167.5],
  ["g2", 1148.41, 110.13, 12.5],
  ["g2", 771.59, 1809.87, -167.5],
  ["g3", 592.12, 171.06, -25],
  ["g3", 1327.9, 1748.94, 155],
  ["g4", 1327.89, 171.06, 25],
  ["g4", 592.12, 1748.94, -155],
  ["g5", 427.18, 271.61, -37.74],
  ["g5", 1492.82, 1648.39, 142.26],
  ["g6", 1492.82, 271.61, 37.74],
  ["g6", 427.18, 1648.39, -142.26],
  ["g7", 283.49, 412.18, -51],
  ["g7", 1636.5, 1507.82, 129],
  ["g8", 1636.5, 412.18, 51],
  ["g8", 283.49, 1507.83, -129],
  ["g9", 177.6, 578.4, -64],
  ["g9", 1742.41, 1341.61, 116],
  ["g10", 1742.41, 578.4, 64],
  ["g10", 177.6, 1341.61, -116],
  ["g11", 111.81, 764.18, -77],
  ["g11", 1808.2, 1155.82, 103],
  ["g12", 1808.19, 764.18, 77],
  ["g12", 111.82, 1155.82, -103],
  ["g13", 89.5, 960, -90],
  ["g13", 1830.5, 960, 90],
];

/**
 * Figma: "Container" (71:2953) top part — rotating photo wheel, white fade,
 * mission statement, stats and three CTA pills. Section origin = page y 7450.
 */
export function Impact() {
  return (
    <section className="relative h-[854px] overflow-hidden">
      {/*
        Slowly turning wheel of photos. The ring box is 1920px at design size and scales
        uniformly with the viewport above that (positions in %, tiles in vw), so the arc
        always reaches both screen edges. Below 1920px it is cropped symmetrically.
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 aspect-square -translate-x-1/2"
        style={{ width: "max(1920px, 100vw)" }}
      >
        <div className="absolute inset-0 origin-center animate-wheel">
          {ring.map(([img, cx, cy, deg], i) => (
            <span
              key={i}
              className="absolute block overflow-hidden rounded-[16.7px]"
              style={{
                left: `${(cx / 1920) * 100}%`,
                top: `${(cy / 1920) * 100}%`,
                width: "max(178px, 9.2708vw)",
                height: "max(179px, 9.3229vw)",
                transform: `translate(-50%, -50%) rotate(${deg}deg)`,
              }}
            >
              <img src={`/images/gallery/${img}.png`} alt="" className="size-full max-w-none" />
            </span>
          ))}
        </div>
      </div>

      {/* White fade (Figma "Gradient" 71:3011) — full-bleed so it covers wide screens too */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[369px] h-[582px]"
        style={{ background: "linear-gradient(to bottom, rgba(253,255,253,0) 7.734%, #fdfffd 62.357%)" }}
      />

      <div className="relative mx-auto flex max-w-[1440px] flex-col items-center px-4 pt-[373.5px]">
        <Reveal>
          <p className="max-w-[664px] text-center text-[28px] leading-[1.15] font-semibold tracking-[-1.14px] text-ink sm:text-[38px] sm:leading-[43.7px]">
            বিজ্ঞানের মাধ্যমে শিক্ষার সুযোগ তৈরি করা হচ্ছে। শিশুদের জন্য বিজ্ঞান শিক্ষা ও সৃজনশীলতা গড়ে তোলা।
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-[50.6px] flex w-full max-w-[670.39px] justify-between gap-6 sm:justify-start sm:gap-0">
          {stats.map((s, i) => (
            <div key={s.label} className={i === 0 ? "sm:w-[302.98px]" : i === 1 ? "sm:w-[245.11px]" : ""}>
              <p className="text-[40px] leading-[67.2px] font-semibold tracking-[-2.8px] text-brand-coral sm:text-[56px]">
                <StatCounter value={s.value} display={s.display} />
              </p>
              <p className="mt-[5px] text-[14px] leading-[14px] tracking-[-0.28px] text-ink uppercase">{s.label}</p>
            </div>
          ))}
        </Reveal>

        <Reveal delay={220} className="mt-[50px] flex flex-wrap justify-center gap-[15px]">
          {ctaButtons.map((b) => (
            <a
              key={b.label}
              href="#"
              className="group flex h-[44.8px] items-center gap-[7px] rounded-[100px] px-7 text-[16px] leading-[20.8px] font-medium tracking-[-0.48px] whitespace-nowrap text-ink transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-12px_rgba(0,0,0,0.5)]"
              style={{ backgroundColor: b.bg }}
            >
              <span className="text-center" style={{ minWidth: b.labelWidth }}>
                {b.label}
              </span>
              <img
                src="/images/icons/primary-button.svg"
                alt=""
                width={17}
                height={14}
                className="transition-transform duration-500 group-hover:rotate-[360deg]"
              />
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
