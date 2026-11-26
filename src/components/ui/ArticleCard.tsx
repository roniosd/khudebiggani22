/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Article } from "@/data/content";
import { TopicBadge } from "./TopicBadge";

/**
 * Article card from the landing grid ("কি? কেন? কিভাবে?"): photo + topic badge on the left,
 * tinted text panel on the right. Also used by /categories/[slug].
 */
export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={article.slug ? `/articles/${article.slug}` : "/#articles"}
      className="group relative flex h-auto min-h-[401px] flex-col overflow-hidden rounded-[16px] transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-24px_rgba(16,24,65,0.35)] sm:flex-row"
      style={{ backgroundColor: article.tint }}
    >
      <span className="relative block h-[260px] shrink-0 overflow-hidden rounded-t-[16px] bg-[#b94040] sm:h-auto sm:w-[346px] sm:rounded-tr-none sm:rounded-l-[16px]">
        {article.images.map((src) => (
          <img
            key={src}
            src={src}
            alt=""
            className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-110"
          />
        ))}
        <TopicBadge topic={article.topic} size={article.badgeSize} className="absolute top-6 left-6" />
      </span>

      <span className="flex flex-col gap-[47px] px-8 pt-[42px] pb-8 sm:w-[342px] sm:pr-0">
        <span className="flex flex-col gap-[19px]">
          <span className="text-[26px] leading-[1.35] font-medium text-ink sm:w-[278px]">{article.title}</span>
          <span className="block h-[159px] overflow-hidden text-[18px] leading-[1.47] font-medium text-body sm:w-[278px]">
            {article.body.map((p) => (
              <span key={p} className="block">
                {p}
              </span>
            ))}
          </span>
        </span>
        <span className="flex items-center gap-1.5 text-[18px] leading-[1.47] font-medium whitespace-nowrap">
          <span className="text-body">লেখক:</span>
          <span className="text-brand-blue underline-offset-4 group-hover:underline">{article.author}</span>
        </span>
      </span>
    </Link>
  );
}
