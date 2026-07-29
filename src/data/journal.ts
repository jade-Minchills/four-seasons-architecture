import { placeholder } from "@/lib/images";

export type JournalEntry = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: ReturnType<typeof placeholder>;
};

export const journalEntries: JournalEntry[] = [
  {
    slug: "designing-for-climate",
    title: "Designing for Climate, Not Just Style",
    date: "March 2026",
    excerpt: "Why we start every project with sun path and prevailing wind studies before a single elevation is drawn.",
    image: placeholder("journal-climate", 1600, 1200),
  },
  {
    slug: "adaptive-reuse-lessons",
    title: "What Adaptive Reuse Teaches You About New Buildings",
    date: "November 2025",
    excerpt: "Lessons from Linden Street Studio on working with, rather than against, existing structure.",
    image: placeholder("journal-reuse", 1600, 1200),
  },
  {
    slug: "material-honesty",
    title: "A Case for Material Honesty",
    date: "July 2025",
    excerpt: "On letting materials weather, age, and show their age rather than disguising them.",
    image: placeholder("journal-materials", 1600, 1200),
  },
  {
    slug: "small-details-large-buildings",
    title: "Small Details, Large Buildings",
    date: "February 2025",
    excerpt: "How the same attention to a door reveal scales up to a 3,700 square metre office building.",
    image: placeholder("journal-details", 1600, 1200),
  },
];
