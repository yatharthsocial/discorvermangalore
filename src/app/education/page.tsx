import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type {
  BreadcrumbList,
  CollectionPage,
  EducationalOrganization,
  FAQPage,
  ItemList,
} from "schema-dts";
import logo from "@/assets/dm-logo.png";
import { EducationDirectory } from "@/components/EducationDirectory";
import { JsonLd } from "@/components/JsonLd";
import { alvas as alvasInfo, latestUpdates, results2026 } from "@/lib/alvas";
import { faqs, forFilter, institutions } from "@/lib/education";
import { absoluteUrl, site } from "@/lib/site";

const description =
  "Schools and colleges in and around Mangaluru, led by Alva's School, Moodbidri, one of Karnataka's best-known schools with hostel: separate boys' and girls' hostels, 100% SSLC and CBSE results in 2026, admissions 2027–28, plus medical, engineering and MBA colleges.";

const hostelGuideHref = "/blog/best-school-with-hostel-in-karnataka-alvas-moodbidri";

const reviewedLabel = new Date(site.updated).toLocaleDateString("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

const hostelPoints = [
  "Separate hostels for boys and girls, with full-time wardens",
  "Food, school buses and CCTV across campus",
  "Supervised evening study: coaching, IIT and remedial classes",
  "Sport coaching on campus with 45+ Ekalavya coaches",
  "CBSE (Alva's Central School) or state syllabus (SSLC)",
  "Free hostel and education for 750+ students (Adoption Scheme)",
];

const guideHref = "/blog/alvas-education-foundation-moodbidri-schools-guide";

const alvas = institutions.find((i) => i.id === "alvas-education-foundation");

export const metadata: Metadata = {
  // Kept to ~60 characters (without the site-name suffix) so Google shows it in full.
  title: {
    absolute: "Education in Mangaluru | Alva's School & Hostels, Moodbidri",
  },
  description,
  keywords: [
    "education in Mangaluru",
    "schools in Mangaluru",
    "medical colleges in Mangalore",
    "engineering colleges in Mangalore",
    "MBA colleges in Mangalore",
    "hotel management colleges in Mangalore",
    "mass media colleges in Mangalore",
    "Alva's Education Foundation",
    "Alva's Moodbidri",
    "Alva's school",
    "Alva's Central School",
    "Alva's English Medium High School",
    "Alva's Kannada Medium School",
    "Alva's hostel",
    "Alva's admission 2027",
    "best schools in Karnataka",
    "best school with hostel in Karnataka",
    "best hostel facility school in Karnataka",
    "best boarding school in Karnataka",
    "residential school near Mangalore",
    "best residential schools in Karnataka",
    "best schools near Mangalore",
    "schools in Moodbidri",
    "CBSE schools in Dakshina Kannada",
  ],
  alternates: { canonical: "/education" },
  openGraph: {
    type: "website",
    url: "/education",
    title: "Education in Mangaluru: schools and colleges",
    description,
    images: alvas?.image ? [{ url: alvas.image.src }] : undefined,
  },
};

export default function EducationPage() {
  const url = absoluteUrl("/education");
  const ordered = forFilter("all");

  const organizations: EducationalOrganization[] = ordered.map((i) => ({
    "@type": "EducationalOrganization",
    "@id": `${url}#${i.id}`,
    name: i.name,
    ...(i.summary ? { description: i.summary } : {}),
    ...(i.website ? { url: i.website } : {}),
    ...(i.image ? { image: absoluteUrl(i.image.src) } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: i.area,
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
  }));

  const list: ItemList = {
    "@type": "ItemList",
    "@id": `${url}#institutions`,
    name: "Educational institutions in and around Mangaluru",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: ordered.map((i, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: { "@id": `${url}#${i.id}` },
    })),
  };

  const page: CollectionPage = {
    "@type": "CollectionPage",
    "@id": `${url}#page`,
    name: "Education in Mangaluru",
    description,
    url,
    dateModified: new Date(site.updated).toISOString(),
    inLanguage: "en-IN",
    mainEntity: { "@id": `${url}#institutions` },
    about: institutions
      .filter((i) => i.featured)
      .map((i) => ({ "@id": `${url}#${i.id}` })),
    publisher: { "@id": absoluteUrl("/#organization") },
  };

  const breadcrumbs: BreadcrumbList = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Education & Universities",
        item: url,
      },
    ],
  };

  const faqPage: FAQPage = {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div className="bg-brand-sand text-neutral-700">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [page, breadcrumbs, list, ...organizations, faqPage],
        }}
      />

      {/* Top bar */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-8 lg:px-12">
        <Link href="/" aria-label="Discover Mangaluru home">
          <Image
            src={logo}
            alt="Discover Mangaluru"
            sizes="160px"
            className="h-9 w-auto"
            preload
          />
        </Link>
        <Link
          href="/#about"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy/70 transition-colors hover:text-brand-orange"
        >
          <ArrowLeft aria-hidden className="size-4" />
          Back
        </Link>
      </header>

      {/* Intro */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-8 sm:pt-12 lg:px-12">
        <nav aria-label="Breadcrumb" className="text-sm text-brand-navy/60">
          <Link href="/" className="hover:text-brand-orange">
            Home
          </Link>{" "}
          / <span className="text-brand-navy">Education & Universities</span>
        </nav>

        <h1 className="mt-6">
          <span className="relative z-10 block font-script text-6xl leading-none text-brand-teal sm:text-7xl lg:text-8xl">
            Learn
          </span>
          <span className="relative -mt-3 block max-w-4xl text-balance font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight text-brand-orange sm:-mt-5 sm:text-5xl lg:text-6xl">
            Education & universities in Mangaluru
          </span>
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed sm:text-xl">
          Mangaluru and the wider Dakshina Kannada district are one of
          India&apos;s best-known education hubs. Browse schools and colleges
          for medicine, engineering, MBA, hotel management and mass media, all
          in one place.
        </p>

        <p className="mt-4 max-w-3xl leading-relaxed">
          Leading the list is{" "}
          <strong className="text-brand-navy">
            Alva&apos;s Education Foundation
          </strong>{" "}
          in Moodbidri, which runs English and Kannada medium schools, Alva&apos;s
          Central School (CBSE), hostels and colleges on one campus.{" "}
          <Link
            href="/alvas-school"
            className="font-semibold text-brand-orange underline underline-offset-4 hover:text-brand-teal"
          >
            See Alva&apos;s hostels, 2026 results and admissions
          </Link>{" "}
          or read our{" "}
          <Link
            href={guideHref}
            className="font-semibold text-brand-orange underline underline-offset-4 hover:text-brand-teal"
          >
            parent&apos;s guide to Alva&apos;s schools
          </Link>
          .
        </p>
        <p className="mt-3 text-sm text-brand-navy/60">
          Last reviewed{" "}
          <time dateTime={site.updated}>{reviewedLabel}</time>
        </p>
      </section>

      {/* Featured: Alva's School, best-known school with hostel in Karnataka */}
      <section
        aria-labelledby="alvas-heading"
        className="bg-brand-navy px-4 py-16 text-white sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-orange">
            Featured · Admissions 2027–28 open
          </p>
          <h2
            id="alvas-heading"
            className="mt-3 max-w-3xl text-balance font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl"
          >
            Looking for the best school with hostel in Karnataka?
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-white/85">
            Karnataka has no official ranking, but one campus comes up again and
            again with parents:{" "}
            <strong className="text-white">Alva&apos;s School</strong> on the
            Vidyagiri campus of Alva&apos;s Education Foundation in Moodbidri,
            about 35 km from Mangaluru.
          </p>

          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-brand-orange">
                Hostel facilities
              </h3>
              <ul className="mt-4 space-y-2">
                {hostelPoints.map((p) => (
                  <li key={p} className="flex gap-2 leading-relaxed">
                    <span aria-hidden className="text-brand-orange">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <Link
                  href={hostelGuideHref}
                  className="rounded-full bg-brand-orange px-5 py-2.5 font-semibold text-white hover:bg-brand-teal"
                >
                  Hostel guide &amp; 10-point checklist
                </Link>
                <Link
                  href="/blog/alvas-school-admission-2027-28-how-to-apply"
                  className="rounded-full px-5 py-2.5 font-semibold ring-1 ring-white/40 hover:ring-brand-orange"
                >
                  How to apply for 2027–28
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-brand-orange">
                2026 results
              </h3>
              <dl className="mt-4 grid grid-cols-2 gap-4">
                {results2026.slice(0, 4).map((r) => (
                  <div key={r.label} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <dt className="text-sm text-white/70">{r.label}</dt>
                    <dd className="mt-1 font-display text-2xl font-bold text-white">{r.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs text-white/60">
                Sources and details on the{" "}
                <Link href="/alvas-school" className="underline underline-offset-4">
                  Alva&apos;s School hub
                </Link>
                .
              </p>
            </div>
          </div>

          <h3 className="mt-12 font-display text-lg font-semibold uppercase tracking-wide text-brand-orange">
            Latest from Alva&apos;s
          </h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {latestUpdates.slice(0, 3).map((u) => (
              <li key={u.title} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">{u.label}</p>
                <Link href={u.href} className="mt-2 block font-semibold leading-snug hover:text-brand-orange">
                  {u.title}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-10 text-sm text-white/80">
            Official websites:{" "}
            <a href={alvasInfo.websites.schools} className="font-semibold text-brand-orange underline underline-offset-4">
              Alva&apos;s Schools, Moodbidri
            </a>{" "}
            ·{" "}
            <a href={alvasInfo.websites.centralSchool} className="underline underline-offset-4">
              Alva&apos;s Central School (CBSE)
            </a>{" "}
            ·{" "}
            <a href={alvasInfo.websites.scholarship} className="underline underline-offset-4">
              Free Adoption Scheme
            </a>
          </p>
        </div>
      </section>

      {/* Directory */}
      <section
        aria-labelledby="directory-heading"
        className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-8 lg:px-12"
      >
        <h2
          id="directory-heading"
          className="mb-5 font-display text-sm font-semibold uppercase tracking-[0.3em] text-brand-teal"
        >
          Find an institution
        </h2>
        <EducationDirectory />
      </section>

      {/* FAQ */}
      <section
        aria-labelledby="faq-heading"
        className="bg-white px-4 py-20 sm:px-8"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="faq-heading"
            className="font-display text-3xl font-bold uppercase tracking-tight text-brand-navy sm:text-4xl"
          >
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details
                key={f.question}
                className="group rounded-2xl bg-brand-sand p-5 ring-1 ring-black/5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-brand-navy">
                  {f.question}
                  <span
                    aria-hidden
                    className="text-xl text-brand-orange transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
