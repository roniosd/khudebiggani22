import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { ClubAbout, ClubAlbums, ClubHowToRegister, ClubIntro, ClubRoles } from "@/components/club/ClubSections";

export const metadata: Metadata = {
  title: "বিজ্ঞান ক্লাব — ক্ষুদে বিজ্ঞানী",
  description:
    "প্রশ্ন করো, হাতে-কলমে শেখো, বন্ধুদের সঙ্গে বিজ্ঞানকে ছড়িয়ে দাও। ক্যাম্পাস অ্যাম্বাসেডর বা ভলান্টিয়ার হিসেবে যুক্ত হও।",
};

/** Figma: "Science Club" (162:2). */
export default function ScienceClubPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <ClubIntro />
        <ClubAbout />
        <ClubAlbums />
        <ClubRoles />
        <ClubHowToRegister />
      </main>
      <SiteFooter />
    </>
  );
}
