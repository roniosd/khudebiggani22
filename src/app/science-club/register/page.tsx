import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { RegistrationForm } from "@/components/club/RegistrationForm";

export const metadata: Metadata = {
  title: "বিজ্ঞান ক্লাবে নিবন্ধন — ক্ষুদে বিজ্ঞানী",
  description: "ক্যাম্পাস অ্যাম্বাসেডর বা ভলান্টিয়ার হিসেবে বিজ্ঞান ক্লাবে নিবন্ধন করো।",
};

/**
 * Figma: "Club registration" (163:102). 1200px column (x 360 → 1560 on the 1920 artboard).
 * Header: breadcrumb y144, title y188 (52px), intro y280; form card at y48 on #f7fbff.
 */
export default function ClubRegistrationPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section id="top" className="bg-brand-deep px-4 pt-[132px] pb-9 sm:pt-[144px] sm:pb-10 min-[1240px]:px-0">
          <div className="mx-auto max-w-[1200px]">
            <nav aria-label="ব্রেডক্রাম্ব" className="text-[16px] leading-[1.5] text-[#c8d9ff] sm:text-[18px]">
              <Link href="/" className="transition-colors duration-300 hover:text-white">
                হোম
              </Link>
              <span aria-hidden className="mx-2.5">›</span>
              <Link href="/science-club" className="transition-colors duration-300 hover:text-white">
                বিজ্ঞান ক্লাব
              </Link>
              <span aria-hidden className="mx-2.5">›</span>
              <span aria-current="page">নিবন্ধন</span>
            </nav>
            <h1 className="mt-3 animate-fade-in text-[36px] leading-[1.4] font-semibold text-white sm:mt-[17px] sm:text-[52px]">
              বিজ্ঞান ক্লাবে নিবন্ধন
            </h1>
            <p className="mt-2 text-[18px] leading-[1.5] text-[#d1dcfa] sm:mt-[19px] sm:text-[23px]">
              তোমার তথ্য দিয়ে ফরমটি পূরণ করো। * চিহ্নিত ঘরগুলো পূরণ করা আবশ্যক।
            </p>
          </div>
        </section>

        <section className="bg-[#f7fbff] px-4 pt-12 pb-[50px] min-[1240px]:px-0">
          <div className="mx-auto max-w-[1200px]">
            <RegistrationForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
