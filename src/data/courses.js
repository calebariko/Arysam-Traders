export const courses = [
  {
    id: "synthetic-indices-trading",
    type: "Synthetic indices · Online course",
    name: "Advanced Trading Strategy",
    subtitle: "For the Rise & Fall contract on Deriv",
    description:
      "Learn what each indicator does, combine them into one setup, and know when to enter.",
    lessons: [
      "Introduction to the course",
      "Understanding each indicator's role",
      "Setting up the indicators for combined use",
      "Trading strategy using the combined indicators",
      "Additional tips for using the indicators together",
      "Entry strategy",
    ],
    bonuses: [
      "How to deal with psychology",
      "Risk management",
      "Money management",
    ],
    cover: "/images/courses.webp",
    coverAlt: "Cover of the Advanced Trading Strategy course book",
    to: "/courses",
  },
];

export const packageItems = [
  "Introduction to Deriv",
  "Dedicated bot",
  "Strategy",
  "Training",
];

export const packages = [
  {
    id: "entry",
    name: "Entry",
    price: "Ksh. 18K",
    includes: ["Introduction to Deriv", "Dedicated bot", "Strategy", "Training"],
  },
  {
    id: "intermediate",
    name: "Intermediate",
    price: "Ksh. 15K",
    includes: ["Dedicated bot", "Strategy", "Training"],
  },
  {
    id: "pro",
    name: "Pro",
    price: "Ksh. 10K",
    includes: ["Dedicated bot", "Strategy"],
  },
];