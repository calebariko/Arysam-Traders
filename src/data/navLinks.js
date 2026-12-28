export const navLinks = [
  { label: "home", to: "/" },
  { label: "about us", to: "/#about", isSection: true },
  { label: "resources", to: "/resources" },
  {
    label: "tools",
    items: [
      {
        label: "Digit Analysis",
        icon: "bars",
        href: "/tools/digits-analysis.html",
        description: "Live last-digit figures",
      },
      {
        label: "Trading Software",
        icon: "trend",
        href: "/tools/trading-software.html",
        description: "Digit strategies on your Deriv account",
      },
    ],
  },
  { label: "courses", to: "/courses" },
  { label: "contact", to: "#footer", isSection: true },
];