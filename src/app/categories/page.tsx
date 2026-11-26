import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/data/content";
import { articlesIn, categoryHref } from "@/data/categoryUtils";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { CategoryArt } from "@/components/ui/CategoryArt";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "সব ক্যাটাগরি — ক্ষুদে বিজ্ঞানী",
  description: "জীববিজ্ঞান, মহাকাশ, পদার্থ ও রসায়ন, মানবদেহ, রোবোটিক্স আর ঘরে বসে এক্সপেরিমেন্ট—তোমার পছন্দের জগৎ বেছে নাও।",
};

/** Card tints, reused from the rest of the site. */
const tints = ["#fffadf", "#e8f2ff", "#edffe2", "#fff3f1", "#e8f2ff", "#fffadf"];

/** Minimal "সব ক্যাটাগরি" page (no Figma frame) — opened from the landing page's "সব ক্যাটাগরি" button. */
export default function CategoriesPage() {
  const bn = (n: number) => n.toLocaleString("bn-BD");

  return (
    <>
      <SiteHeader />
      <main>
        <section id="top" className="bg-brand-deep px-4 pt-[132px] pb-10 sm:pt-[142px] sm:pb-12 min-[1480px]:px-0">
          <div className="mx-auto max-w-[1440px]">
            <nav aria-label="ব্রেডক্রাম্ব" className="text-[16px] leading-[1.5] text-[#c8d9ff] sm:text-[18px]">
              <Link href="/" className="transition-colors duration-300 hover:text-white">
                হোম
              </Link>
              <span aria-hidden className="mx-2.5">›</span>
              <span aria-current="page">সব ক্যাটাগরি</span>
            </nav>
            <h1 className="mt-3 animate-fade-in text-[40px] leading-[1.4] font-semibold text-white sm:mt-4 sm:text-[56px]">সব ক্যাটাগরি</h1>
            <p className="mt-1 text-[19px] leading-[1.5] text-[#d1dcfa] sm:text-[23px]">তোমার পছন্দের জগৎ বেছে নাও, আর কৌতূহলের উত্তর খুঁজে দেখো।</p>
          </div>
        </section>

        <section className="bg-[#f7fbff] px-4 pt-12 pb-20 sm:pt-16 min-[1480px]:px-0">
          <ul className="mx-auto grid max-w-[1440px] gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {categories.map((cat, i) => (
              <Reveal as="li" key={cat.title} delay={(i % 3) * 90}>
                <Link
                  href={categoryHref(cat.slug)}
                  className="group flex h-full flex-col items-center rounded-[20px] px-6 pt-10 pb-8 text-center transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-24px_rgba(16,24,65,0.35)]"
                  style={{ backgroundColor: tints[i % tints.length] }}
                >
                  <span className="flex h-[214px] items-center justify-center transition-transform duration-500 ease-out-soft group-hover:-translate-y-2 group-hover:rotate-[-3deg]">
                    <CategoryArt image={cat.image} />
                  </span>
                  <span className="mt-8 text-[24px] leading-[1.4] font-semibold text-heading transition-colors duration-300 group-hover:text-brand-blue sm:text-[26px]">
                    {cat.title}
                  </span>
                  <span className="mt-1 text-[18px] text-subtle">
                    {articlesIn(cat.slug).length ? `${bn(articlesIn(cat.slug).length)}টি লেখা` : "শীঘ্রই আসছে"}
                  </span>
                  <span className="mt-5 flex items-center gap-2 text-[19px] font-semibold text-brand-blue">
                    লেখাগুলো দেখো
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
