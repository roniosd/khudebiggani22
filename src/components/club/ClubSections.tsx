/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { beforeApplying, clubAbout, clubHero, registerSteps, roles } from "@/data/scienceClub";
import { Reveal } from "@/components/ui/Reveal";
import { AlbumGallery } from "./AlbumGallery";

const bn = (n: number) => n.toLocaleString("bn-BD");

/**
 * Figma "Club introduction" (162:3) — 796px deep-navy band: copy on the left, 656×470 photo on the right.
 * Breadcrumb y142 · kicker y211 · title y258 · body y466 · CTA y632 · roles y717.
 */
export function ClubIntro() {
  return (
    <section id="top" className="bg-brand-deep px-4 pt-[132px] pb-12 sm:pt-[142px] sm:pb-[50px] min-[1480px]:px-0">
      <div className="mx-auto max-w-[1440px]">
        <nav aria-label="ব্রেডক্রাম্ব" className="text-[16px] leading-[1.5] text-[#c8d9ff] sm:text-[18px]">
          <Link href="/" className="transition-colors duration-300 hover:text-white">
            হোম
          </Link>
          <span aria-hidden className="mx-2.5">
            ›
          </span>
          <span aria-current="page">বিজ্ঞান ক্লাব</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:mt-[35px] lg:grid-cols-[716fr_656fr] lg:gap-[68px]">
          <div className="lg:pt-[7px]">
            <p className="text-[19px] leading-[1.5] font-medium text-brand-yellow sm:text-[22px]">{clubHero.kicker}</p>
            <h1 className="mt-3.5 animate-fade-in text-[40px] leading-[1.35] font-semibold text-white sm:text-[64px]">
              {clubHero.title[0]}
              <br />
              {clubHero.title[1]}
            </h1>
            <p className="mt-6 max-w-[716px] text-[19px] leading-[1.65] text-[#d1dcfa] sm:mt-[35px] sm:text-[25px]">
              {clubHero.body}
            </p>
            <a
              href="#join"
              className="group mt-8 flex h-[62px] w-[280px] items-center justify-center gap-2 rounded-full bg-brand-orange text-[22px] leading-[1.5] font-semibold text-white transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(247,110,72,0.8)] sm:mt-[42px] sm:text-[24px]"
            >
              {clubHero.cta}
              <span className="transition-transform duration-300 group-hover:translate-y-1">↓</span>
            </a>
            <p className="mt-[23px] text-[17px] leading-[1.5] whitespace-pre-wrap text-[#c8d9ff] sm:text-[19px]">{clubHero.roles}</p>
          </div>

          <figure className="group">
            <div className="relative h-[280px] overflow-hidden rounded-[24px] sm:h-[470px]">
              <img
                src={clubHero.photo}
                alt={clubHero.photoAlt}
                className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-105"
              />
            </div>
            <figcaption className="mt-4 text-[19px] leading-[1.5] font-medium text-white sm:mt-[29px] sm:text-[22px]">
              {clubHero.caption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/** Figma "About the club" (162:4) — heading + three paragraphs, then three numbered pillars. */
export function ClubAbout() {
  return (
    <section className="bg-white px-4 pt-14 pb-[68px] sm:pt-[62px] min-[1480px]:px-0">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-6 lg:grid-cols-[432px_1fr] lg:gap-20">
          <Reveal>
            <h2 className="text-[32px] leading-[1.4] font-semibold text-heading sm:text-[42px]">{clubAbout.heading}</h2>
          </Reveal>
          <div className="flex flex-col gap-7 lg:pt-0.5">
            {clubAbout.paragraphs.map((p) => (
              <p key={p} className="text-[19px] leading-[1.8] text-copy sm:text-[21px] lg:text-[24px]">
                {p}
              </p>
            ))}
          </div>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {clubAbout.pillars.map((pillar, i) => (
            <Reveal as="li" key={pillar.no} delay={i * 100}>
              <div
                className="group h-full rounded-[16px] px-7 pt-6 pb-8 leading-[1.5] transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-24px_rgba(16,24,65,0.3)]"
                style={{ backgroundColor: pillar.tint }}
              >
                <p className="text-[24px] font-semibold text-brand-blue transition-transform duration-300 group-hover:translate-x-1">
                  {pillar.no}
                </p>
                <p className="mt-[27px] text-[25px] font-semibold text-heading lg:text-[29px]">{pillar.title}</p>
                <p className="mt-5 text-[19px] leading-[1.7] text-copy lg:text-[23px]">{pillar.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Figma "Club albums" (162:5). */
export function ClubAlbums() {
  return (
    <section className="bg-[#f7fbff] px-4 pt-14 pb-[82px] min-[1480px]:px-0">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <Reveal>
            <h2 className="text-[30px] leading-[1.5] font-semibold text-heading sm:text-[40px]">একসঙ্গে শেখার কিছু মুহূর্ত</h2>
            <p className="mt-[3px] text-[19px] leading-[1.5] text-copy sm:text-[22px]">
              ক্লাবের কর্মশালা, বিজ্ঞান মেলা ও কমিউনিটি কার্যক্রমের অ্যালবাম।
            </p>
          </Reveal>
          {/* Placeholder: there's no album page yet. */}
          <a href="#" className="group mt-[21px] flex items-center gap-2 text-[20px] leading-[1.5] font-medium text-brand-blue sm:text-[21px]">
            সব অ্যালবাম দেখো
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>
        <AlbumGallery />
      </div>
    </section>
  );
}

/** Figma "Registration categories" (162:6) — ambassador / volunteer role cards. */
export function ClubRoles() {
  return (
    <section id="join" className="scroll-mt-[100px] bg-white px-4 pt-14 pb-[74px] min-[1480px]:px-0">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 className="text-[30px] leading-[1.5] font-semibold text-heading sm:text-[40px]">
            বিজ্ঞান ছড়িয়ে দেওয়ার দলে তোমাকেও চাই
          </h2>
          <p className="mt-1 text-[19px] leading-[1.5] text-copy sm:text-[23px]">
            তোমার আগ্রহ ও সময়ের সঙ্গে মানানসই ভূমিকাটি বেছে নাও।
          </p>
        </Reveal>

        <div className="mt-[52px] grid gap-6 lg:grid-cols-2">
          {roles.map((role) => (
            <article
              key={role.id}
              id={role.id}
              className="flex flex-col rounded-[20px] px-6 pt-7 pb-[34px] leading-[1.5] transition-shadow duration-500 hover:shadow-[0_24px_48px_-24px_rgba(16,24,65,0.3)] sm:px-8"
              style={{ backgroundColor: role.tint }}
            >
              <p className="text-[18px] font-medium text-brand-blue sm:text-[19px]">{role.tagline}</p>
              <h3 className="mt-[13px] text-[30px] font-semibold text-heading sm:text-[36px]">{role.title}</h3>
              <p className="mt-5 text-[20px] font-semibold text-heading sm:text-[21px]">কাদের জন্য</p>
              <p className="mt-2 text-[19px] leading-[1.65] text-copy sm:text-[23px]">{role.forWhom}</p>
              <hr className="mt-[33px] border-line" />
              <p className="mt-[21px] text-[21px] font-semibold text-heading sm:text-[23px]">তোমার ভূমিকা</p>
              <ul className="mt-4 flex flex-col gap-3">
                {role.duties.map((d) => (
                  <li key={d} className="flex gap-3 text-[18px] leading-[1.55] text-copy sm:text-[22px]">
                    <span aria-hidden>•</span>
                    {d}
                  </li>
                ))}
              </ul>
              <Link
                href={role.href}
                className={`group mt-6 flex min-h-[62px] items-center justify-center gap-2 rounded-full px-6 text-center text-[20px] font-semibold text-white transition-all duration-300 ease-out-soft hover:-translate-y-0.5 sm:text-[23px] ${role.button}`}
              >
                {role.cta}
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Figma "How to register" (162:7) — three steps + "আবেদনের আগে জেনে নাও" note. */
export function ClubHowToRegister() {
  return (
    <section className="bg-brand-deep px-4 pt-12 pb-14 min-[1480px]:px-0">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 className="text-[30px] leading-[1.5] font-semibold text-white sm:text-[40px]">নিবন্ধন করবে যেভাবে</h2>
          <p className="mt-1 text-[19px] leading-[1.5] text-[#c8d9ff] sm:text-[23px]">
            সহজ তিনটি ধাপে জানিয়ে দাও, তুমি কীভাবে ক্লাবের অংশ হতে চাও।
          </p>
        </Reveal>

        <ol className="mt-[51px] grid gap-10 md:grid-cols-3 md:gap-6">
          {registerSteps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 100} className="group">
              <div className="flex items-center gap-[22px]">
                <span className="flex size-[46px] shrink-0 items-center justify-center rounded-full bg-brand-yellow text-[25px] leading-[1.5] font-bold text-heading transition-transform duration-300 ease-out-soft group-hover:scale-110 group-hover:rotate-[-8deg]">
                  {bn(i + 1)}
                </span>
                <span className="text-[23px] leading-[1.5] font-semibold text-white sm:text-[27px]">{step.title}</span>
              </div>
              <p className="mt-6 max-w-[432px] text-[18px] leading-[1.7] text-[#d1dcfa] sm:text-[22px]">{step.text}</p>
            </Reveal>
          ))}
        </ol>

        <aside className="mt-12 rounded-[16px] md:mt-[60px] bg-brand-navy px-7 pt-[22px] pb-6 leading-[1.5]">
          <p className="text-[22px] font-semibold text-brand-yellow sm:text-[24px]">{beforeApplying.title}</p>
          <p className="mt-2 text-[18px] leading-[1.65] text-white sm:text-[22px]">{beforeApplying.text}</p>
        </aside>
      </div>
    </section>
  );
}
