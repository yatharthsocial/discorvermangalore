import { ArrowLeft, ArrowUpRight, BedDouble, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type {
  BreadcrumbList,
  FAQPage,
  ItemList,
  School,
  WebPage,
} from "schema-dts";
import logo from "@/assets/dm-logo.png";
import campusImg from "@/assets/institutions/alvas-school.jpg";
import { JsonLd } from "@/components/JsonLd";
import {
  alvas,
  faqs,
  freeEducation,
  hostelFacts,
  latestUpdates,
  results2026,
  schools,
} from "@/lib/alvas";
import { absoluteUrl } from "@/lib/site";

const path = "/alvas-school";
const title = "Alva's School Moodbidri: Admission 2027–28, Hostel & 2026 Results";
const description =
  "Alva's School, Moodbidri, near Mangaluru: how to apply for 2027–28, separate hostels for boys and girls, 100% SSLC and CBSE results in 2026, free education for 750+ students and Nudisiri–Virasat (6–10 Jan 2027).";
const reviewedLabel = "24 December 2026";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "Alva's School",
    "Alva's School Moodbidri",
    "Alva's Education Foundation",
    "Alva's hostel",
    "Alva's Central School",
    "Alva's English Medium High School",
    "Alva's admission 2027",
    "Alva's School admission 2027-28",
    "Alva's Adoption Scheme",
    "Alva's Nudisiri Virasat 2027",
    "Alva's results 2026",
    "best school with hostel in Karnataka",
    "best residential school in Karnataka",
    "top schools in Karnataka",
    "best school in Mangalore",
    "school with hostel near Mangalore",
    "CBSE school with hostel Karnataka",
    "free residential school Karnataka",
  ],
  alternates: { canonical: path },
  openGraph: {
    type: "article",
    url: path,
    title,
    description,
    modifiedTime: alvas.reviewed,
    images: [{ url: campusImg.src, alt: "Alva's Schools building on the Vidyagiri campus, Moodbidri" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [campusImg.src] },
};

const quickAnswer =
  "Alva's School is the school group of Alva's Education Foundation on its Vidyagiri campus in Moodbidri, about 35 km from Mangaluru, Karnataka. Families can choose Alva's Central School (CBSE) or Alva's English Medium High School (state SSLC), both with separate hostels for boys and girls. In 2026 the schools recorded 100% results in SSLC and CBSE Class 10, and Alva's athletes won the State U-17 athletics title. More than 750 students study free of charge, with hostel and food, at Alva's Kannada Medium School.";

export default function AlvasSchoolPage() {
  const url = absoluteUrl(path);

  const school: School = {
    "@type": "School",
    "@id": `${url}#school`,
    name: alvas.shortName,
    alternateName: [
      "Alva's Schools, Moodbidri",
      "Alva's Education Foundation Schools",
      "Alva's School Moodubidire",
    ],
    description: quickAnswer,
    url: alvas.websites.schools,
    sameAs: [
      alvas.websites.schools,
      alvas.websites.foundation,
      alvas.websites.centralSchool,
    ],
    image: absoluteUrl(campusImg.src),
    telephone: alvas.telephone,
    email: alvas.email,
    address: { "@type": "PostalAddress", ...alvas.address },
    parentOrganization: {
      "@type": "EducationalOrganization",
      name: alvas.name,
      url: alvas.websites.foundation,
      foundingDate: String(alvas.foundingYear),
      founder: { "@type": "Person", name: alvas.founder },
    },
    areaServed: ["Mangaluru", "Dakshina Kannada", "Karnataka"],
    amenityFeature: hostelFacts.map((h) => ({
      "@type": "LocationFeatureSpecification",
      name: h.title,
      value: true,
    })),
    award: results2026.map((r) => `${r.label}: ${r.detail}`),
    subOrganization: schools.map((s) => ({
      "@type": "School",
      name: s.name,
      ...(s.website ? { url: s.website } : {}),
    })),
  };

  const page: WebPage = {
    "@type": "WebPage",
    "@id": `${url}#page`,
    url,
    name: title,
    description,
    inLanguage: "en-IN",
    dateModified: new Date(alvas.reviewed).toISOString(),
    about: { "@id": `${url}#school` },
    mainEntity: { "@id": `${url}#school` },
    primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(campusImg.src) },
    publisher: { "@id": absoluteUrl("/#organization") },
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["#quick-answer"] },
    citation: [
      ...results2026.map((r) => r.source.url),
      freeEducation.source.url,
      "https://alvas.org/aef/",
      alvas.websites.centralSchoolFacilities,
    ],
  };

  const schoolList: ItemList = {
    "@type": "ItemList",
    "@id": `${url}#schools`,
    name: "Schools run by Alva's Education Foundation in Moodbidri",
    itemListElement: schools.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      ...(s.website ? { url: s.website } : {}),
    })),
  };

  const breadcrumbs: BreadcrumbList = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Education", item: absoluteUrl("/education") },
      { "@type": "ListItem", position: 3, name: "Alva's School, Moodbidri", item: url },
    ],
  };

  const faqPage: FAQPage = {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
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
          "@graph": [page, school, schoolList, breadcrumbs, faqPage],
        }}
      />

      {/* Top bar */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-8 lg:px-12">
        <Link href="/" aria-label="Discover Mangaluru home">
          <Image src={logo} alt="Discover Mangaluru" sizes="160px" className="h-9 w-auto" preload />
        </Link>
        <Link
          href="/education"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy/70 transition-colors hover:text-brand-orange"
        >
          <ArrowLeft aria-hidden className="size-4" />
          Education
        </Link>
      </header>

      {/* Intro */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-8 sm:pt-12 lg:px-12">
        <nav aria-label="Breadcrumb" className="text-sm text-brand-navy/60">
          <Link href="/" className="hover:text-brand-orange">Home</Link> /{" "}
          <Link href="/education" className="hover:text-brand-orange">Education</Link> /{" "}
          <span className="text-brand-navy">Alva&apos;s School</span>
        </nav>

        <h1 className="mt-6">
          <span className="relative z-10 block font-script text-6xl leading-none text-brand-teal sm:text-7xl lg:text-8xl">
            Study &amp; stay
          </span>
          <span className="relative -mt-3 block max-w-4xl text-balance font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight text-brand-orange sm:-mt-5 sm:text-5xl lg:text-6xl">
            Alva&apos;s School, Moodbidri: hostel, results &amp; admissions
          </span>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <aside
              id="quick-answer"
              className="rounded-2xl bg-white p-6 ring-1 ring-black/5"
            >
              <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-brand-teal">
                Quick answer
              </p>
              <p className="mt-3 text-lg leading-relaxed">{quickAnswer}</p>
            </aside>
            <p className="mt-4 text-sm text-brand-navy/60">
              Last reviewed <time dateTime={alvas.reviewed}>{reviewedLabel}</time>. Every
              figure on this page links to its source.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={alvas.websites.schools}
                className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-2.5 font-semibold text-white transition-colors hover:bg-brand-navy"
              >
                Visit Alva&apos;s Schools website <ArrowUpRight aria-hidden className="size-4" />
              </a>
              <a
                href={alvas.websites.foundation}
                className="inline-flex items-center gap-2 rounded-full border border-brand-navy/20 bg-white px-5 py-2.5 font-semibold text-brand-navy transition-colors hover:border-brand-orange hover:text-brand-orange"
              >
                Alva&apos;s Education Foundation <ArrowUpRight aria-hidden className="size-4" />
              </a>
              <a
                href={alvas.websites.centralSchool}
                className="inline-flex items-center gap-2 rounded-full border border-brand-navy/20 bg-white px-5 py-2.5 font-semibold text-brand-navy transition-colors hover:border-brand-orange hover:text-brand-orange"
              >
                Alva&apos;s Central School (CBSE) <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <Image
              src={campusImg}
              alt="Aerial view of the Alva's Schools building and tree-lined roads on the Vidyagiri campus in Moodbidri"
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="h-auto w-full rounded-2xl object-cover shadow-lg"
              preload
            />
          </div>
        </div>
      </section>

      {/* What's new */}
      <section aria-labelledby="updates-heading" className="mx-auto max-w-6xl px-4 pb-16 sm:px-8 lg:px-12">
        <h2
          id="updates-heading"
          className="font-display text-2xl font-bold uppercase tracking-tight text-brand-navy sm:text-3xl"
        >
          What&apos;s new at Alva&apos;s School
        </h2>
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {latestUpdates.map((u) => (
            <li key={u.href + u.title} className="flex flex-col rounded-2xl bg-white p-6 ring-1 ring-black/5">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-brand-teal">{u.label}</p>
              <h3 className="mt-2 font-semibold text-brand-navy">{u.title}</h3>
              <p className="mt-2 flex-1 leading-relaxed">{u.text}</p>
              <Link href={u.href} className="mt-4 text-sm font-semibold text-brand-orange underline underline-offset-4">
                Read more
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Results */}
      <section aria-labelledby="results-heading" className="bg-white px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <h2
            id="results-heading"
            className="font-display text-3xl font-bold uppercase tracking-tight text-brand-navy sm:text-4xl"
          >
            Alva&apos;s results and achievements in 2026
          </h2>
          <p className="mt-3 max-w-3xl text-lg">
            Board results, entrance exams and sport from the 2025–26 school year, as reported in the news.
          </p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results2026.map((r) => (
              <li key={r.label} className="flex flex-col rounded-2xl bg-brand-sand p-6 ring-1 ring-black/5">
                <p className="font-display text-4xl font-bold text-brand-orange">{r.value}</p>
                <h3 className="mt-1 font-semibold text-brand-navy">{r.label}</h3>
                <p className="mt-3 flex-1 leading-relaxed">{r.detail}</p>
                <a
                  href={r.source.url}
                  rel="noopener"
                  className="mt-4 text-sm text-brand-navy/60 underline underline-offset-4 hover:text-brand-orange"
                >
                  Source: {r.source.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Schools */}
      <section aria-labelledby="schools-heading" className="mx-auto max-w-6xl px-4 py-20 sm:px-8 lg:px-12">
        <h2
          id="schools-heading"
          className="font-display text-3xl font-bold uppercase tracking-tight text-brand-navy sm:text-4xl"
        >
          Which schools does Alva&apos;s run?
        </h2>
        <p className="mt-3 max-w-3xl text-lg">
          All of these schools are on one campus in Moodbidri. After Class 10, students can go on to
          Alva&apos;s PU College and then Alva&apos;s degree, engineering, medical and ayurveda colleges.
        </p>
        <div className="mt-8 overflow-x-auto rounded-2xl bg-white ring-1 ring-black/5">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-brand-navy text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">School</th>
                <th scope="col" className="px-4 py-3 font-semibold">Board</th>
                <th scope="col" className="px-4 py-3 font-semibold">Hostel</th>
                <th scope="col" className="px-4 py-3 font-semibold">Highlights</th>
              </tr>
            </thead>
            <tbody>
              {schools.map((s) => (
                <tr key={s.name} className="border-t border-black/5 align-top">
                  <th scope="row" className="px-4 py-3 font-semibold text-brand-navy">
                    {s.website ? (
                      <a href={s.website} className="hover:text-brand-orange">{s.name}</a>
                    ) : (
                      s.name
                    )}
                    {s.medium && <span className="block font-normal text-brand-navy/60">{s.medium} medium</span>}
                  </th>
                  <td className="px-4 py-3">{s.board}</td>
                  <td className="px-4 py-3">{s.hostel}</td>
                  <td className="px-4 py-3">{s.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Hostel */}
      <section aria-labelledby="hostel-heading" className="bg-brand-navy px-4 py-20 text-white sm:px-8">
        <div className="mx-auto max-w-6xl">
          <BedDouble aria-hidden className="size-10 text-brand-orange" />
          <h2
            id="hostel-heading"
            className="mt-4 font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl"
          >
            Is Alva&apos;s the best school with hostel in Karnataka?
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/80">
            Karnataka has no official ranking of residential schools. Many families from across the state still
            choose Alva&apos;s because the whole campus is built around its hostels. Students live, study, train
            and perform in one place, from kindergarten to professional college. Here is what the hostels offer.
          </p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {hostelFacts.map((h) => (
              <li key={h.title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                <Check aria-hidden className="size-5 text-brand-orange" />
                <h3 className="mt-3 font-semibold">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-white/75">{h.text}</p>
                <a
                  href={h.source.url}
                  className="mt-3 inline-block text-xs text-white/50 underline underline-offset-4 hover:text-white"
                >
                  Source: {h.source.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-white/70">
            Before you decide, visit the campus, see the hostel rooms and dining hall, and ask about fees, study
            hours and how often you can visit. Read our{" "}
            <Link href="/blog/best-school-with-hostel-in-karnataka-alvas-moodbidri" className="font-semibold text-white underline underline-offset-4">
              hostel guide for parents
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Free education */}
      <section aria-labelledby="free-heading" className="mx-auto max-w-6xl px-4 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              id="free-heading"
              className="font-display text-3xl font-bold uppercase tracking-tight text-brand-navy sm:text-4xl"
            >
              Does Alva&apos;s offer free education?
            </h2>
            <p className="mt-4 text-lg leading-relaxed">{freeEducation.text}</p>
            <p className="mt-4 leading-relaxed">
              Alva&apos;s also supports differently abled students and children from tribal communities. Its
              Ekalavya sports programme selects talented athletes for free education, food and accommodation.
            </p>
            <a
              href={freeEducation.source.url}
              className="mt-4 inline-block text-sm text-brand-navy/60 underline underline-offset-4 hover:text-brand-orange"
            >
              Source: {freeEducation.source.label}
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4 self-start lg:col-span-5">
            <div className="rounded-2xl bg-white p-6 ring-1 ring-black/5">
              <p className="font-display text-4xl font-bold text-brand-orange">{freeEducation.students}</p>
              <p className="mt-1 text-sm">students studying free, with hostel and food</p>
            </div>
            <div className="rounded-2xl bg-white p-6 ring-1 ring-black/5">
              <p className="font-display text-4xl font-bold text-brand-orange">{freeEducation.applicants2026}</p>
              <p className="mt-1 text-sm">applicants for 2026–27</p>
            </div>
          </div>
        </div>
      </section>

      {/* Admissions */}
      <section aria-labelledby="apply-heading" className="bg-white px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <h2
            id="apply-heading"
            className="font-display text-3xl font-bold uppercase tracking-tight text-brand-navy sm:text-4xl"
          >
            How to apply to Alva&apos;s School for 2027–28
          </h2>
          <ol className="mt-8 list-decimal space-y-4 pl-6 text-lg leading-relaxed marker:font-bold marker:text-brand-orange">
            <li>
              <strong>Choose a board.</strong> Pick CBSE at{" "}
              <a href={alvas.websites.centralSchool} className="text-brand-orange underline underline-offset-4">Alva&apos;s Central School</a>,
              the state syllabus at{" "}
              <a href={alvas.websites.englishHighSchool} className="text-brand-orange underline underline-offset-4">Alva&apos;s English Medium High School</a>,
              or Kannada medium with free education.
            </li>
            <li>
              <strong>Check admissions</strong> on the official website,{" "}
              <a href={alvas.websites.schools} className="text-brand-orange underline underline-offset-4">alvasschools.com</a>. For the free Kannada medium seats, apply for the
              Adoption Scheme at{" "}
              <a href={alvas.websites.scholarship} className="text-brand-orange underline underline-offset-4">scholarship.alvas.org</a>.
            </li>
            <li><strong>Ask for a hostel place</strong> when you apply, if your child will live on campus.</li>
            <li>
              <strong>Keep documents ready:</strong> birth certificate, transfer certificate, last marks card and
              Aadhaar. See the full checklist in our{" "}
              <Link href="/blog/alvas-school-admission-2027-28-how-to-apply" className="text-brand-orange underline underline-offset-4">Alva&apos;s admission 2027–28 guide</Link>.
            </li>
            <li>
              <strong>Call the office</strong> on <a href="tel:+918258238104" className="text-brand-orange underline underline-offset-4">08258-238104</a> or
              email <a href={`mailto:${alvas.email}`} className="text-brand-orange underline underline-offset-4">{alvas.email}</a>.
            </li>
            <li>
              <strong>Visit Moodbidri.</strong> It is an easy day trip from Mangaluru. Time your visit for{" "}
              <Link href="/blog/alvas-nudisiri-virasat-2027-moodbidri-guide" className="text-brand-orange underline underline-offset-4">Alva&apos;s Nudisiri–Virasat, 6–10 January 2027</Link>,
              to see student life at its liveliest.
            </li>
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <h2
            id="faq-heading"
            className="font-display text-3xl font-bold uppercase tracking-tight text-brand-navy sm:text-4xl"
          >
            Alva&apos;s School: frequently asked questions
          </h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details key={f.question} className="group rounded-2xl bg-white p-5 ring-1 ring-black/5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-brand-navy">
                  <h3>{f.question}</h3>
                  <span aria-hidden className="text-xl text-brand-orange transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>

          <h2 className="mt-16 font-display text-xl font-bold uppercase tracking-tight text-brand-navy">
            More guides
          </h2>
          <ul className="mt-4 space-y-2">
            <li><Link href="/blog/alvas-school-admission-2027-28-how-to-apply" className="text-brand-orange underline underline-offset-4">Alva&apos;s School admission 2027–28: how to apply</Link></li>
            <li><Link href="/blog/alvas-nudisiri-virasat-2027-moodbidri-guide" className="text-brand-orange underline underline-offset-4">Alva&apos;s Nudisiri–Virasat 2027: dates, theme and what to see</Link></li>
            <li><Link href="/blog/alvas-vidyarthisiri-2027-nudisiri-registration-awards" className="text-brand-orange underline underline-offset-4">Alva&apos;s Vidyarthisiri 2027: Alva&apos;s Central School student to preside, registration and awards</Link></li>
            <li><Link href="/blog/best-school-with-hostel-in-karnataka-alvas-moodbidri" className="text-brand-orange underline underline-offset-4">Best school with hostel in Karnataka? A parent&apos;s guide to Alva&apos;s hostels</Link></li>
            <li><Link href="/blog/alvas-school-results-2026-sslc-cbse-puc-neet" className="text-brand-orange underline underline-offset-4">Alva&apos;s School results 2026: SSLC, CBSE, II PUC, NEET and sport</Link></li>
            <li><Link href="/blog/alvas-education-foundation-moodbidri-schools-guide" className="text-brand-orange underline underline-offset-4">Alva&apos;s Education Foundation: a parent&apos;s guide to Alva&apos;s schools</Link></li>
            <li><Link href="/education" className="text-brand-orange underline underline-offset-4">All schools and colleges in Mangaluru</Link></li>
          </ul>
        </div>
      </section>
    </div>
  );
}
