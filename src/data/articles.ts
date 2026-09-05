export type Article = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
};

export const articles: Article[] = [
  {
    slug: "how-to-start-learning-arabic",
    category: "Arabic Learning",
    title: "How to Start Learning Arabic as a Beginner",
    excerpt:
      "A practical starting point for learners who want to build strong Arabic foundations step by step.",
    image: "/images/articles/arabic-learning.jpg",
    readTime: "5 min read",
  },
  {
    slug: "building-a-quran-reading-routine",
    category: "Quran Learning",
    title: "How to Build a Consistent Quran Reading Routine",
    excerpt:
      "Simple ways to make Quran reading a meaningful and consistent part of your daily routine.",
    image: "/images/articles/quran-learning.jpg",
    readTime: "4 min read",
  },
  {
    slug: "why-tajweed-matters",
    category: "Tajweed",
    title: "Why Learning Tajweed Matters",
    excerpt:
      "Understand the value of Tajweed and how learning its principles can improve your Quran recitation.",
    image: "/images/articles/tajweed.jpg",
    readTime: "5 min read",
  },
];