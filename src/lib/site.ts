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
  // The person (or team) behind the articles. Shown on /about, in every article byline and in Article schema.
  // A real, named author with a short bio and profile links is a strong trust signal for Google and AI answers.
  author: {
    name: "Vidyakashi Team",
    // e.g. "Editor, Vidyakashi". Leave empty to hide.
    jobTitle: "",
    bio: "We are a small team writing practical, sourced guides to Mangaluru and to Alva's Education Foundation in Moodbidri for parents, students and visitors.",
    // Public profiles of the author (LinkedIn, Instagram, X…). Used as sameAs in schema.
    sameAs: [] as string[],
  },
  // Public contact address for readers and corrections. Leave empty to hide.
  contactEmail: "",
  // State any relationship with institutions the site writes about (e.g. Alva's Education Foundation).
  // Leave empty to hide. Google rewards clear disclosure.
  disclosure: "",
};

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();
