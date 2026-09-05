export type NavigationItem = {
  label: string;
  href: string;
};

export type NavigationGroup = {
  label: string;
  items: NavigationItem[];
};

export const mainNavigation: NavigationItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Courses",
    href: "/courses",
  },
  {
    label: "Pricing",
    href: "/pricing",
  },
  {
    label: "Articles",
    href: "/articles",
  },
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const coursesNavigation: NavigationGroup = {
  label: "Courses",
  items: [
    {
      label: "Arabic",
      href: "/courses/arabic",
    },
    {
      label: "Quran",
      href: "/courses/quran",
    },
    {
      label: "Tajweed",
      href: "/courses/tajweed",
    },
    {
      label: "Islamic Studies",
      href: "/courses/islamic-studies",
    },
  ],
};

export const pricingNavigation: NavigationItem = {
  label: "Pricing",
  href: "/pricing",
};

export const primaryCta: NavigationItem = {
  label: "Book a Free Trial",
  href: "/free-trial",
};

export const footerNavigation = {
  quickLinks: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Courses",
      href: "/courses",
    },
    {
      label: "Pricing",
      href: "/pricing",
    },
    {
      label: "Articles",
      href: "/articles",
    },
    {
      label: "About Us",
      href: "/about",
    },
    {
      label: "FAQ",
      href: "/faq",
    },
    {
      label: "Contact",
      href: "/contact",
    },
  ],

  courseLinks: coursesNavigation.items,

  policyLinks: [
    {
      label: "Terms & Policies",
      href: "/policies/terms",
    },
    {
      label: "Payments & Refunds",
      href: "/policies/payments-refunds",
    },
    {
      label: "Privacy Policy",
      href: "/policies/privacy",
    },
  ],
} as const;