import { ArrowLeft, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { AboutPage, BreadcrumbList, Person } from "schema-dts";
import logo from "@/assets/dm-logo.png";
import { JsonLd } from "@/components/JsonLd";
import { alvas } from "@/lib/alvas";
import { absoluteUrl, site } from "@/lib/site";

const path = "/about";
const title = `About ${site.name}: who we are and how we check facts`;
const description = `${site.name} writes sourced guides to Mangaluru and to Alva's School, Moodbidri. Learn who writes them, how every figure is checked, how often pages are reviewed and how to send a correction.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: path, title, description },
};

const standards = [
  {
    title: "Every figure has a source",
    text: "Results, dates and numbers link to the news report or official page they come from, such as Daijiworld, Vartha Bharati, Pingara, Udayavani or the institution's own website.",
  },
  {
    title: "Official websites come first",
    text: `For admissions, fees and dates we send readers to the official source: ${alvas.websites.schools.replace("https://", "")}, ${alvas.websites.centralSchool.replace("https://", "")} and ${alvas.websites.foundation.replace("https://", "")} for Alva's.`,
  },
  {
    title: "Pages are dated and reviewed",
    text: "Each guide shows when it was published and last reviewed. We update pages when new results, admission notices or event dates are announced.",
  },
  {
    title: "No guesses",
    text: "If a date or figure has not been officially announced, we say so and tell you where to check, instead of guessing.",
  },
  {
    title: "Corrections are welcome",
    text: "If something is wrong or out of date, tell us and we will fix it and update the review date.",
  },
];

export default function AboutPageRoute() {
  const url = absoluteUrl(path);

  const author: Person = {
    "@type": "Person",
    "@id": absoluteUrl("/about#author"),
    name: site.author.name,
    url,
    description: site.author.bio,
    ...(site.author.jobTitle ? { jobTitle: site.author.jobTitle } : {}),
    ...(site.author.sameAs.length ? { sameAs: site.author.sameAs } : {}),
    worksFor: { "@id": absoluteUrl("/#organization") },
    knowsAbout: ["Mangaluru", "Alva's Education Foundation", "Alva's School, Moodbidri", "Schools in Karnataka"],
  };

  const page: AboutPage = {
    "@type": "AboutPage",
    "@id": `${url}#page`,
    url,
    name: title,
    description,
    inLanguage: "en-IN",
    dateModified: new Date(site.updated).toISOString(),
    about: { "@id": absoluteUrl("/#organization") },
    mainEntity: { "@id": absoluteUrl("/about#author") },
    publisher: { "@id": absoluteUrl("/#organization") },
  };

  const breadcrumbs: BreadcrumbList = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "About", item: url },
    ],
  };

  return (
    <div className="bg-brand-sand text-neutral-700">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [page, author, breadcrumbs] }} />

      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-8 lg:px-12">
        <Link href="/" aria-label="Discover Mangaluru home">
          <Image src={logo} alt="Discover Mangaluru" sizes="160px" className="h-9 w-auto" preload />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy/70 transition-colors hover:text-brand-orange"
        >
          <ArrowLeft aria-hidden className="size-4" />
          Home
        </Link>
      </header>

      <section className="mx-auto max-w-3xl px-4 pb-20 pt-8 sm:px-8 sm:pt-12">
        <nav aria-label="Breadcrumb" className="text-sm text-brand-navy/60">
          <Link href="/" className="hover:text-brand-orange">Home</Link> /{" "}
          <span className="text-brand-navy">About</span>
        </nav>

        <h1 className="mt-6 font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight text-brand-orange sm:text-5xl">
          About {site.name}
        </h1>
        <p className="mt-6 text-lg leading-relaxed">
          {site.name} is a guide to Mangaluru (Mangalore) and to{" "}
          <Link href="/alvas-school" className="text-brand-orange underline underline-offset-4">
            Alva&apos;s School and Alva&apos;s Education Foundation in Moodbidri
          </Link>
          . We write for parents choosing a school, students planning their next step and visitors exploring the
          coast: the city&apos;s <Link href="/beaches" className="underline underline-offset-4">beaches</Link>,{" "}
          <Link href="/temples" className="underline underline-offset-4">temples</Link>,{" "}
          <Link href="/culture" className="underline underline-offset-4">culture</Link> and{" "}
          <Link href="/cuisine" className="underline underline-offset-4">food</Link>.
        </p>

        <h2 id="author" className="mt-14 font-display text-2xl font-bold uppercase tracking-tight text-brand-navy">
          Who writes {site.name}
        </h2>
        <div className="mt-5 rounded-2xl bg-white p-6 ring-1 ring-black/5">
          <p className="text-lg font-semibold text-brand-navy">{site.author.name}</p>
          {site.author.jobTitle && <p className="text-sm text-brand-navy/60">{site.author.jobTitle}</p>}
          <p className="mt-3 leading-relaxed">{site.author.bio}</p>
          {site.author.sameAs.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {site.author.sameAs.map((u) => (
                <li key={u}>
                  <a href={u} rel="me noopener" className="text-brand-orange underline underline-offset-4">
                    {new URL(u).hostname.replace(/^www\./, "")}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <h2 className="mt-14 font-display text-2xl font-bold uppercase tracking-tight text-brand-navy">
          How we check facts
        </h2>
        <ul className="mt-5 space-y-4">
          {standards.map((s) => (
            <li key={s.title} className="flex gap-3">
              <Check aria-hidden className="mt-1 size-5 shrink-0 text-brand-orange" />
              <p className="leading-relaxed">
                <strong className="text-brand-navy">{s.title}.</strong> {s.text}
              </p>
            </li>
          ))}
        </ul>

        {site.disclosure && (
          <>
            <h2 className="mt-14 font-display text-2xl font-bold uppercase tracking-tight text-brand-navy">
              Disclosure
            </h2>
            <p className="mt-5 leading-relaxed">{site.disclosure}</p>
          </>
        )}

        <h2 className="mt-14 font-display text-2xl font-bold uppercase tracking-tight text-brand-navy">
          Contact and corrections
        </h2>
        <p className="mt-5 leading-relaxed">
          {site.contactEmail ? (
            <>
              Spotted a mistake or have news to share? Email{" "}
              <a href={`mailto:${site.contactEmail}`} className="text-brand-orange underline underline-offset-4">
                {site.contactEmail}
              </a>
              .
            </>
          ) : (
            <>Spotted a mistake or have news to share? Let us know and we will update the page.</>
          )}{" "}
          For admissions, fees and dates, contact the institution directly. For Alva&apos;s, that is{" "}
          <a href={alvas.websites.schools} className="text-brand-orange underline underline-offset-4">
            alvasschools.com
          </a>{" "}
          or 08258-238104.
        </p>

        <p className="mt-10 text-sm text-brand-navy/60">
          Last reviewed <time dateTime={site.updated}>{new Intl.DateTimeFormat("en-IN", { dateStyle: "long" }).format(new Date(site.updated))}</time>.
        </p>
      </section>
    </div>
  );
}
