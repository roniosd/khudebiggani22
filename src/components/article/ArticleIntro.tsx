/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { ArticleDetail } from "@/data/articleDetails";
import { SaveButton } from "./SaveButton";

/**
 * Figma: "Article introduction" (71:2414) — deep-navy band under the fixed nav pill.
 * Design: pt 22 + nav 78 + gap 46 → heading block starts 146px down, pb 52.
 */
export function ArticleIntro({ article }: { article: ArticleDetail }) {
  return (
    <section id="top" className="bg-brand-deep px-4 pt-[132px] pb-10 sm:pt-[146px] sm:pb-[52px] min-[1480px]:px-0">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6">
        <nav aria-label="ব্রেডক্রাম্ব">
          <ol className="flex flex-wrap items-center gap-3 text-[16px] text-[#c8d9ff] sm:text-[18px]">
            {article.breadcrumb.map((crumb, i) => (
              <li key={crumb.label} className="flex items-center gap-3">
                {i > 0 && <img src="/images/article/chevron-right.svg" alt="" width={14} height={14} />}
                {i === article.breadcrumb.length - 1 ? (
                  <span aria-current="page">{crumb.label}</span>
                ) : (
                  <Link href={crumb.href} className="transition-colors duration-300 hover:text-white">
                    {crumb.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <h1 className="max-w-[1140px] animate-fade-in text-[34px] leading-[1.3] font-semibold text-white sm:text-[46px] lg:text-[60px]">
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[18px] font-medium text-white sm:text-[20px]">{article.author}</span>
            <span className="text-[16px] whitespace-pre text-[#c8d9ff] sm:text-[18px]">
              {`•  ${article.date}   •   ${article.readTime}`}
            </span>
          </p>
          <SaveButton slug={article.slug} />
        </div>
      </div>
    </section>
  );
}
