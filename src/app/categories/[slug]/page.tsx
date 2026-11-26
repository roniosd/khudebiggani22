import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories } from "@/data/content";
import { articlesIn, byMonth, categoryHref, getCategory } from "@/data/categoryUtils";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { CategoryArt } from "@/components/ui/CategoryArt";
import { Reveal } from "@/components/ui/Reveal";

const bn = (n: number) => n.toLocaleString("bn-BD");

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const cat = getCategory((await params).slug);
  if (!cat) return {};
  return { title: `${cat.title} — ক্ষুদে বিজ্ঞানী`, description: `${cat.title} বিষয়ের সব লেখা, মাস অনুযায়ী সাজানো।` };
}

/**
 * One category's articles, grouped by month (no Figma frame — reuses the landing article card).
 * Opened from the landing category tiles, /categories and the article sidebar.
 */
export default async function CategoryPage({ params }: PageProps<"/categories/[slug]">) {
  const cat = getCategory((await params).slug);
  if (!cat) notFound();
  const list = articlesIn(cat.slug);
  const months = byMonth(list);

  return (
    <>
      <SiteHeader />
      <main>
        <section id="top" className="overflow-hidden bg-brand-deep px-4 pt-[132px] pb-10 sm:pt-[142px] sm:pb-12 min-[1480px]:px-0">
          <div className="mx-auto flex max-w-[1444px] items-end justify-between gap-8">
            <div>
              <nav aria-label="ব্রেডক্রাম্ব" className="text-[16px] leading-[1.5] text-[#c8d9ff] sm:text-[18px]">
                <Link href="/" className="transition-colors duration-300 hover:text-white">হোম</Link>
                <span aria-hidden className="mx-2.5">›</span>
                <Link href="/categories" className="transition-colors duration-300 hover:text-white">সব ক্যাটাগরি</Link>
                <span aria-hidden className="mx-2.5">›</span>
                <span aria-current="page">{cat.title}</span>
              </nav>
              <h1 className="mt-3 animate-fade-in text-[36px] leading-[1.35] font-semibold text-white sm:mt-4 sm:text-[56px]">{cat.title}</h1>
              <p className="mt-2 text-[19px] leading-[1.5] text-[#d1dcfa] sm:text-[23px]">
                {list.length > 0
                  ? `${bn(list.length)}টি লেখা  •  ${bn(months.length)} মাসের সংগ্রহ`
                  : "এই বিষয়ের লেখা শীঘ্রই আসছে"}
              </p>
              {months.length > 1 && (
                <nav aria-label="মাস অনুযায়ী" className="mt-6 flex flex-wrap gap-2.5">
                  {months.map((m) => (
                    <a
                      key={m.key}
                      href={`#m-${m.key}`}
                      className="rounded-full bg-white/10 px-4 py-1.5 text-[17px] text-white transition-colors duration-300 hover:bg-brand-yellow hover:text-heading"
                    >
                      {m.label}
                    </a>
                  ))}
                </nav>
              )}
            </div>
            <div className="hidden shrink-0 -mb-4 scale-[0.85] transition-transform duration-500 ease-out-soft hover:rotate-[-3deg] lg:block">
              <CategoryArt image={cat.image} />
            </div>
          </div>
        </section>

        <section className="bg-white px-4 pt-12 pb-20 sm:pt-14 min-[1480px]:px-0">
          <div className="mx-auto max-w-[1444px]">
            {months.length > 0 ? (
              <div className="flex flex-col gap-14">
                {months.map((m) => (
                  <section key={m.key} id={`m-${m.key}`} aria-labelledby={`h-${m.key}`} className="scroll-mt-[110px]">
                    <div className="flex items-center gap-4">
                      <h2 id={`h-${m.key}`} className="shrink-0 text-[26px] leading-[1.4] font-semibold text-heading sm:text-[32px]">
                        {m.label}
                      </h2>
                      <span className="shrink-0 rounded-full bg-tint-blue px-3 py-0.5 text-[16px] font-medium text-brand-navy sm:text-[17px]">
                        {bn(m.items.length)}টি লেখা
                      </span>
                      <span className="h-px flex-1 bg-line" aria-hidden />
                    </div>
                    <ul className="mt-7 grid grid-cols-1 gap-x-5 gap-y-9 lg:grid-cols-2">
                      {m.items.map((article, i) => (
                        <Reveal as="li" key={article.title} delay={(i % 2) * 90}>
                          <ArticleCard article={article} />
                        </Reveal>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 rounded-[20px] bg-tint-sky px-6 py-16 text-center">
                <span className="text-[44px]">🔭</span>
                <p className="text-[26px] font-semibold text-heading">শীঘ্রই নতুন লেখা আসছে!</p>
                <p className="max-w-[560px] text-[19px] leading-[1.6] text-copy">
                  এই বিষয়ে আমরা লেখা তৈরি করছি। ততক্ষণে অন্য ক্যাটাগরির মজার প্রশ্নগুলো ঘুরে দেখো।
                </p>
              </div>
            )}

            <div className="mt-16 border-t border-line pt-10">
              <p className="text-[22px] font-semibold text-heading sm:text-[24px]">অন্য ক্যাটাগরি দেখো</p>
              <ul className="mt-5 flex flex-wrap gap-3">
                {categories
                  .filter((c) => c.slug !== cat.slug)
                  .map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={categoryHref(c.slug)}
                        className="inline-flex h-12 items-center rounded-full border border-line bg-[#f3f8ff] px-5 text-[18px] text-[#435b91] transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:border-brand-blue/40 hover:text-brand-blue"
                      >
                        {c.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
