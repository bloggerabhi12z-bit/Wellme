// Shared Article type + category/tag helpers.
// The live articles now come from the `articles` table in the database;
// this file only owns the shape and a few reference constants.

export type ArticleSection =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "h4"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "callout"; variant: "tip" | "warning" | "note"; text: string }
  | { type: "youtube"; id: string; title?: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export interface ArticleFAQ {
  q: string;
  a: string;
}

export interface ArticleSource {
  title: string;
  url: string;
  publisher?: string;
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  category: string;
  readingTime: number;
  publishedAt: string;
  updatedAt: string;
  author: string;
  authorSlug: string;
  reviewer: string | null;
  reviewerCredentials: string | null;
  cover: string;
  keywords: string[];
  tags: string[];
  keyTakeaways: string[];
  faqs: ArticleFAQ[];
  sources: ArticleSource[];
  seoTitle: string | null;
  seoDescription: string | null;
  sections: ArticleSection[];
}

export interface CategoryDef {
  slug: string;
  name: string;
  description: string;
  intro: string;
}

export const CATEGORIES: CategoryDef[] = [
  {
    slug: "fitness",
    name: "Fitness",
    description: "Workouts, mobility, running and strength training that fits real life.",
    intro:
      "Practical, evidence-based fitness guides covering strength training, cardio, mobility, and habits that make exercise stick.",
  },
  {
    slug: "nutrition",
    name: "Nutrition",
    description: "Simple, sustainable eating for energy, weight, and long-term health.",
    intro:
      "Clear nutrition advice grounded in current science — no fad diets, no shame, no extreme rules.",
  },
  {
    slug: "mental-health",
    name: "Mental Health",
    description: "Stress, sleep, focus and resilience — for calmer days and better nights.",
    intro:
      "Guides on stress, anxiety, focus, and daily habits that protect your mental wellbeing.",
  },
  {
    slug: "weight-loss",
    name: "Weight Loss",
    description: "Healthy, sustainable fat loss without crash diets or gimmicks.",
    intro:
      "Evidence-based weight loss strategies that focus on sustainable habits, not shortcuts.",
  },
  {
    slug: "womens-health",
    name: "Women's Health",
    description: "PCOS, hormones, cycles, pregnancy and nutrition for women.",
    intro:
      "Women's health topics from hormonal balance and PCOS to pregnancy and nutrition, reviewed against reputable medical sources.",
  },
  {
    slug: "home-remedies",
    name: "Home Remedies",
    description: "Traditional, science-checked home remedies for everyday concerns.",
    intro:
      "Traditional home remedies for common ailments — with clear notes on what current research does and doesn't support.",
  },
  // Kept for backwards-compatibility with previously seeded articles
  {
    slug: "wellness",
    name: "Wellness",
    description: "Sleep, hydration and daily habits for a healthier life.",
    intro:
      "Wellness essentials — sleep, hydration, movement and the small daily habits that compound.",
  },
];

export function categoryFromName(name: string): CategoryDef | undefined {
  return CATEGORIES.find(
    (c) => c.name.toLowerCase() === name.toLowerCase() || c.slug === name.toLowerCase(),
  );
}

export function categoryBySlug(slug: string): CategoryDef | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
