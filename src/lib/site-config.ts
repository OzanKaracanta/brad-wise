export const siteConfig = {
  name: "Brad Wise",
  title: "Brad Wise — Dealer Operator, Podcaster & Lifelong Student of Success",
  description:
    "Operator of Ferman Chevrolet, host of the Wise Up Podcast, and a lifelong student of leadership, mindset, and automotive growth.",
  url: "https://bradwise.com",
  tagline: "Dealer Operator · Podcaster · Musician · Lifelong Student of Success",
  dealership: "Ferman Chevrolet",
  dealershipAward: "8-time Chevrolet Dealer of the Year",
} as const;

export const wiseUpPodcast = {
  name: "Wise Up Podcast",
  thumbnail: "/images/wise-up-podcast-thumbnail.png",
  applePodcastsUrl:
    "https://podcasts.apple.com/us/podcast/wise-up-podcast/id1683043029",
  rssFeedUrl: "https://anchor.fm/s/deed5538/podcast/rss",
} as const;

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/podcast", label: "Podcast" },
  { href: "/library", label: "Library" },
  { href: "/playbook", label: "Playbook" },
  { href: "/consulting", label: "Consulting" },
  { href: "/music", label: "Music" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerLinks = {
  explore: [
    { href: "/about", label: "About Brad" },
    { href: "/podcast", label: "Wise Up Podcast" },
    { href: "/library", label: "Success Library" },
    { href: "/playbook", label: "The Playbook" },
  ],
  connect: [
    { href: "/consulting", label: "Consulting" },
    { href: "/music", label: "Music" },
    { href: "/contact", label: "Contact" },
  ],
} as const;
