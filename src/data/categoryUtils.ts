import { articles, categories } from "./content";

export type Category = (typeof categories)[number];

export const categoryHref = (slug: string) => `/categories/${slug}`;

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export const categoryByTitle = (title: string) => categories.find((c) => c.title === title);

/** Articles of a category, newest first. */
export const articlesIn = (slug: string) =>
  articles.filter((a) => a.category === slug).sort((a, b) => b.date.localeCompare(a.date));

const monthFmt = new Intl.DateTimeFormat("bn-BD", { month: "long", year: "numeric", timeZone: "UTC" });

/** Groups articles by month ("অক্টোবর ২০২৬"), keeping newest-first order. */
export function byMonth<T extends { date: string }>(list: T[]) {
  const groups: { key: string; label: string; items: T[] }[] = [];
  for (const item of list) {
    const key = item.date.slice(0, 7);
    let g = groups.find((x) => x.key === key);
    if (!g) {
      g = { key, label: monthFmt.format(new Date(`${item.date}T00:00:00Z`)), items: [] };
      groups.push(g);
    }
    g.items.push(item);
  }
  return groups;
}
