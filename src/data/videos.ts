/**
 * Video Lab — copy taken verbatim from Figma node 152:2 ("Video Lab").
 *
 * `youtube` accepts any YouTube link (watch?v=, youtu.be/, /shorts/, /embed/) or a bare 11-char id.
 * Paste the real links here; while a link is empty the player shows a "coming soon" message.
 */

export type Video = {
  id: string;
  youtube: string;
  title: string;
  description: string;
  category: VideoCategory;
  /** Card label (the featured cards use their own wording). */
  label: string;
  thumbnail: string;
  duration: string;
  tint: string;
  author: string;
  /** ISO date — used for the "সর্বশেষ" sort. */
  published: string;
  featured?: boolean;
};

export const videoCategories = [
  "সব ভিডিও",
  "প্রাণিজগৎ",
  "মহাকাশ",
  "মজার বিজ্ঞান",
  "মানবদেহ",
  "প্রযুক্তি",
  "এক্সপেরিমেন্ট",
] as const;

export type VideoCategory = Exclude<(typeof videoCategories)[number], "সব ভিডিও">;

const team = "ক্ষুদে বিজ্ঞানী টিম";
const thumb = {
  batFlight: "/images/article/bat-flight.jpg",
  batHanging: "/images/article/bat-hanging.jpg",
  firefly: "/images/article/related-firefly.jpg",
  ant: "/images/article/related-ant.jpg",
  chameleon: "/images/article/related-chameleon.jpg",
};

export const videos: Video[] = [
  {
    id: "bat-navigation",
    youtube: "",
    title: "অন্ধকারে বাদুড় কীভাবে পথ খুঁজে পায়?",
    description: "শব্দ আর প্রতিধ্বনির এক আশ্চর্য জগৎ ঘুরে দেখো।",
    category: "প্রাণিজগৎ",
    label: "প্রাণিজগৎ",
    thumbnail: thumb.batFlight,
    duration: "০৩:২৪",
    tint: "#e8f2ff",
    author: team,
    published: "2026-10-20",
    featured: true,
  },
  {
    id: "firefly-glow",
    youtube: "",
    title: "জোনাকির ছোট্ট শরীরে আলো জ্বলে কীভাবে?",
    description: "প্রকৃতির নিজস্ব আলো তৈরির পেছনের মজার বিজ্ঞান।",
    category: "মজার বিজ্ঞান",
    label: "মজার বিজ্ঞান",
    thumbnail: thumb.firefly,
    duration: "০৪:১২",
    tint: "#fffadf",
    author: team,
    published: "2026-10-19",
    featured: true,
  },
  {
    id: "ant-lines",
    youtube: "",
    title: "পিঁপড়ারা লাইন ধরে হাঁটে কেন?",
    description: "গন্ধের অদৃশ্য পথ ধরে ছোট্ট এক অভিযান।",
    category: "প্রাণিজগৎ",
    label: "প্রাণিজগৎ",
    thumbnail: thumb.ant,
    duration: "০৫:১০",
    tint: "#fffadf",
    author: team,
    published: "2026-10-16",
  },
  {
    id: "chameleon-colour",
    youtube: "",
    title: "গিরগিটি কীভাবে গায়ের রং বদলায়?",
    description: "রং বদলের রহস্যটা কি শুধু লুকিয়ে থাকা?",
    category: "প্রাণিজগৎ",
    label: "প্রাণিজগৎ",
    thumbnail: thumb.chameleon,
    duration: "০৪:৩৬",
    tint: "#e8f2ff",
    author: team,
    published: "2026-10-14",
  },
  {
    id: "bat-eyes",
    youtube: "",
    title: "বাদুড়ের চোখ আছে, তবু কি দেখে না?",
    description: "চেনা এক কথার সত্যি-মিথ্যা খুঁজে দেখি।",
    category: "প্রাণিজগৎ",
    label: "প্রাণিজগৎ",
    thumbnail: thumb.batHanging,
    duration: "০৩:৫২",
    tint: "#edffe2",
    author: team,
    published: "2026-10-12",
  },
  {
    id: "cold-light",
    youtube: "",
    title: "জোনাকির আলো গরম হয় না কেন?",
    description: "ঠান্ডা আলোর পেছনে লুকিয়ে আছে বিজ্ঞান।",
    category: "মজার বিজ্ঞান",
    label: "মজার বিজ্ঞান",
    thumbnail: thumb.firefly,
    duration: "০৪:১২",
    tint: "#edffe2",
    author: team,
    published: "2026-10-10",
  },
  {
    id: "echo",
    youtube: "",
    title: "শব্দ ফিরে আসে কীভাবে?",
    description: "বাদুড়ের সঙ্গে বুঝে নাও প্রতিধ্বনির খেলা।",
    category: "মজার বিজ্ঞান",
    label: "মজার বিজ্ঞান",
    thumbnail: thumb.batFlight,
    duration: "০৩:২৪",
    tint: "#fffadf",
    author: team,
    published: "2026-10-08",
  },
  {
    id: "upside-down",
    youtube: "",
    title: "গাছের ডালে উল্টো হয়ে থাকে কেন?",
    description: "বাদুড়ের অদ্ভুত বিশ্রামের সহজ ব্যাখ্যা।",
    category: "প্রাণিজগৎ",
    label: "প্রাণিজগৎ",
    thumbnail: thumb.batHanging,
    duration: "০৪:০৮",
    tint: "#e8f2ff",
    author: team,
    published: "2026-10-06",
  },
];

export const playlists = [
  {
    title: "প্রাণিজগতের বিস্ময়",
    description: "ছোট্ট প্রাণীদের অসাধারণ সব কৌশল।",
    count: "৬টি ভিডিও",
    cover: thumb.chameleon,
    tint: "#e8f2ff",
    /** YouTube playlist link — placeholder until the channel playlists exist. */
    href: "#",
  },
  {
    title: "আলোর মজার বিজ্ঞান",
    description: "জোনাকির আলো থেকে রঙের রহস্য।",
    count: "৩টি ভিডিও",
    cover: thumb.firefly,
    tint: "#fffadf",
    href: "#",
  },
  {
    title: "শব্দের দুনিয়ায় অভিযান",
    description: "শব্দ, প্রতিধ্বনি আর বাদুড়ের পথচলা।",
    count: "৪টি ভিডিও",
    cover: thumb.batFlight,
    tint: "#edffe2",
    href: "#",
  },
];

/** Extracts the 11-character video id from any common YouTube URL (or returns a bare id). */
export function youtubeId(input: string): string | null {
  const s = input.trim();
  if (!s) return null;
  if (/^[\w-]{11}$/.test(s)) return s;
  try {
    const url = new URL(s);
    if (url.hostname.endsWith("youtu.be")) return url.pathname.slice(1, 12) || null;
    const v = url.searchParams.get("v");
    if (v) return v.slice(0, 11);
    const m = url.pathname.match(/\/(?:embed|shorts|live|v)\/([\w-]{11})/);
    return m ? m[1] : null;
  } catch {
    return null;
  }
}
