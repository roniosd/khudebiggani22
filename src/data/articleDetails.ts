/**
 * Article detail pages — copy taken verbatim from Figma node 71:2413 ("article details").
 * Keep text here so the article components stay purely presentational.
 */

export type ArticleBlock =
  | { type: "section"; id: string; heading: string; /** Shorter label for the sidebar TOC. */ toc: string; paragraphs: string[] }
  | { type: "steps"; title: string; steps: { label: string; text: string; marker: string }[] }
  | { type: "video"; heading: string; image: string; kicker: string; title: string; duration: string; caption: string };

export type RelatedArticle = {
  title: string;
  excerpt: string;
  badge: string;
  image: string;
  tint: string;
  readTime: string;
  href: string;
};

export type ArticleDetail = {
  slug: string;
  breadcrumb: { label: string; href: string }[];
  title: string;
  author: string;
  date: string;
  readTime: string;
  hero: { src: string; alt: string; caption: string };
  intro: string;
  quickAnswer: { title: string; body: string };
  blocks: ArticleBlock[];
  takeaway: { title: string; body: string };
  sources: string[];
  tags: string[];
  /** Highlighted entry in the sidebar category list. */
  category: string;
  didYouKnow: string;
  related: { heading: string; subheading: string; items: RelatedArticle[] };
};

/** Sidebar "তোমার পছন্দের জগৎ" list (shared by every article); counts are computed from `articles`. */
export const articleCategories = [
  { label: "জীববিজ্ঞান ও প্রাণিজগৎ", href: "/categories/biology" },
  { label: "মহাকাশ ও জ্যোতির্বিদ্যা", href: "/categories/space" },
  { label: "মজার পদার্থ ও রসায়ন", href: "/categories/physics-chemistry" },
  { label: "মানবদেহ ও সাইকোলজি", href: "/categories/human-body" },
  { label: "রোবোটিক্স ও প্রযুক্তি", href: "/categories/robotics" },
  { label: "ঘরে বসে এক্সপেরিমেন্ট", href: "/categories/home-experiments" },
];

export const clubInvite = {
  title: "তোমার মনেও কি এমন প্রশ্ন আছে?",
  body: "কৌতূহল থেকেই শুরু হয় আবিষ্কার। বিজ্ঞান ক্লাবে বন্ধুদের সঙ্গে খুঁজে নাও উত্তর।",
  cta: "বিজ্ঞান ক্লাবে যোগ দাও",
  href: "/science-club",
};

export const articleDetails: ArticleDetail[] = [
  {
    slug: "bat-eyes",
    breadcrumb: [
      { label: "হোম", href: "/" },
      { label: "আর্কাইভ", href: "/#articles" },
      { label: "প্রাণিবিজ্ঞান", href: "/categories/biology" },
    ],
    title: "বাদুড়ের চোখ আছে কিন্তু চোখে দেখে না, এটা কি সত্য?",
    author: "ক্ষুদে বিজ্ঞানী টিম",
    date: "১৮ অক্টোবর ২০২৬",
    readTime: "৬ মিনিটের পড়া",
    hero: {
      src: "/images/article/bat-hanging.jpg",
      alt: "গাছের ডালে উল্টো হয়ে ঝুলে থাকা একটি বাদুড়",
      caption: "ছোট চোখ মানেই অন্ধ নয়—বাদুড়ের চোখও আলো গ্রহণ করে এবং দেখতে সাহায্য করে।",
    },
    intro:
      "সন্ধ্যা নামলেই আকাশে উড়তে দেখা যায় বাদুড়। অন্ধকারে এত দ্রুত উড়েও তারা গাছ বা দেয়ালে ধাক্কা খায় না! তাই অনেকেই বলে, “বাদুড়ের চোখ আছে, কিন্তু তারা চোখে দেখে না।” কথাটা কি ঠিক? চলো, বিজ্ঞানের চোখে খুঁজে দেখি উত্তর।",
    quickAnswer: {
      title: "ছোট্ট উত্তর: না, কথাটি সত্য নয়!",
      body: "বাদুড় অন্ধ নয়। তাদের কার্যকর চোখ আছে এবং তারা দেখতে পায়। অনেক প্রজাতি দেখার পাশাপাশি ইকোলোকেশনও ব্যবহার করে।",
    },
    blocks: [
      {
        type: "section",
        id: "do-bats-see",
        heading: "বাদুড় কি সত্যিই চোখে দেখে?",
        toc: "বাদুড় কি সত্যিই চোখে দেখে?",
        paragraphs: [
          "অবশ্যই! আমাদের মতো বাদুড়ের চোখও আলো শনাক্ত করে। তারা আশপাশের বস্তু, আলো-অন্ধকার ও চলাচল বুঝতে পারে। তবে সব প্রজাতির দৃষ্টিশক্তি এক নয়। অনেক ফলখেকো বাদুড়ের চোখ বেশ বড়; খাবার খুঁজতে তারা দৃষ্টি ও ঘ্রাণশক্তির ওপর অনেকটা নির্ভর করে।",
          "অনেক বাদুড় কম আলোতেও দেখতে পারে। তাই রাতে সক্রিয় থাকা মানেই চোখে না দেখা নয়। বরং চোখের সঙ্গে অন্য ইন্দ্রিয় মিলিয়ে তারা চারপাশের খবর সংগ্রহ করে।",
        ],
      },
      {
        type: "section",
        id: "echolocation",
        heading: "শব্দ দিয়ে পথ চেনা: ইকোলোকেশন",
        toc: "শব্দ দিয়ে পথ চেনা",
        paragraphs: [
          "অনেক বাদুড় খুব উঁচু কম্পাঙ্কের শব্দ তৈরি করে, যার বেশির ভাগই আমরা শুনতে পাই না। সেই শব্দ কোনো পোকা বা বস্তুর গায়ে লেগে প্রতিধ্বনি হয়ে ফিরে আসে। প্রতিধ্বনি ফিরতে কত সময় লাগল এবং শব্দ কীভাবে বদলাল, তা থেকে বাদুড় বস্তুটির দূরত্ব ও অবস্থান বুঝতে পারে। এই কৌশলের নাম ইকোলোকেশন।",
        ],
      },
      {
        type: "steps",
        title: "ব্যাপারটা ঘটে যেভাবে",
        steps: [
          { label: "শব্দ ছাড়ে", text: "বাদুড় শব্দ তৈরি করে", marker: "#e8f2ff" },
          { label: "প্রতিধ্বনি ফেরে", text: "বস্তুতে লেগে শব্দ ফেরত আসে", marker: "#f9d30c" },
          { label: "অবস্থান বোঝে", text: "ফিরে আসা শব্দ শোনে বাদুড়", marker: "#e8f2ff" },
        ],
      },
      {
        type: "video",
        heading: "ভিডিওতে দেখে নাও",
        image: "/images/article/bat-flight.jpg",
        kicker: "ক্ষুদে বিজ্ঞানী • ভিডিও ল্যাব",
        title: "অন্ধকারে বাদুড় কীভাবে পথ খুঁজে পায়?",
        duration: "০৩:২৪",
        caption: "শব্দ, প্রতিধ্বনি আর ছোট্ট এক রাতের অভিযানের গল্প।",
      },
      {
        type: "section",
        id: "are-all-bats-same",
        heading: "সব বাদুড় কি একই রকম?",
        toc: "সব বাদুড় কি একই রকম?",
        paragraphs: [
          "না। অনেক কীটভুক বাদুড় ইকোলোকেশনে খুব দক্ষ, কিন্তু সব বাদুড় এই কৌশল ব্যবহার করে না। বেশির ভাগ ফলখেকো বাদুড় দৃষ্টি ও ঘ্রাণের সাহায্যে খাবার খোঁজে। আবার কিছু ফলখেকো বাদুড় জিভ দিয়ে ক্লিক শব্দ তৈরি করে ইকোলোকেশন করে। তাই “সব বাদুড় শুধু শব্দ দিয়েই দেখে”—এ কথাও ঠিক নয়।",
        ],
      },
      {
        type: "section",
        id: "friend-of-nature",
        heading: "প্রকৃতির ছোট্ট বন্ধু",
        toc: "প্রকৃতির ছোট্ট বন্ধু",
        paragraphs: [
          "অনেক বাদুড় পোকামাকড় খেয়ে তাদের সংখ্যা নিয়ন্ত্রণে সাহায্য করে। কিছু প্রজাতি ফুলের পরাগায়ন ও বীজ ছড়ানোর কাজও করে। দূর থেকে তাদের দেখো, বিরক্ত কোরো না। আহত বা মাটিতে পড়ে থাকা বাদুড় কখনো খালি হাতে ধরবে না; বড়দের জানাও এবং বন্যপ্রাণী উদ্ধারকারীর সাহায্য নাও।",
        ],
      },
    ],
    takeaway: {
      title: "তাহলে মনে রাখি!",
      body: "বাদুড়ের চোখ আছে, তারা চোখে দেখেও। অনেক প্রজাতির জন্য ইকোলোকেশন বাড়তি এক অসাধারণ ক্ষমতা—চোখের বদলি নয়। প্রাণীর জগতে একেক প্রজাতির বেঁচে থাকার কৌশল একেক রকম!",
    },
    sources: [
      "Bat Conservation International — About Bats • Smithsonian — Bat Facts",
      "Encyclopaedia Britannica — Bat: Orientation",
    ],
    tags: ["#বাদুড়", "#প্রাণিজগৎ", "#ইকোলোকেশন"],
    category: "জীববিজ্ঞান ও প্রাণিজগৎ",
    didYouKnow: "বাদুড়ই একমাত্র স্তন্যপায়ী প্রাণী, যারা ডানা ঝাপটে সত্যিকারের উড়তে পারে!",
    related: {
      heading: "কৌতূহল থেমে থাকুক কেন?",
      subheading: "প্রাণিজগতের আরও কিছু মজার প্রশ্নের উত্তর খুঁজে দেখো।",
      items: [
        {
          title: "জোনাকিরা আলো জ্বালে কীভাবে?",
          excerpt: "ছোট্ট পোকাটির শরীরে আলো তৈরির পেছনে আছে দারুণ এক রাসায়নিক কৌশল।",
          badge: "প্রাণিবিজ্ঞান",
          image: "/images/article/related-firefly.jpg",
          tint: "#edffe2",
          readTime: "৪ মিনিটের পড়া",
          href: "#",
        },
        {
          title: "পিঁপড়ারা লাইন ধরে হাঁটে কেন?",
          excerpt: "চোখের সামনে পথ নেই, তবু ওরা ঠিকই চেনে রাস্তা। কীভাবে?",
          badge: "প্রাণিবিজ্ঞান",
          image: "/images/article/related-ant.jpg",
          tint: "#fffadf",
          readTime: "৫ মিনিটের পড়া",
          href: "#",
        },
        {
          title: "গিরগিটি কীভাবে গায়ের রং বদলায়?",
          excerpt: "রং বদলানোর আশ্চর্য ক্ষমতার পেছনের বিজ্ঞানটা জেনে নাও।",
          badge: "জীববিজ্ঞান",
          image: "/images/article/related-chameleon.jpg",
          tint: "#e8f2ff",
          readTime: "৪ মিনিটের পড়া",
          href: "#",
        },
      ],
    },
  },
];

export function getArticle(slug: string) {
  return articleDetails.find((a) => a.slug === slug);
}
