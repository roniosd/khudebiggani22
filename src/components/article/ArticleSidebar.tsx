/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { articleCategories, clubInvite, type ArticleDetail } from "@/data/articleDetails";
import { articlesIn } from "@/data/categoryUtils";
import { Reveal } from "@/components/ui/Reveal";
import { TableOfContents } from "./TableOfContents";

/** Figma: "Explore sidebar" (71:2568) — 416px column, 28px between cards. */
export function ArticleSidebar({ article }: { article: ArticleDetail }) {
  const toc = article.blocks.flatMap((b) => (b.type === "section" ? [{ id: b.id, label: b.toc }] : []));

  return (
    <aside className="flex w-full shrink-0 flex-col gap-7 xl:w-[416px]">
      <TableOfContents items={toc} />

      <Reveal>
        <nav aria-labelledby="cat-heading" className="flex flex-col gap-5 rounded-[16px] border border-line p-6 sm:p-7">
          <p id="cat-heading" className="text-[22px] font-semibold text-heading lg:text-[26px]">
            তোমার পছন্দের জগৎ
          </p>
          <ul className="flex flex-col gap-5">
            {articleCategories.map((cat) => {
              const active = cat.label === article.category;
              return (
                <li key={cat.label}>
                  <Link
                    href={cat.href}
                    aria-current={active ? "page" : undefined}
                    className={`group flex items-center justify-between gap-3 rounded-[8px] px-3 py-2 transition-colors duration-300 ${
                      active ? "bg-tint-blue" : "bg-white hover:bg-tint-sky"
                    }`}
                  >
                    <span
                      className={`text-[18px] transition-transform duration-300 ease-out-soft group-hover:translate-x-1 lg:text-[20px] ${
                        active ? "font-semibold text-brand-blue" : "text-copy group-hover:text-brand-blue"
                      }`}
                    >
                      {cat.label}
                    </span>
                    <span className="text-[17px] text-subtle lg:text-[18px]">
                      {/* Real number of articles in the category (the Figma counts were sample data). */}
                      {articlesIn(cat.href.split("/").pop() ?? "").length.toLocaleString("bn-BD")}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Reveal>

      <Reveal>
        <div className="group flex flex-col gap-4 rounded-[16px] bg-tint-yellow p-6 sm:p-7">
          <img
            src="/images/article/lightbulb.svg"
            alt=""
            width={36}
            height={36}
            className="transition-transform duration-500 ease-out-soft group-hover:-rotate-12 group-hover:scale-110"
          />
          <p className="text-[22px] font-semibold text-heading lg:text-[26px]">জানতে কি?</p>
          <p className="text-[19px] leading-[1.65] text-copy lg:text-[22px]">{article.didYouKnow}</p>
        </div>
      </Reveal>

      <Reveal>
        <div className="flex flex-col items-start gap-[18px] rounded-[16px] bg-tint-blue p-6 sm:p-7">
          <p className="text-[24px] leading-[1.4] font-semibold text-brand-navy lg:text-[28px]">{clubInvite.title}</p>
          <p className="text-[19px] leading-[1.6] text-copy lg:text-[21px]">{clubInvite.body}</p>
          <Link
            href={clubInvite.href}
            className="group inline-flex items-center gap-3 rounded-full bg-brand-blue px-[22px] py-3 text-[18px] font-semibold text-white transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(0,96,255,0.7)] lg:text-[19px]"
          >
            {clubInvite.cta}
            <img
              src="/images/article/arrow-white-18.svg"
              alt=""
              width={18}
              height={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Reveal>
    </aside>
  );
}
