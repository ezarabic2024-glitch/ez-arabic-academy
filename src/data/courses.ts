export type CourseCategory = {
  slug: string;
  name: string;
  description: string;
};

export type Course = {
  slug: string;
  category: string;
  name: string;
  shortName: string;
  detailImage: string;
  description: string;
  shortDescription: string;
  icon: string;
  features: string[];
  audience: string[];
};

export const courseCategories: CourseCategory[] = [
  {
    slug: "arabic",
    name: "Arabic",
    description:
      "Build practical Arabic skills through personalized one-to-one learning.",
  },
  {
    slug: "quran",
    name: "Quran",
    description:
      "Develop your Quran reading, memorization, and deeper connection with the Quran.",
  },
  {
    slug: "tajweed",
    name: "Tajweed",
    description:
      "Improve your Quran recitation through structured Tajweed learning and practice.",
  },
  {
    slug: "islamic-studies",
    name: "Islamic Studies",
    description:
      "Build essential Islamic knowledge through clear and personalized lessons.",
  },
];

export const courses: Course[] = [
  {
    slug: "arabic-reading",
    category: "arabic",
    name: "Arabic Reading",
    shortName: "Reading",
    detailImage: "/images/course-details/arabic-reading.jpg",
    description:
      "Build a strong foundation in Arabic reading through a clear and gradual learning path.",
    shortDescription:
      "Learn Arabic letters, vowels, reading patterns, and essential reading skills through guided practice and engaging activities.",
    icon: "ع",
    features: [
      "Arabic Letters",
      "Short Vowels",
      "Long Vowels",
      "Sukoon, Shaddah & Tanween",
      "Guided Reading Practice",
      "Arabic Text & Quran Reading",
    ],
    audience: [
      "Complete beginners",
      "Children and adults",
      "Learners building Arabic reading skills",
      "Students who want to strengthen Quran reading",
    ],
  },

  {
    slug: "arabic-conversation",
    category: "arabic",
    name: "Arabic Conversation",
    shortName: "Conversation",
    detailImage: "/images/course-details/arabic-conversation.jpg",
    description:
      "Develop practical Arabic communication skills through personalized conversation-based lessons.",
    shortDescription:
      "Build confidence speaking Arabic through practical conversations, vocabulary, listening practice, and topics relevant to your everyday needs.",
    icon: "ع",
    features: [
      "Everyday Conversations",
      "Speaking Practice",
      "Useful Vocabulary",
      "Listening & Response",
      "Pronunciation & Fluency",
      "Personalized Topics",
    ],
    audience: [
      "Beginners and intermediate learners",
      "Children and adults",
      "Learners who want to speak Arabic",
      "Students improving everyday communication",
    ],
  },

  {
    slug: "understanding-the-quran",
    category: "arabic",
    name: "Understanding the Qur'an",
    shortName: "Understanding the Qur'an",
    detailImage: "/images/course-details/understanding-quran.jpg",
    description:
      "Build the Arabic vocabulary and language patterns that help you understand the Qur'an in its original language.",
    shortDescription:
      "Study high-frequency Qur'anic vocabulary, understand words in context, explore roots and patterns, and apply what you learn to real Qur'anic verses.",
    icon: "ق",
    features: [
      "High-Frequency Qur'anic Vocabulary",
      "Words in Context",
      "Qur'anic Roots",
      "Verb Patterns & Forms",
      "Review & Practice",
      "Application with Qur'anic Verses",
    ],
    audience: [
      "Learners who can already read the Qur'an",
      "Intermediate Arabic learners",
      "Students seeking deeper Qur'an understanding",
      "Learners building Qur'anic Arabic skills",
    ],
  },

  {
    slug: "quran-reading",
    category: "quran",
    name: "Quran Reading",
    shortName: "Quran Reading",
    detailImage: "/images/course-details/quran-reading.jpg",
    description:
      "Learn and improve your Quran reading through personalized guidance and regular practice.",
    shortDescription:
      "Develop more confident and accurate Quran reading with personalized lessons focused on reading, pronunciation, and guided practice.",
    icon: "ق",
    features: [
      "Quran Reading",
      "Pronunciation",
      "Reading Practice",
      "Guided Correction",
      "Confidence & Fluency",
    ],
    audience: [
      "Children and adults",
      "Beginners learning to read the Quran",
      "Learners improving their Quran reading",
      "Students seeking regular reading practice",
    ],
  },

  {
    slug: "quran-memorization",
    category: "quran",
    name: "Quran Memorization",
    shortName: "Memorization",
    detailImage: "/images/course-details/quran-memorization.jpg",
    description:
      "Memorize the Quran with personalized support, structured revision, and consistent practice.",
    shortDescription:
      "Build and strengthen your Quran memorization through a structured learning routine, guided revision, and personalized teacher feedback.",
    icon: "ح",
    features: [
      "New Memorization",
      "Daily Revision",
      "Recitation Practice",
      "Progress Guidance",
      "Personalized Memorization Plan",
    ],
    audience: [
      "Children and adults",
      "New memorization students",
      "Learners continuing their Hifz journey",
      "Students who need structured revision",
    ],
  },

  {
    slug: "ijazah",
    category: "quran",
    name: "Ijazah",
    shortName: "Ijazah",
    detailImage: "/images/course-details/ijazah.jpg",
    description:
      "A structured Quran learning path for students working toward an Ijazah under qualified supervision.",
    shortDescription:
      "Develop accurate Quran recitation through guided study, regular correction, and structured preparation for an Ijazah pathway.",
    icon: "إ",
    features: [
      "Quran Recitation",
      "Regular Correction",
      "Structured Revision",
      "Recitation Development",
      "Ijazah Preparation",
    ],
    audience: [
      "Advanced Quran learners",
      "Students with strong Quran reading skills",
      "Learners pursuing an Ijazah pathway",
    ],
  },

  {
    slug: "tajweed",
    category: "tajweed",
    name: "Tajweed",
    shortName: "Tajweed",
    detailImage: "/images/course-details/tajweed.jpg",
    description:
      "Learn Tajweed rules and apply them correctly through guided Quran recitation practice.",
    shortDescription:
      "Study essential Tajweed rules, pronunciation, and Makharij while applying them directly through practical Quran recitation.",
    icon: "ت",
    features: [
      "Tajweed Rules",
      "Makharij",
      "Correct Pronunciation",
      "Recitation Practice",
      "Practical Application",
    ],
    audience: [
      "Quran learners",
      "Students improving their recitation",
      "Beginners studying Tajweed",
      "Learners seeking structured Tajweed practice",
    ],
  },

  {
    slug: "what-every-muslim-child-should-know",
    category: "islamic-studies",
    name: "What Every Muslim Child Should Know",
    shortName: "Muslim Child",
    detailImage: "/images/course-details/muslim-child.jpg",
    description:
      "A structured Islamic studies program that introduces children to essential knowledge every young Muslim should learn.",
    shortDescription:
      "Help children build a strong foundation in essential Islamic knowledge through age-appropriate lessons, clear explanations, and practical learning.",
    icon: "م",
    features: [
      "Essential Islamic Knowledge",
      "Faith & Beliefs",
      "Worship & Practice",
      "Islamic Manners",
      "Practical Everyday Learning",
    ],
    audience: [
      "Muslim children",
      "Young learners building Islamic knowledge",
      "Families seeking structured Islamic education",
    ],
  },

  {
    slug: "islamic-studies",
    category: "islamic-studies",
    name: "Islamic Studies",
    shortName: "Islamic Studies",
    detailImage: "/images/course-details/islamic-studies.jpg",
    description:
      "Explore essential Islamic knowledge through clear, structured, and personalized lessons.",
    shortDescription:
      "Learn about Islamic beliefs, worship, the Prophetic biography, manners, and essential knowledge for everyday life.",
    icon: "إ",
    features: [
      "Islamic Beliefs",
      "Worship & Practice",
      "Prophetic Biography",
      "Islamic Manners & Character",
      "Essential Islamic Knowledge",
    ],
    audience: [
      "Children and adults",
      "Beginners",
      "Students building foundational Islamic knowledge",
      "Learners seeking structured Islamic education",
    ],
  },
];

export const getCourseBySlug = (slug: string) =>
  courses.find((course) => course.slug === slug);

export const getCoursesByCategory = (categorySlug: string) =>
  courses.filter((course) => course.category === categorySlug);

export const getCategoryBySlug = (slug: string) =>
  courseCategories.find((category) => category.slug === slug);