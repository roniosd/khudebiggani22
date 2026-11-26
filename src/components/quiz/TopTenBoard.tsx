/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { monthlyWinners, topTen } from "@/data/quizZone";

const bnDigits = (s: string) => s.replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);
const bn = (n: number) => n.toLocaleString("bn-BD");
const xpOf = (s: string) => Number(s.replace(/[^\d]/g, ""));

/** Avatar crops already exist for the monthly winners (same students) — reuse them by name. */
const avatarFor = (name: string) => monthlyWinners.flatMap((m) => m.winners).find((w) => w.name === name)?.art;

const podium = [
  { place: 2, medal: "🥈", ring: "ring-[#b1bed1]", base: "bg-[#eef2f8]", height: "h-[86px]", size: 72 },
  { place: 1, medal: "🥇", ring: "ring-[#ffb31e]", base: "bg-[#fff4d6]", height: "h-[118px]", size: 88 },
  { place: 3, medal: "🥉", ring: "ring-[#f7a07f]", base: "bg-[#ffece5]", height: "h-[66px]", size: 72 },
];

function Avatar({ name, size }: { name: string; size: number }) {
  const art = avatarFor(name);
  const scale = size / 96; // crops were measured for a 96px circle
  return (
    <span className="relative block shrink-0 overflow-hidden rounded-full bg-tint-blue" style={{ width: size, height: size }}>
      {art ? (
        <span className="absolute top-0 left-0 block size-24 origin-top-left" style={{ transform: `scale(${scale})` }}>
          <img
            src="/images/illustrations/sprite.png"
            alt=""
            className="absolute max-w-none"
            style={{ width: art.w, height: art.h, left: art.x, top: art.y }}
          />
        </span>
      ) : (
        <span className="flex size-full items-center justify-center text-[28px] font-semibold text-brand-navy">{name[0]}</span>
      )}
    </span>
  );
}

/**
 * "সেরা ১০ ক্ষুদে বিজ্ঞানী" — simplified redesign of Figma 160:90:
 * a podium for the top three, then a plain ranked list with a points bar.
 */
export function TopTenBoard() {
  const people = topTen.participants.map((p, i) => ({ ...p, rank: i + 1, points: xpOf(p.xp) }));
  const max = people[0].points;
  const rest = people.slice(3);

  return (
    <div className="flex flex-col rounded-[24px] bg-white px-5 pt-7 pb-7 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[26px] leading-[1.4] font-bold text-heading sm:text-[32px]">{topTen.title}</h2>
        <span className="rounded-full bg-tint-blue px-4 py-1.5 text-[16px] font-medium text-brand-navy sm:text-[17px]">
          {topTen.subtitle.split("•")[0].trim()}
        </span>
      </div>
      <p className="mt-1 text-[17px] text-subtle sm:text-[18px]">যত বেশি সঠিক উত্তর, তত বেশি XP</p>

      {/* Podium: 2 · 1 · 3 */}
      <ol className="mt-8 grid grid-cols-3 items-end gap-3 sm:gap-4">
        {podium.map(({ place, medal, ring, base, height, size }) => {
          const p = people[place - 1];
          return (
            <li key={place} className="group flex flex-col items-center text-center">
              <div className={`rounded-full ring-4 ${ring} transition-transform duration-500 ease-out-soft group-hover:-translate-y-1.5`}>
                <Avatar name={p.name} size={size} />
              </div>
              <p className="mt-3 text-[17px] leading-[1.35] font-semibold text-heading sm:text-[20px]">{p.name}</p>
              <p className="mt-0.5 text-[17px] font-bold text-brand-blue sm:text-[19px]">{bnDigits(p.xp)}</p>
              <div className={`mt-3 flex w-full items-start justify-center rounded-t-[14px] pt-3 ${base} ${height}`}>
                <span className="text-[30px] leading-none sm:text-[34px]" aria-label={`${bn(place)} নম্বর`}>
                  {medal}
                </span>
              </div>
            </li>
          );
        })}
      </ol>

      {/* 4–10 */}
      <ol className="border-t border-line">
        {rest.map((p) => (
          <li key={p.name} className="flex items-center gap-4 border-b border-line py-3.5 transition-colors duration-300 hover:bg-tint-sky sm:gap-5">
            <span className="w-8 shrink-0 text-center text-[20px] font-bold text-subtle">{bn(p.rank)}</span>
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-3">
                <span className="truncate text-[18px] font-semibold text-heading sm:text-[20px]">
                  {p.name}
                  <span className="ml-2 text-[15px] font-normal text-subtle sm:text-[16px]">{p.school}</span>
                </span>
                <span className="shrink-0 text-[17px] font-bold text-heading sm:text-[19px]">{bnDigits(p.xp)}</span>
              </span>
              <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-tint-blue" aria-hidden>
                <span className="block h-full rounded-full bg-brand-blue/70" style={{ width: `${(p.points / max) * 100}%` }} />
              </span>
            </span>
          </li>
        ))}
      </ol>

      {/* Placeholder: the full list page doesn't exist yet. */}
      <Link
        href="#"
        className="group mt-7 flex h-[56px] items-center justify-center gap-2 rounded-full bg-[#191381] text-[20px] font-semibold text-white transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(25,19,129,0.7)] sm:text-[21px]"
      >
        সম্পূর্ণ তালিকা দেখো
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </Link>
    </div>
  );
}
