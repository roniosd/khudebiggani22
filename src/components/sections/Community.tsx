/* eslint-disable @next/next/no-img-element */
import { Reveal } from "@/components/ui/Reveal";

/** Illustration crop from the shared sprite, positioned exactly as in Figma. */
function SpriteArt({ w, h, x, y, radius }: { w: number; h: number; x: number; y: number; radius: number }) {
  return (
    <span
      className="relative block h-[172px] w-[220px] shrink-0 overflow-hidden transition-transform duration-500 ease-out-soft group-hover:-rotate-2 group-hover:scale-[1.03]"
      style={{ borderRadius: radius }}
    >
      <img
        src="/images/illustrations/sprite.png"
        alt=""
        className="absolute max-w-none object-cover"
        style={{ width: w, height: h, left: x, top: y }}
      />
    </span>
  );
}

function ActionButton({ label, color }: { label: string; color: string }) {
  return (
    <a
      href="#"
      className="group/btn flex h-[38px] shrink-0 items-center justify-center gap-2.5 self-start rounded-[32px] px-[22px] text-[16px] leading-[1.35] font-semibold whitespace-nowrap text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:self-center"
      style={{ backgroundColor: color }}
    >
      {label}
      <img
        src="/images/icons/arrow-right-white.svg"
        alt=""
        width={20}
        height={20}
        className="transition-transform duration-300 group-hover/btn:translate-x-1"
      />
    </a>
  );
}

/**
 * Figma: "Community invitations" (71:3242). Section origin = page y 6985.
 */
export function Community() {
  return (
    <section id="community" className="relative px-4 pb-[245px] min-[1480px]:px-0">
      <div className="mx-auto grid max-w-[1440px] gap-5 lg:grid-cols-2">
        <Reveal>
          <div className="group flex flex-col gap-6 overflow-hidden rounded-[18px] bg-[#e9f1ff] p-6 sm:h-[220px] sm:flex-row sm:items-center">
            <SpriteArt w={1969.1} h={3629.6} x={-27.02} y={-3188.6} radius={14} />
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <h3 className="text-[36px] leading-[1.2] font-bold text-brand-blue">তুমিও লেখো!</h3>
              <p className="text-[18px] leading-[1.5] text-ink">
                তোমার বিজ্ঞানবিষয়ক লেখা, আবিষ্কার গল্প কিংবা এক্সপেরিমেন্টের ছবি পাঠাও। নির্বাচিত কাজ প্রকাশিত হবে, সার্টিফিকেট ও উপহার পেতে পারো।
              </p>
            </div>
            <ActionButton label="লেখা পাঠাও" color="#0060ff" />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="group flex flex-col gap-6 overflow-hidden rounded-[18px] bg-[#fff0d6] p-6 sm:h-[220px] sm:flex-row sm:items-center">
            <SpriteArt w={2202.4} h={4059.7} x={-1809.8} y={-3566.4} radius={17} />
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <h3 className="text-[32px] leading-[1.2] font-bold text-brand-coral">বিজ্ঞান সভা ও কর্মশালা</h3>
              <p className="flex items-center gap-[9px] text-[20px] leading-[1.35] whitespace-nowrap text-[#101841]">
                <img src="/images/icons/map-pin.svg" alt="" width={22} height={22} />
                কিশলয়, লালবাগ, ঢাকা
              </p>
              <p className="flex items-center gap-[9px] text-[20px] leading-[1.35] font-bold whitespace-nowrap text-ink">
                <img src="/images/icons/calendar-days.svg" alt="" width={22} height={22} />
                ২৪ অক্টোবর ২০২৫
              </p>
            </div>
            <ActionButton label="রেজিস্ট্রেশন করো" color="#ef5e36" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
