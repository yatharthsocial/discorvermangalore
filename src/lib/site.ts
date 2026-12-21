// Central site config. Update these values for the client.
export const site = {
  name: "Vidyakashi",
  title: "Discover Mangaluru: Mangalore Guide & Alva's School, Moodbidri",
  description:
    "Guide to Mangaluru (Mangalore) and Alva's Education Foundation, Moodbidri: Alva's schools and colleges, beaches, temples, Kambala and festivals, Mangalorean food and practical tips.",
  // Last content review. Bump this when the site content is refreshed (used in the sitemap and structured data).
  updated: "2026-12-21",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "en_IN",
  logo: "/vidyakashilogo.png",
  twitter: "", // e.g. "@vidyakashi"
  sameAs: [] as string[], // social profile URLs, used in Organization schema
  author: {
    name: "Vidyakashi Team",
  },
};

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();
