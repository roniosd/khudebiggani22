import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articleDetails, getArticle } from "@/data/articleDetails";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { ArticleIntro } from "@/components/article/ArticleIntro";
import { ArticleBody } from "@/components/article/ArticleBody";
import { ArticleSidebar } from "@/components/article/ArticleSidebar";
import { RelatedArticles } from "@/components/article/RelatedArticles";

export function generateStaticParams() {
  return articleDetails.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/articles/[slug]">): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return {
    title: `${article.title} — ক্ষুদে বিজ্ঞানী`,
    description: article.quickAnswer.body,
  };
}

/** Figma: "article details" (71:2413). */
export default async function ArticlePage({ params }: PageProps<"/articles/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  return (
    <>
      <SiteHeader />
      <main>
        <ArticleIntro article={article} />
        {/* Figma "Article and discovery": 960 article + 64 gap + 416 sidebar, pt 56, pb 80 */}
        <div className="px-4 pt-10 pb-16 sm:pt-14 sm:pb-20 min-[1480px]:px-0">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-14 xl:flex-row xl:items-start xl:gap-16">
            <ArticleBody article={article} />
            <ArticleSidebar article={article} />
          </div>
        </div>
        <RelatedArticles related={article.related} />
      </main>
      <SiteFooter />
    </>
  );
}
