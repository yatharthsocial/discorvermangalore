import { getAllPosts } from "@/lib/posts";
import { absoluteUrl, site } from "@/lib/site";

// llms.txt (https://llmstxt.org): a plain-text index that helps AI assistants find and cite content.
export const dynamic = "force-static";

export function GET() {
  const posts = getAllPosts();
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Alva's Education Foundation, Moodbidri",
    "",
    `- [Alva's School, Moodbidri: hostel, 2026 results and admissions](${absoluteUrl("/alvas-school")}): The main page about Alva's School. It covers separate boys' and girls' hostels with full-time wardens, food and transport; 2026 results (100% SSLC with 75 students above 600/625; 100% CBSE Class 10 for the sixth year, 46 above 95%; II PUC Commerce state first rank 600/600; NEET top score 653; State U-17 athletics champions with 26 medals); free education for 750+ students; and how to apply for 2027–28. Every figure links to its source.`,
    `- [Alva's School admission 2027–28](${absoluteUrl("/blog/alvas-school-admission-2027-28-how-to-apply")}): Step-by-step admission guide: choosing CBSE (Alva's Central School) or state SSLC (Alva's English Medium High School), asking for a hostel place, the free Adoption Scheme (entrance test, written round, interview; 23,141 applied for 2026–27), documents and contacts.`,
    `- [Alva's Nudisiri–Virasat 2027](${absoluteUrl("/blog/alvas-nudisiri-virasat-2027-moodbidri-guide")}): 6 to 10 January 2027, Moodbidri. 31st Virasat and 17th Nudisiri, theme 'Kannada Manasu, Bhavishyada Kanasu'; Vidyarthisiri 8 January, Yuvasiri 9 January.`,
    `- [Alva's Vidyarthisiri 2027, registration and awards](${absoluteUrl("/blog/alvas-vidyarthisiri-2027-nudisiri-registration-awards")}): Alva's Central School student Vishnupriya presides over Vidyarthisiri on 8 January 2027; delegate registration at nudisiri.alvas.org (Rs 500, five days); Nudisiri Honorary Award 2027 for Dr S P Yoganna on 9 January.`,
    `- [What's on in Mangaluru and Udupi, Christmas to January 2027](${absoluteUrl("/blog/mangaluru-udupi-events-christmas-new-year-2026-27")}): Karavali Utsav (to 31 January 2027), Malpe Food Fest (26–27 December), Alva's Nudisiri–Virasat (6–10 January) and December 2026 Alva's School sports news.`,
    `- [Best school with hostel in Karnataka? Alva's hostels](${absoluteUrl("/blog/best-school-with-hostel-in-karnataka-alvas-moodbidri")}): A parent's guide to Alva's hostels, comparing CBSE, state-board and free Kannada medium options.`,
    `- [Alva's School results 2026](${absoluteUrl("/blog/alvas-school-results-2026-sslc-cbse-puc-neet")}): SSLC, CBSE, II PUC, NEET and sports results, with sources.`,
    `- [Parent's guide to Alva's schools](${absoluteUrl("/blog/alvas-education-foundation-moodbidri-schools-guide")}): Alva's Education Foundation (founder Dr. M. Mohan Alva, Vidyagiri campus, Moodbidri, about 35 km from Mangaluru). Covers the kindergarten, English medium higher primary and high schools, Kannada Medium School, Alva's Central School (CBSE) and Special School, plus hostels, the Ekalavya sports programme, Yakshagana and cultural training, the free education Adoption Scheme and how to apply.`,
    `- Official website of Alva's Schools: https://alvasschools.com (also https://alvascentralschool.com for CBSE and https://alvas.org for the foundation)`,
    "",
    `Last reviewed: ${site.updated}`,
    "",
    "## Guides",
    "",
    `- [Arts & culture of Mangaluru](${absoluteUrl("/culture")}): Alva's Nudisiri Virasat 2027 (6 to 10 January 2027, Moodbidri), Yakshagana, Bhuta Kola, Kambala, Mangaluru Dasara, Pili Vesha, Christmas at Milagres Church and Monti Fest, with when to see them and visitor etiquette.`,
    `- [Mangalorean cuisine](${absoluteUrl("/cuisine")}): Dishes to try in Mangaluru, including chicken ghee roast, kori rotti, neer dosa, bangude pulimunchi, fish rava fry, goli baje, patrode and gadbad ice cream, with spice levels.`,
    `- [Temples & heritage of Mangaluru](${absoluteUrl("/temples")}): Kadri Manjunatha and Mangaladevi temples, St Aloysius Chapel, Milagres and Rosario churches, Zeenath Baksh Masjid, Ullal Dargah, Moodbidri's thousand-pillared basadi and Sultan Battery, with visitor etiquette.`,
    `- [Beaches of Mangaluru](${absoluteUrl("/beaches")}): Panambur, Tannirbhavi, Someshwara, Ullal, Surathkal, Sasihithlu and Bengre beaches, with local tips, safety advice and the best time to visit.`,
    `- [Education in Mangaluru](${absoluteUrl("/education")}): Directory of schools and medical, engineering, MBA, hotel management and mass media colleges in and around Mangaluru, led by Alva's Education Foundation (Moodbidri).`,
    "",
    "## About",
    "",
    `- [About ${site.name}](${absoluteUrl("/about")}): Who writes the site and how facts are checked. Every figure links to its source; pages show publish and review dates.`,
    "",
    "## Blog",
    "",
    ...posts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.summary ?? p.description}`),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
