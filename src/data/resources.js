export const bots = [
  {
    name: "Arysam Auto Bot",
    contract: "Other",
    fileId: "1pss4i0zkz80klzEA_fiozr8j5qQpSeX5",
  },
  {
    name: "Arysam Even Odd Bot",
    contract: "Even/Odd",
    fileId: "192I4NJxWl4cpL-GZnTCC00vC3Wz1fQI4",
  },
  {
    name: "Arysam Rise Fall Bot",
    contract: "Rise/Fall",
    fileId: "1nfsuOYW0eHS0w3CzHyctdRDHYqEamTwb",
  },
  {
    name: "Arysam Call Put Bot",
    contract: "Call/Put",
    fileId: "1LdE_LUlZKPyVVvXWSd52DKUwa5Am8HhO",
  },
  {
    name: "Arysam Differs Bot",
    contract: "Differs",
    fileId: "1e7AlsSbT45xakX-Ufb3Kg6_650HCSqhR",
  },
  {
    name: "Arysam Digits Bot",
    contract: "Digits",
    fileId: "1qHWzx2NgGIpdfeLsiIwMOKJMmwJKnRkf",
  },
  {
    name: "Arysam Dollar Maker Bot",
    contract: "Other",
    fileId: "1BJW1E1Xg0tPTV7YxzBN93bD4aafg1OaJ",
  },
  {
    name: "Arysam Higher Lower Bot",
    contract: "Higher/Lower",
    fileId: "12jZyS-GmZKILc02VVEvFrAToDZCOOIZh",
  },
  {
    name: "Arysam Higher Lower Updated Bot",
    contract: "Higher/Lower",
    fileId: "1fpAsuToI-RU8cu106Ex4HydfauVyA1p4",
  },
  {
    name: "Arysam Over Under Bot",
    contract: "Over/Under",
    fileId: "1AmvER5MLXRTZjM3caQ_H4rcqz1qE6kpb",
  },
  {
    name: "Arysam Small Account Bot",
    contract: "Other",
    fileId: "1oZI-GZTVpxzcvs1IK5Kqt7lbiFQllpSX",
  },
];

export const strategies = [
  {
    name: "Even Odd Strategies by Arysam",
    contract: "Even/Odd",
    fileId: "12I6pl-czyxU0Gl-OUMboOKRKVPaNWuAd",
  },
  {
    name: "Rise Fall Strategy by Arysam",
    contract: "Rise/Fall",
    fileId: "1q_wlx9rdkP0O5JTKtkv0XW7lcy0HTCoJ",
  },
  {
    name: "Rise Fall Strategy 2 by Arysam",
    contract: "Rise/Fall",
    fileId: "1AY5SEovSgp7JFVLjvUkknv5M9h7Asu9Q",
  },
  {
    name: "Over Under Strategies by Arysam",
    contract: "Over/Under",
    fileId: "1nHUGcDr18eXvPsgRm6Jp0KxHAEOQ1aj7",
  },
  {
    name: "Over 2 by Arysam",
    contract: "Over/Under",
    fileId: "13I_datzSjPEWoTqZUsqN-_PduzZFFT2K",
  },
];

// The two tool pages are added to public/tools/
export const tools = [
  {
    name: "Arysam Digits Analysis Tool",
    href: "/tools/digits-analysis.html",
    description: "Live last-digit figures across 18 markets. No login needed.",
  },
  {
    name: "Arysam Trading Software",
    href: "/tools/trading-software.html",
    description: "Runs the Arysam digit strategies on your Deriv account.",
  },
];

// used for the card ids and for the links on the Home page
export const toSlug = (name) => name.toLowerCase().replaceAll(" ", "-");

export const resourceTabs = [
  { id: "bots", label: "Bots" },
  { id: "strategies", label: "Strategies" },
  { id: "tools", label: "Tools" },
];

export const filters = ["All", "Rise/Fall", "Higher/Lower", "Digits", "Other"];

// which filter button each contract belongs to
export const filterGroups = {
  "Rise/Fall": "Rise/Fall",
  "Higher/Lower": "Higher/Lower",
  "Even/Odd": "Digits",
  "Over/Under": "Digits",
  Differs: "Digits",
  Digits: "Digits",
  "Call/Put": "Other",
  Other: "Other",
};

export const STRATEGY_PASSWORD = "Arysam254";

export const botSteps = [
  "Open Deriv Bot and go to Bot Builder.",
  "Click Import, choose Local, then Continue.",
  "Select the XML file you downloaded and open it.",
];